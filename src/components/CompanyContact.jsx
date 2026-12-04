import { useState } from 'react';
import { Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { company } from '../data/company';
import { copyText } from '../utils/share';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    if (await copyText(value)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-subtle transition hover:bg-surface hover:text-ink active:scale-95"
    >
      {copied ? <Check className="h-4 w-4 text-live" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

const rows = [
  { label: 'Website', value: company.websiteDisplay, href: company.website, icon: Globe, external: true },
  { label: 'Email', value: company.email, href: `mailto:${company.email}`, icon: Mail, copy: company.email },
  { label: 'Phone', value: company.phoneDisplay, href: `tel:${company.phone}`, icon: Phone, copy: company.phoneDisplay },
  { label: 'Location', value: company.location, href: company.mapsUrl, icon: MapPin, external: true },
];

export default function CompanyContact() {
  return (
    <Reveal as="section" aria-labelledby="contact-heading" className="px-5 pt-8 sm:px-7">
      <SectionHeading id="contact-heading">Company information</SectionHeading>
      <address className="card divide-y divide-line not-italic">
        {rows.map(({ label, value, href, icon: Icon, copy, external }) => (
          <div key={label} className="flex items-center pr-1.5">
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex min-h-[60px] min-w-0 flex-1 items-center gap-3 px-3.5 py-2.5 transition active:bg-surface"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-ink">
                <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[11.5px] leading-tight text-muted">{label}</span>
                <span className="text-[14.5px] leading-snug font-medium break-words text-ink group-hover:underline group-hover:underline-offset-2">
                  {value}
                </span>
              </span>
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
            {copy && <CopyButton value={copy} label={label.toLowerCase()} />}
          </div>
        ))}
      </address>
    </Reveal>
  );
}
