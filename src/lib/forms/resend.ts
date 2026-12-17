/**
 * The real `send` function: delivers the e-mail through Resend.
 * Kept apart from handler.ts so the form logic stays testable without the network.
 */
import { Resend } from 'resend';
import type { SendFn } from './handler';

/**
 * Resend's shared test sender. It needs no domain setup, but only delivers to the
 * Resend account owner's own inbox. For a real client, verify their domain in Resend
 * and use an address on it, e.g. 'Bright Smile Family Dental <forms@brightsmile.com>'.
 */
export const FROM_ADDRESS = 'Bright Smile Demo <onboarding@resend.dev>';

export function resendSender(apiKey: string | undefined): SendFn {
  return async ({ to, subject, text, html, replyTo }) => {
    if (!apiKey) throw new Error('RESEND_API_KEY is not set.');
    const { error } = await new Resend(apiKey).emails.send({ from: FROM_ADDRESS, to, subject, text, html, replyTo });
    if (error) throw new Error(`Resend: ${error.message}`);
  };
}
