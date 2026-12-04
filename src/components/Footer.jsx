import mark from '../assets/logo/qrious-mark.png';
import { company, links } from '../data/company';

/** Compact branded footer. */
export default function Footer() {
  return (
    <footer className="mt-8 border-t border-line px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">
      <div className="flex items-center justify-between gap-3">
        <a
          href={links.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-2"
          aria-label={`${company.name} website (opens in a new tab)`}
        >
          <img src={mark} alt="" width="26" height="26" className="h-[26px] w-[26px]" />
          <span className="flex flex-col leading-tight">
            <span className="text-[14px] font-semibold tracking-tight text-ink">{company.name}</span>
            <span className="text-[12px] text-muted">{company.websiteDisplay}</span>
          </span>
        </a>
        <a
          href={links.privacy}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-[12.5px] text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Privacy Policy
        </a>
      </div>
      <p className="mt-2 text-[11.5px] text-subtle">
        © {new Date().getFullYear()} {company.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
