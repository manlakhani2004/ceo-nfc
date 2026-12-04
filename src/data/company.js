// Single source of truth for Qrious Tech company details.
// All values verified against the official website (https://qtech-drab.vercel.app/).

// Official company website.
export const WEBSITE = 'https://www.qrioustech.com/';

// Products, services and privacy pages are only published on this site.
export const SITE = 'https://qtech-drab.vercel.app';

export const cardOwner = {
  firstName: 'Rikin',
  lastName: 'Thakkar',
  fullName: 'Rikin Thakkar',
  role: 'CEO',
  roleDisplay: 'CEO of Qrious Tech',
};

export const company = {
  name: 'Qrious Tech',
  legalName: 'Qrious Tech Team LLP',
  intro:
    'We build custom AI solutions and autonomous agents that help businesses innovate, automate, and scale.',
  // Saved in the contact's Notes field (lines are joined with line breaks).
  notes: [
    'Rikin Thakkar — CEO of Qrious Tech (Qrious Tech Team LLP).',
    'We build custom AI solutions and autonomous agents that help businesses innovate, automate, and scale.',
    'AI Agents | Generative AI | Salesforce | Power BI | Web & Mobile Apps | Cloud',
    'Engineered in Ahmedabad. Deployed for enterprises worldwide.',
  ],
  email: 'rikin.t@qrioustech.in',
  phone: '+919662345645',
  phoneDisplay: '+91 96623 45645',
  // WhatsApp number (digits only, with country code), e.g. '919662345645'.
  // Left empty until confirmed — set it to show a WhatsApp button on the card.
  whatsapp: '',
  website: WEBSITE,
  websiteDisplay: 'www.qrioustech.com',
  location: 'Ahmedabad, Gujarat, India',
  address: {
    street:
      'A - 706/707/708/709, Dev Aurum, Near Deer Circle, 100ft Anandnagar Cross Road, Prahladnagar',
    city: 'Ahmedabad',
    region: 'Gujarat',
    postalCode: '380015',
    country: 'India',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Qrious Tech, Dev Aurum, Prahladnagar, Ahmedabad, Gujarat 380015'),
};

export const links = {
  website: WEBSITE,
  products: `${SITE}/products`,
  services: `${SITE}/services`,
  portfolio: `${SITE}/case-studies`,
  contact: `${SITE}/contact`,
  privacy: `${SITE}/privacy-policy`,
};

// Official accounts, taken from the website's Organization schema (`sameAs`).
// No YouTube channel is published by the company, so none is shown.
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rikin-thakkar-3770083b/' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/qrioustechteam.llp' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/qrioustech/' },
  { id: 'x', label: 'X', url: 'https://x.com/qrious_tech' },
];

/** The public URL of this NFC card (its home page) — used by the QR code and Share. */
export function getCardUrl() {
  const fromEnv = import.meta.env.VITE_CARD_URL;
  if (fromEnv) return fromEnv;
  if (typeof window === 'undefined') return company.website;
  return `${window.location.origin}/`;
}
