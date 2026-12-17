import { describe, expect, it } from 'vitest';
import business from '../src/data/business';
import { buildBookingEmail, buildContactEmail, escapeHtml } from '../src/lib/forms/email';
import type { BookingInput } from '../src/lib/forms/validate';

const booking: BookingInput = {
  name: 'Ana Lima',
  email: 'ana@example.com',
  phone: '512-555-0148',
  service: 'teeth-cleaning',
  newPatient: true,
  days: ['Monday', 'Friday'],
  timeOfDay: 'Morning',
};

describe('escapeHtml', () => {
  it('escapes the five HTML special characters', () => {
    expect(escapeHtml(`<a href="x" title='y'>&</a>`)).toBe(
      '&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;',
    );
  });
});

describe('buildContactEmail', () => {
  const evil = '<img src=x onerror=alert(1)>';
  const mail = buildContactEmail({ name: evil, email: 'ana@example.com', message: 'Hi' }, business);

  it('escapes visitor input in the HTML and keeps it raw in the text', () => {
    expect(mail.html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(mail.html).not.toContain(evil);
    expect(mail.text).toContain(evil);
  });

  it('replies to the visitor', () => {
    expect(mail.replyTo).toBe('ana@example.com');
  });
});

describe('buildBookingEmail', () => {
  const mail = buildBookingEmail(booking, business);

  it('names the patient and the service in the subject', () => {
    expect(mail.subject).toBe('New appointment request — Ana Lima (Teeth Cleaning)');
  });

  it('shows "Other" for the other service', () => {
    expect(buildBookingEmail({ ...booking, service: 'other' }, business).subject).toContain('(Other)');
  });

  it('replies to the visitor and lists their preferences', () => {
    expect(mail.replyTo).toBe('ana@example.com');
    expect(mail.text).toContain('Monday, Friday');
    expect(mail.text).toContain('Morning');
    expect(mail.text).toContain('New patient: Yes');
  });
});

describe('service name in the booking e-mail', () => {
  it('uses the service title from the site when there is one', () => {
    const mail = buildBookingEmail({ ...booking, service: 'tmj-treatment' }, business, { 'tmj-treatment': 'TMJ treatment' });
    expect(mail.subject).toContain('(TMJ treatment)');
    expect(mail.html).toContain('TMJ treatment');
  });
});
