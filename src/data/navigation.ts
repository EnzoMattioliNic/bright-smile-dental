export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const bookHref = '/book';

/** Helpful pages for patients, linked from the footer and /services (not the main menu, to keep it short). */
export const patientLinks: NavLink[] = [
  { label: 'Insurance & payment', href: '/insurance' },
  { label: 'Your first visit', href: '/first-visit' },
  { label: 'Dental emergencies', href: '/emergency' },
];
