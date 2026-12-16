/**
 * Insurance, payment, and the in-house membership plan, shown on /insurance.
 * For a real client: replace with the plans they are actually in-network with.
 */

/** In-network PPO plans, alphabetical. */
export const acceptedPlans: string[] = [
  'Aetna',
  'Ameritas',
  'Blue Cross Blue Shield of Texas',
  'Cigna',
  'Delta Dental PPO',
  'Guardian',
  'Humana',
  'MetLife',
  'Principal',
  'United Concordia',
];

export const plansNote = 'Don’t see your plan? Call us and we’ll check your benefits for free.';

export const paymentMethods: string[] = [
  'Visa, Mastercard, Amex, Discover',
  'HSA and FSA cards',
  'Apple Pay and Google Pay',
  'CareCredit financing',
];

export interface MembershipPlan {
  name: string;
  priceMonthly: number;
  priceYearly: number;
  includes: string[];
}

/** For patients without dental insurance. */
export const membershipPlan: MembershipPlan = {
  name: 'Bright Smile Membership',
  priceMonthly: 29,
  priceYearly: 299,
  includes: [
    'Two cleanings and exams a year',
    'All routine X-rays',
    'One emergency exam a year',
    '15% off every other treatment, including whitening',
  ],
};
