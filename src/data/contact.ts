export const INTEREST_OPTIONS = [
  'Waste Treatment',
  'Waste Collection',
  'Biogas-CBG',
  'FOM-LFOM Fertilizer',
  'Partnership',
  'Other',
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

export const CONTACT = {
  phones: ['+91 9170909329', '+91 7068783583'],
  email: 'ecoflmebiopowerprivatelimited@gmail.com',
  address: 'JNP Lorika, Khajurahawa, Mariahun, Jaunpur, Uttar Pradesh – 222161, India',
  whatsapp: '919170909329',
} as const;
