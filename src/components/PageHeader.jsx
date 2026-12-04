import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import mark from '../assets/logo/qrious-mark.png';

/** Compact two-tone charcoal header for inner pages, with a back link. */
export default function PageHeader({ backTo, backLabel, eyebrow, title, children }) {
  return (
    <header className="relative overflow-hidden bg-[#232323] text-white">
      {/* Same treatment as the card cover: charcoal gradient, diagonal facet, fading dots */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(155deg,#4a4a4a_0%,#333333_38%,#262626_70%,#1e1e1e_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff0f_0%,#ffffff05_100%)] [clip-path:polygon(0_0,58%_0,36%_100%,0_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#ffffff17_1px,transparent_1.2px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,#000_0%,transparent_80%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,#ffffff00,#ffffff33,#ffffff00)]" />
      <div className="relative px-5 pt-[calc(1rem_+_env(safe-area-inset-top))] pb-6 sm:px-7 sm:pt-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            to={backTo}
            className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[14px] font-medium text-white/85 transition hover:text-white"
          >
            <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            {backLabel}
          </Link>
          <Link to="/" aria-label="Qrious Tech home" className="rounded-xl bg-white p-1.5 shadow-sm">
            <img src={mark} alt="" width="28" height="28" className="h-7 w-7" />
          </Link>
        </div>
        {eyebrow && (
          <p className="mt-5 text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-1.5 text-[26px] leading-tight font-semibold tracking-[-0.02em] min-[390px]:text-[28px]">
          {title}
        </h1>
        {children}
      </div>
    </header>
  );
}
