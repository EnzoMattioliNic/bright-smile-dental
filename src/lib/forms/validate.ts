/**
 * Server-side checks for the contact and booking forms.
 * Never trust the browser: these run on every submission, whatever the page did.
 */

export type FieldErrors = Record<string, string>;
export type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };
export type RawFields = Record<string, string | string[]>;

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const TIMES_OF_DAY = ['Morning', 'Afternoon', 'Any time'] as const;
export type TimeOfDay = (typeof TIMES_OF_DAY)[number];

export interface ContactInput {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface BookingInput {
  name: string;
  email: string;
  phone: string;
  service: string;
  newPatient: boolean;
  days: Weekday[];
  timeOfDay: TimeOfDay;
  notes?: string;
}

const MAX_NAME = 100;
const MAX_TEXT = 2000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGES = {
  name: 'Please enter your name.',
  nameLong: 'Please keep your name under 100 characters.',
  email: 'Please enter a valid email address.',
  phone: 'Please enter a 10-digit US phone number.',
  message: 'Please enter a message.',
  messageLong: 'Please keep your message under 2,000 characters.',
  notesLong: 'Please keep your notes under 2,000 characters.',
  service: 'Please choose a service from the list.',
  days: 'Pick at least one day that works for you.',
  daysInvalid: 'Please pick days from Monday to Friday.',
  timeOfDay: 'Please choose a time of day.',
  newPatient: 'Please tell us if this is your first visit.',
};

/** First value of a field, trimmed. Repeated fields (checkboxes) give their first value. */
function text(fields: RawFields, key: string): string {
  const v = fields[key];
  const first = Array.isArray(v) ? v[0] : v;
  return typeof first === 'string' ? first.trim() : '';
}

/** Every value of a field, trimmed, empty ones dropped. */
function list(fields: RawFields, key: string): string[] {
  const v = fields[key];
  const all = Array.isArray(v) ? v : v === undefined ? [] : [v];
  return all.map((s) => s.trim()).filter(Boolean);
}

/**
 * Same rule as isUsPhone, for the HTML pattern attribute, so the browser catches a bad
 * number before sending (important without JavaScript, where a server rejection reloads the page).
 */
export const PHONE_PATTERN = String.raw`[\s\(\)\.\+\-]*(?:1[\s\(\)\.\+\-]*)?(?:\d[\s\(\)\.\+\-]*){10}`;

/** true for a 10-digit US number, with or without +1, spaces, dots, dashes or parentheses. */
function isUsPhone(value: string): boolean {
  if (!/^[\d\s().+-]+$/.test(value)) return false;
  let digits = value.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  return digits.length === 10;
}

function checkPerson(fields: RawFields, errors: FieldErrors) {
  const name = text(fields, 'name');
  const email = text(fields, 'email');
  if (!name) errors.name = MESSAGES.name;
  else if (name.length > MAX_NAME) errors.name = MESSAGES.nameLong;
  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = MESSAGES.email;
  return { name, email };
}

export function validateContact(fields: RawFields): Result<ContactInput> {
  const errors: FieldErrors = {};
  const { name, email } = checkPerson(fields, errors);

  const phone = text(fields, 'phone');
  if (phone && !isUsPhone(phone)) errors.phone = MESSAGES.phone;

  const message = text(fields, 'message');
  if (!message) errors.message = MESSAGES.message;
  else if (message.length > MAX_TEXT) errors.message = MESSAGES.messageLong;

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, email, message, ...(phone ? { phone } : {}) } };
}

export function validateBooking(fields: RawFields, serviceSlugs: string[]): Result<BookingInput> {
  const errors: FieldErrors = {};
  const { name, email } = checkPerson(fields, errors);

  const phone = text(fields, 'phone');
  if (!isUsPhone(phone)) errors.phone = MESSAGES.phone;

  const service = text(fields, 'service');
  if (service !== 'other' && !serviceSlugs.includes(service)) errors.service = MESSAGES.service;

  const rawDays = list(fields, 'days');
  const days = WEEKDAYS.filter((d) => rawDays.includes(d));
  if (!rawDays.length) errors.days = MESSAGES.days;
  else if (days.length !== new Set(rawDays).size) errors.days = MESSAGES.daysInvalid;

  const rawTime = text(fields, 'timeOfDay') || 'Any time';
  const timeOfDay = TIMES_OF_DAY.find((t) => t === rawTime);
  if (!timeOfDay) errors.timeOfDay = MESSAGES.timeOfDay;

  const notes = text(fields, 'notes');
  if (notes.length > MAX_TEXT) errors.notes = MESSAGES.notesLong;

  // No default: a skipped answer must not reach the office as "No".
  const rawNew = text(fields, 'newPatient').toLowerCase();
  const newPatient = ['yes', 'true', 'on'].includes(rawNew);
  if (!newPatient && !['no', 'false'].includes(rawNew)) errors.newPatient = MESSAGES.newPatient;

  if (Object.keys(errors).length || !timeOfDay) return { ok: false, errors };
  return {
    ok: true,
    data: { name, email, phone, service, newPatient, days, timeOfDay, ...(notes ? { notes } : {}) },
  };
}
