/**
 * Who made the photos and fonts. All photos are free under the Unsplash License
 * (https://unsplash.com/license); credit isn't required, but it's the right thing to do.
 * When a client supplies their own photos, replace this list.
 */
export interface PhotoCredit {
  /** Where the photo is used on the site. */
  usedFor: string;
  photographer: string;
  profileUrl: string;
  photoUrl: string;
}

export const photoCredits: PhotoCredit[] = [
  {
    usedFor: 'Family in a field of wildflowers (home page)',
    photographer: 'Nathan Dumlao',
    profileUrl: 'https://unsplash.com/@nate_dumlao',
    photoUrl: 'https://unsplash.com/photos/4_mJ1TbMK8A',
  },
  {
    usedFor: 'Mother and daughter (home page, first visit, whitening)',
    photographer: 'Jonathan Borba',
    profileUrl: 'https://unsplash.com/@jonathanborba',
    photoUrl: 'https://unsplash.com/photos/ElJfqMMBGUk',
  },
  {
    usedFor: 'Dentist checking a boy’s teeth (cleanings)',
    photographer: 'Navy Medicine',
    profileUrl: 'https://unsplash.com/@navymedicine',
    photoUrl: 'https://unsplash.com/photos/Y_D9bmeX1V0',
  },
  {
    usedFor: 'Grandfather and grandson (home page, implants)',
    photographer: 'Vitaly Gariev',
    profileUrl: 'https://unsplash.com/@silverkblack',
    photoUrl: 'https://unsplash.com/photos/jP6_4fgDEg4',
  },
  {
    usedFor: 'Portrait of “Dr. Marcus Reyes” (about)',
    photographer: 'Bruno Rodrigues',
    profileUrl: 'https://unsplash.com/@naosouogagliasso',
    photoUrl: 'https://unsplash.com/photos/BCUUAsPECK4',
  },
  {
    usedFor: 'Portrait of “Dr. Aisha Bennett” (about)',
    photographer: 'Eben Kassaye',
    profileUrl: 'https://unsplash.com/@ebengech',
    photoUrl: 'https://unsplash.com/photos/yxZMYCXHhio',
  },
  {
    usedFor: 'Portrait of “Jordan Ellis” (about)',
    photographer: 'Praise Judah',
    profileUrl: 'https://unsplash.com/@pjayth3kreator',
    photoUrl: 'https://unsplash.com/photos/SZRgFSmCOwA',
  },
  {
    usedFor: 'Portrait of “Lucía Morales” (about)',
    photographer: 'Ozkan Guner',
    profileUrl: 'https://unsplash.com/@dentistozkanguner',
    photoUrl: 'https://unsplash.com/photos/aOnJSN230sA',
  },
];

export const fontCredits = [
  { name: 'Fraunces', by: 'Undercase Type', url: 'https://fonts.google.com/specimen/Fraunces' },
  { name: 'Hanken Grotesk', by: 'Hanken Design Co.', url: 'https://fonts.google.com/specimen/Hanken+Grotesk' },
];
