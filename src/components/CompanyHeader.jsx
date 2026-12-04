import { Nfc } from 'lucide-react';
import wordmark from '../assets/logo/qrious-wordmark.png';
import mark from '../assets/logo/qrious-mark.png';
import { company } from '../data/company';

/**
 * Card cover — premium charcoal banner in the logo's palette.
 * Layers (back to front): charcoal gradient → diagonal light facet (the shield's
 * two-tone split) → fading dot texture → faint shield watermark → top-row branding.
 */
export default function CompanyHeader() {
  return (
    <header className="relative h-[calc(148px_+_env(safe-area-inset-top))] overflow-hidden bg-[#232323] min-[390px]:h-[calc(156px_+_env(safe-area-inset-top))]">
      {/* Base: deep charcoal with a soft light falling from the top-left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(155deg,#4a4a4a_0%,#333333_38%,#262626_70%,#1e1e1e_100%)]"
      />

      {/* Diagonal facet — the light half of the shield, as a subtle plane */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff0f_0%,#ffffff05_100%)] [clip-path:polygon(0_0,58%_0,36%_100%,0_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff1a,#ffffff00)] [clip-path:polygon(58%_0,58.3%_0,36.3%_100%,36%_100%)]"
      />

      {/* Fine dot texture, fading out towards the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#ffffff17_1px,transparent_1.2px)] [background-size:16px_16px] [mask-image:linear-gradient(180deg,#000_0%,transparent_85%)]"
      />

      {/* Shield watermark */}
      <img
        src={mark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-14 h-[200px] w-[200px] max-w-none opacity-[0.07] select-none"
      />

      {/* Soft vignette so the logo badge sits on a calm area */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_110%,#00000059_0%,#00000000_70%)]"
      />

      {/* Bottom hairline highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,#ffffff00,#ffffff33,#ffffff00)]"
      />

      <div className="relative flex items-center justify-between gap-3 px-5 pt-[calc(1.25rem_+_env(safe-area-inset-top))] sm:px-7 sm:pt-6">
        <img
          src={wordmark}
          alt={company.legalName}
          width="148"
          height="28"
          className="h-[22px] w-auto opacity-95 brightness-0 invert min-[360px]:h-6"
        />
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] text-white/55 uppercase">
          <Nfc className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
          <span className="min-[380px]:hidden">Digital Card</span>
          <span className="hidden min-[380px]:inline">Digital Business Card</span>
        </span>
      </div>
    </header>
  );
}
