import { describe, expect, it } from 'vitest';
import { PHONE_PATTERN, validateBooking, validateContact } from '../src/lib/forms/validate';

const slugs = ['teeth-cleaning', 'teeth-whitening', 'dental-implants'];

const goodContact = { name: 'Ana Lima', email: 'ana@example.com', message: 'Do you see toddlers?' };

const goodBooking = {
  name: 'Ana Lima',
  email: 'ana@example.com',
  phone: '512-555-0148',
  service: 'teeth-cleaning',
  newPatient: 'yes',
  days: ['Monday', 'Friday'],
  timeOfDay: 'Morning',
};

describe('validateContact', () => {
  it('rejects a blank name', () => {
    const r = validateContact({ name: '  ', email: 'a@b.co', message: 'Hi' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.name).toBe('Please enter your name.');
  });

  it('rejects an invalid email', () => {
    const r = validateContact({ ...goodContact, email: 'not-an-email' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.email).toBe('Please enter a valid email address.');
  });

  it('rejects a message over 2,000 characters', () => {
    const r = validateContact({ ...goodContact, message: 'a'.repeat(2001) });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.message).toBe('Please keep your message under 2,000 characters.');
  });

  it('rejects a name over 100 characters', () => {
    const r = validateContact({ ...goodContact, name: 'a'.repeat(101) });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.name).toBeTruthy();
  });

  it('trims values', () => {
    const r = validateContact({ ...goodContact, name: ' Ana ' });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.name).toBe('Ana');
  });

  it.each(['512.555.0148', '+1 (512) 555 0148', '5125550148'])('accepts the phone %s', (phone) => {
    expect(validateContact({ ...goodContact, phone }).ok).toBe(true);
  });

  it('rejects a 7-digit phone', () => {
    const r = validateContact({ ...goodContact, phone: '555-0148' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.phone).toBe('Please enter a 10-digit US phone number.');
  });

  it('allows the phone to be left out on the contact form', () => {
    const r = validateContact({ ...goodContact, phone: '' });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.phone).toBeUndefined();
  });
});

describe('validateBooking', () => {
  it('accepts a complete request and turns newPatient "yes" into true', () => {
    const r = validateBooking(goodBooking, slugs);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.newPatient).toBe(true);
      expect(r.data.days).toEqual(['Monday', 'Friday']);
    }
  });

  it('accepts a single day sent as a plain string', () => {
    const r = validateBooking({ ...goodBooking, days: 'Tuesday' }, slugs);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.days).toEqual(['Tuesday']);
  });

  it('requires at least one day', () => {
    const { days: _days, ...rest } = goodBooking;
    const r = validateBooking(rest, slugs);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.days).toBe('Pick at least one day that works for you.');
  });

  it('rejects a day the office is closed', () => {
    const r = validateBooking({ ...goodBooking, days: ['Saturday'] }, slugs);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.days).toBeTruthy();
  });

  it('rejects an unknown service', () => {
    const r = validateBooking({ ...goodBooking, service: 'brain-surgery' }, slugs);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.service).toBeTruthy();
  });

  it('accepts "other" as a service', () => {
    expect(validateBooking({ ...goodBooking, service: 'other' }, slugs).ok).toBe(true);
  });

  it('requires a phone number for a booking', () => {
    const r = validateBooking({ ...goodBooking, phone: '' }, slugs);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.phone).toBe('Please enter a 10-digit US phone number.');
  });

  it('requires an answer to "new patient" so the office never guesses', () => {
    const { newPatient: _n, ...rest } = goodBooking;
    const r = validateBooking(rest, slugs);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.newPatient).toBe('Please tell us if this is your first visit.');
  });

  it('turns newPatient "no" into false', () => {
    const r = validateBooking({ ...goodBooking, newPatient: 'no' }, slugs);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.newPatient).toBe(false);
  });
});

describe('PHONE_PATTERN (browser check) agrees with the server rule', () => {
  const browser = new RegExp(`^(?:${PHONE_PATTERN})$`, 'v');
  const samples = [
    '512-555-0148', '(512) 555-0148', '512.555.0148', '5125550148', '+1 512 555 0148', '1-512-555-0148',
    '555-0148', '512-555-01489', '2-512-555-0148', 'call me', '512 555 0148 ext 2', '',
  ];
  for (const s of samples) {
    it(`treats "${s}" the same in the browser and on the server`, () => {
      const server = validateBooking({ ...goodBooking, phone: s }, slugs);
      expect(browser.test(s)).toBe(server.ok);
    });
  }
});
