import { useState } from 'react';
import { Check, Link2, Mail, Phone, Share2, UserPlus } from 'lucide-react';
import { cardOwner, company } from '../data/company';
import { VCARD_FILENAME } from '../utils/generateVCard';
import { shareCard } from '../utils/share';
import { WhatsAppIcon } from './BrandIcons';
import Reveal from './Reveal';

const VCARD_URL = `/${VCARD_FILENAME}`;

// iPhone, iPod and iPad (iPadOS reports itself as "Macintosh" with touch support)
const isIOS = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const tile =
  'flex min-h-[64px] w-full flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-white px-1 text-[12.5px] font-medium text-ink transition duration-150 hover:border-ink/30 hover:bg-surface active:scale-[0.97] motion-reduce:active:scale-100';

export default function ContactActions() {
  const [saved, setSaved] = useState(false);
  const [shareState, setShareState] = useState('idle'); // idle | copied | failed

  function handleSave() {
    if (isIOS()) {
      // Opening the .vcf (served as text/vcard) shows iOS's native "Create New Contact" sheet.
      window.location.href = VCARD_URL;
    } else {
      // Android & desktop: download the file; tapping it opens the Contacts app to save.
      const a = document.createElement('a');
      a.href = VCARD_URL;
      a.download = VCARD_FILENAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  }

  async function handleShare() {
    const result = await shareCard();
    if (result === 'copied' || result === 'failed') {
      setShareState(result);
      setTimeout(() => setShareState('idle'), 2000);
    }
  }

  const actions = [
    { key: 'email', label: 'Email', aria: `Email ${company.email}`, href: `mailto:${company.email}`, icon: Mail },
    { key: 'call', label: 'Call', aria: `Call ${company.phoneDisplay}`, href: `tel:${company.phone}`, icon: Phone },
    company.whatsapp && {
      key: 'whatsapp',
      label: 'WhatsApp',
      aria: 'Chat on WhatsApp (opens WhatsApp)',
      href: `https://wa.me/${company.whatsapp}`,
      icon: WhatsAppIcon,
      external: true,
    },
  ].filter(Boolean);

  const ShareIcon = shareState === 'copied' ? Check : shareState === 'failed' ? Link2 : Share2;
  const shareLabel = shareState === 'copied' ? 'Copied' : shareState === 'failed' ? 'Copy failed' : 'Share';

  return (
    <Reveal as="section" aria-label={`Contact ${cardOwner.fullName}`} className="px-5 pt-5 sm:px-7">
      <button type="button" onClick={handleSave} className="btn-primary w-full" aria-live="polite">
        {saved ? (
          <Check className="h-[18px] w-[18px]" aria-hidden="true" />
        ) : (
          <UserPlus className="h-[18px] w-[18px]" aria-hidden="true" />
        )}
        {saved ? 'Opening contact…' : 'Save Contact'}
      </button>

      <ul
        className="mt-2.5 grid gap-2.5"
        style={{ gridTemplateColumns: `repeat(${actions.length + 1}, minmax(0, 1fr))` }}
      >
        {actions.map(({ key, label, aria, href, icon: Icon, external }) => (
          <li key={key}>
            <a
              href={href}
              aria-label={aria}
              className={tile}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={handleShare} className={tile} aria-label="Share this digital card">
            <ShareIcon className="h-5 w-5" aria-hidden="true" />
            <span aria-live="polite">{shareLabel}</span>
          </button>
        </li>
      </ul>
    </Reveal>
  );
}
