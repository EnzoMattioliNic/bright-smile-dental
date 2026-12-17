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
  /** Service slug → title shown in the e-mail (e.g. "TMJ treatment"). */
  serviceTitles?: Record<string, string>;
  /** Rate limit check for this request; false = too many requests. */
  allow?: () => boolean;
}

/**
 * Simple per-address limit: at most `limit` posts per `windowMs`.
 * Kept in memory, so it is best effort (each server instance counts on its own),
 * enough to stop one script flooding the office inbox. For a busy client site,
 * add a rate-limit rule in Vercel's Firewall too.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()): boolean => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (hits.size > 5000) hits.clear(); // never grows without bound
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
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
  const { request, kind, send, to, serviceSlugs, business, serviceTitles, allow } = opts;
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');

  const success = () => (wantsJson ? json({ ok: true }, 200) : redirect(`/thanks?form=${kind}`));
  const failure = () =>
    wantsJson
      ? json({ ok: false, message: `We couldn't send your request. Please call us at ${business.phoneDisplay}.` }, 502)
      : redirect(`/${kind}?status=error`);
  const invalid = (errors: FieldErrors) =>
    wantsJson
      ? json({ ok: false, errors }, 422)
      : // Field names only, never what the visitor typed.
        redirect(`/${kind}?status=invalid${Object.keys(errors).length ? `&fields=${Object.keys(errors).join(',')}` : ''}`);

  if (allow && !allow()) {
    return wantsJson
      ? json({ ok: false, message: `Too many requests. Please try again later or call us at ${business.phoneDisplay}.` }, 429)
      : redirect(`/${kind}?status=error`);
  }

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
    email = buildBookingEmail(result.data, business, serviceTitles);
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
