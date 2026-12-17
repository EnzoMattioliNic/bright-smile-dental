import { describe, expect, it, vi } from 'vitest';
import business from '../src/data/business';
import { handleFormPost, type SendFn } from '../src/lib/forms/handler';

const slugs = ['teeth-cleaning', 'teeth-whitening', 'dental-implants'];
const TO = 'owner@example.com';
const ERROR_MESSAGE = "We couldn't send your request. Please call us at (512) 555-0148.";

function bookingForm(extra: Record<string, string> = {}): FormData {
  const f = new FormData();
  f.append('name', 'Ana Lima');
  f.append('email', 'ana@example.com');
  f.append('phone', '512-555-0148');
  f.append('service', 'teeth-cleaning');
  f.append('newPatient', 'yes');
  f.append('days', 'Monday');
  f.append('days', 'Friday');
  f.append('timeOfDay', 'Morning');
  for (const [k, v] of Object.entries(extra)) f.set(k, v);
  return f;
}

function post(body: FormData, json: boolean): Request {
  return new Request('https://example.com/api/book', {
    method: 'POST',
    body,
    headers: json ? { Accept: 'application/json' } : {},
  });
}

function run(body: FormData, json: boolean, send: SendFn, to: string | undefined) {
  return handleFormPost({ request: post(body, json), kind: 'book', send, to, serviceSlugs: slugs, business });
}

describe('handleFormPost', () => {
  it('quietly accepts a filled honeypot without sending', async () => {
    const send = vi.fn<SendFn>(async () => {});
    const res = await run(bookingForm({ company_website: 'spam.biz' }), true, send, TO);
    expect(send).not.toHaveBeenCalled();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it('sends a valid request once, to the configured address', async () => {
    const send = vi.fn<SendFn>(async () => {});
    const res = await run(bookingForm(), true, send, TO);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][0].to).toBe(TO);
    expect(send.mock.calls[0][0].replyTo).toBe('ana@example.com');
  });

  it('returns 422 with field errors for invalid JSON requests', async () => {
    const send = vi.fn<SendFn>(async () => {});
    const res = await run(bookingForm({ email: 'nope' }), true, send, TO);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.errors.email).toBe('Please enter a valid email address.');
    expect(send).not.toHaveBeenCalled();
  });

  it('redirects a valid plain form post to the thank-you page', async () => {
    const res = await run(bookingForm(), false, vi.fn<SendFn>(async () => {}), TO);
    expect(res.status).toBe(303);
    expect(res.headers.get('Location')).toBe('/thanks?form=book');
  });

  it('redirects an invalid plain form post back with status=invalid', async () => {
    const res = await run(bookingForm({ email: 'nope' }), false, vi.fn<SendFn>(async () => {}), TO);
    expect(res.status).toBe(303);
    expect(res.headers.get('Location')).toBe('/book?status=invalid');
  });

  it('reports a send failure', async () => {
    const send = vi.fn<SendFn>(async () => {
      throw new Error('provider down');
    });
    const res = await run(bookingForm(), true, send, TO);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, message: ERROR_MESSAGE });

    const plain = await run(bookingForm(), false, send, TO);
    expect(plain.status).toBe(303);
    expect(plain.headers.get('Location')).toBe('/book?status=error');
  });

  it('reports an error when no destination address is configured', async () => {
    const send = vi.fn<SendFn>(async () => {});
    const res = await run(bookingForm(), true, send, undefined);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, message: ERROR_MESSAGE });
    expect(send).not.toHaveBeenCalled();
  });

  it('uses the contact paths for the contact form', async () => {
    const f = new FormData();
    f.append('name', 'Ana');
    f.append('email', 'bad');
    f.append('message', 'Hi');
    const res = await handleFormPost({
      request: post(f, false),
      kind: 'contact',
      send: vi.fn<SendFn>(async () => {}),
      to: TO,
      serviceSlugs: slugs,
      business,
    });
    expect(res.headers.get('Location')).toBe('/contact?status=invalid');
  });
});
