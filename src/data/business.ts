/**
 * All facts about the business live here.
 * Pages, footer, structured data and form e-mails read from this file,
 * so adapting the site for a new client starts by editing it.
 */

export type Day = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';

export interface Business {
  /** true = demo site: search engines are told not to index it. */
  isDemo: boolean;
  name: string;
  shortName: string;
  tagline: string;
  /** Small line under the logo, e.g. "Family Dental, Austin TX". */
  brandLine: string;
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  bookingEmail: string;
  address: { street: string; city: string; region: string; postalCode: string; country: 'US' };
  geo: { lat: number; lng: number };
  /** What the map and "Get directions" point to (an area, not an exact building). */
  mapQuery: string;
  /** Times in 24h 'HH:MM'. */
  hours: { days: Day[]; opens: string; closes: string }[];
  foundingYear: number;
  smilesCount: number;
  languages: string[];
  social: { label: string; url: string }[];
  siteUrl: string;
}

const business: Business = {
  isDemo: true,
  name: 'Bright Smile Family Dental',
  shortName: 'Bright Smile',
  tagline: 'Smiles that run in the family.',
  brandLine: 'Family Dental, Austin TX',
  phoneDisplay: '(512) 555-0148',
  phoneE164: '+15125550148',
  email: 'hello@brightsmile.example',
  bookingEmail: 'book@brightsmile.example',
  address: {
    street: '1200 Pebble Spring Lane, Suite 120',
    city: 'Austin',
    region: 'TX',
    postalCode: '78704',
    country: 'US',
  },
  geo: { lat: 30.247, lng: -97.769 },
  mapQuery: 'South Austin, Austin, TX',
  hours: [
    { days: ['Mo', 'Tu', 'We', 'Th'], opens: '07:30', closes: '17:00' },
    { days: ['Fr'], opens: '07:30', closes: '14:00' },
  ],
  foundingYear: 2011,
  smilesCount: 4000,
  languages: ['English', 'Spanish'],
  social: [],
  siteUrl: 'https://bright-smile-dental-orpin.vercel.app',
};

export default business;
