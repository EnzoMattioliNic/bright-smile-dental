/**
 * Builds the e-mails the office receives. Every visitor value placed in the HTML
 * goes through escapeHtml, so a visitor can't inject markup into the office inbox.
 */
import type { Business } from '../../data/business';
import type { BookingInput, ContactInput } from './validate';

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

/** 'teeth-cleaning' → 'Teeth Cleaning'; 'other' → 'Other'. */
export function serviceLabel(slug: string, titles: Record<string, string> = {}): string {
  if (titles[slug]) return titles[slug];
  return slug
    .split('-')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
}

type Row = [label: string, value: string];

function render(heading: string, rows: Row[], b: Business): { text: string; html: string } {
  const footer = `Sent from the ${b.name} website. Reply to this e-mail to answer the visitor.`;
  const text = [heading, '', ...rows.map(([k, v]) => `${k}: ${v}`), '', footer].join('\n');

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;color:#555">${escapeHtml(k)}</th>` +
        `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join('');
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1a2b2b">` +
    `<h2 style="font-size:18px">${escapeHtml(heading)}</h2>` +
    `<table cellpadding="0" cellspacing="0">${htmlRows}</table>` +
    `<p style="color:#777;font-size:13px">${escapeHtml(footer)}</p></div>`;

  return { text, html };
}

export function buildContactEmail(input: ContactInput, b: Business): EmailContent {
  const rows: Row[] = [
    ['Name', input.name],
    ['Email', input.email],
    ['Phone', input.phone ?? 'Not given'],
    ['Message', input.message],
  ];
  return {
    subject: `New message from the website — ${input.name}`,
    replyTo: input.email,
    ...render('New message from the website', rows, b),
  };
}

export function buildBookingEmail(input: BookingInput, b: Business, serviceTitles: Record<string, string> = {}): EmailContent {
  const service = serviceLabel(input.service, serviceTitles);
  const rows: Row[] = [
    ['Name', input.name],
    ['Email', input.email],
    ['Phone', input.phone],
    ['Service', service],
    ['New patient', input.newPatient ? 'Yes' : 'No'],
    ['Days that work', input.days.join(', ')],
    ['Time of day', input.timeOfDay],
    ['Notes', input.notes ?? 'None'],
  ];
  return {
    subject: `New appointment request — ${input.name} (${service})`,
    replyTo: input.email,
    ...render('New appointment request', rows, b),
  };
}
