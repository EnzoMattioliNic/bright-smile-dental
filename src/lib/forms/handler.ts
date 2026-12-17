/**
 * Turns a form submission into a response. Independent of the e-mail provider:
 * the endpoint passes in a `send` function, so tests can use a fake one.
 *
 * - Browsers with JavaScript ask for JSON (Accept: application/json) and show the result in place.
 * - Without JavaScript the form posts normally and gets a redirect (303) to a page.
 */
import type { Business } from '../../data/business';
import { buildBookingEmail, buildContactEmail, type EmailContent } from './email';
import { validateBooking, validateContact, type FieldErrors, type RawFields } from './validate';

export type FormKind = 'contact' | 'book';

export type SendFn = (msg: { to: string } & EmailContent) => Promise<void>;

export interface HandleOptions {
  request: Request;
  kind: FormKind;
  send: SendFn;
  /** Where the office wants to receive the e-mails. Undefined = not configured. */
  to: string | undefined;
  serviceSlugs: string[];
  business: Business;
}

/** Hidden field real people never fill in. Bots usually do. */
export const HONEYPOT_FIELD = 'company_website';

function toFields(form: FormData): RawFields {
  const fields: RawFields = {};
  for (const key of new Set(form.keys())) {
    const values = form.getAll(key).filter((v): v is string => typeof v === 'string');
    fields[key] = values.length === 1 ? values[0] : values;
  }
  return fields;
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function redirect(location: string): Response {
  return new Response(null, { status: 303, headers: { Location: location } });
}

export async function handleFormPost(opts: HandleOptions): Promise<Response> {
  const { request, kind, send, to, serviceSlugs, business } = opts;
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');

  const success = () => (wantsJson ? json({ ok: true }, 200) : redirect(`/thanks?form=${kind}`));
  const failure = () =>
    wantsJson
      ? json({ ok: false, message: `We couldn't send your request. Please call us at ${business.phoneDisplay}.` }, 502)
      : redirect(`/${kind}?status=error`);
  const invalid = (errors: FieldErrors) =>
    wantsJson ? json({ ok: false, errors }, 422) : redirect(`/${kind}?status=invalid`);

  let fields: RawFields;
  try {
    fields = toFields(await request.formData());
  } catch {
    return invalid({});
  }

  // Looks like a success to the bot, but nothing is sent.
  const trap = fields[HONEYPOT_FIELD] ?? '';
  if ((Array.isArray(trap) ? trap.join('') : trap).trim()) return success();

  let email: EmailContent;
  if (kind === 'contact') {
    const result = validateContact(fields);
    if (!result.ok) return invalid(result.errors);
    email = buildContactEmail(result.data, business);
  } else {
    const result = validateBooking(fields, serviceSlugs);
    if (!result.ok) return invalid(result.errors);
    email = buildBookingEmail(result.data, business);
  }

  if (!to) {
    console.error(`[forms] ${kind}: no destination address configured (FORMS_TO_EMAIL).`);
    return failure();
  }

  try {
    await send({ to, ...email });
  } catch (err) {
    // Log the provider's error, not the visitor's details.
    console.error(`[forms] ${kind}: sending failed:`, err instanceof Error ? err.message : err);
    return failure();
  }

  return success();
}
