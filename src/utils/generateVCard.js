import { cardOwner, company, socials } from '../data/company.js';

/*
 * Company contact card (.vcf) that imports cleanly on both iOS and Android.
 *
 * - vCard 3.0: the version both the iOS Contacts app and Android's contact importer
 *   (Google Contacts, Samsung Contacts) handle most reliably.
 * - Social profiles are stored as labelled URL fields (`itemN.URL` + `itemN.X-ABLabel`).
 *   iOS shows the label ("LinkedIn", "Instagram"…); Android lists every URL under Websites.
 *   (`X-SOCIALPROFILE` is Apple-only and Android drops it, so it is not used.)
 * - NOTE holds only the company description (company.notes) — no links.
 * - Contact photo is a JPEG on white (Android renders transparent PNGs with a black background).
 *
 * This runs at build time (see vite.config.js), which emits a real `/Rikin-Thakkar.vcf` file.
 */

export const VCARD_FILENAME = 'Rikin-Thakkar.vcf';

/** Escape text values (RFC 2426 §5 / RFC 6350 §3.4). */
const esc = (v = '') =>
  String(v).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** Fold lines longer than 75 characters (continuation lines start with a space). */
function fold(line) {
  if (line.length <= 75) return line;
  const parts = [line.slice(0, 75)];
  for (let i = 75; i < line.length; i += 74) parts.push(' ' + line.slice(i, i + 74));
  return parts.join('\r\n');
}

/**
 * @param {{ photoBase64?: string, cardUrl?: string }} [opts]
 * @returns {string} vCard text with CRLF line endings
 */
export function buildCompanyVCard({ photoBase64, cardUrl } = {}) {
  const a = company.address;

  const urls = [
    { label: 'Website', url: company.website },
    ...socials.map((s) => ({ label: s.label, url: s.url })),
  ];
  if (cardUrl && cardUrl !== company.website) urls.push({ label: 'Digital Card', url: cardUrl });

  const note = company.notes.join('\n');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    // Structured name + full name for iOS and Android Contacts.
    `N:${esc(cardOwner.lastName)};${esc(cardOwner.firstName)};;;`,
    `FN:${esc(cardOwner.fullName)}`,
    `ORG:${esc(company.legalName)}`,
    `TITLE:${esc(cardOwner.role)}`,
    `TEL;TYPE=CELL,VOICE,PREF:${company.phone}`,
    `EMAIL;TYPE=INTERNET,WORK,PREF:${company.email}`,
    ...urls.flatMap((u, i) => [`item${i + 1}.URL:${u.url}`, `item${i + 1}.X-ABLabel:${esc(u.label)}`]),
    `ADR;TYPE=WORK:;;${esc(a.street)};${esc(a.city)};${esc(a.region)};${esc(a.postalCode)};${esc(a.country)}`,
    `NOTE:${esc(note)}`,
  ];

  if (photoBase64) lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${photoBase64}`);
  lines.push('END:VCARD');

  return lines.map(fold).join('\r\n') + '\r\n';
}
