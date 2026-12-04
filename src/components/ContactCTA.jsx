import { ArrowRight } from 'lucide-react';
import rings from '../assets/logo/rings.svg';
import { links } from '../data/company';
import Reveal from './Reveal';

export default function ContactCTA() {
  return (
    <Reveal as="section" aria-labelledby="cta-heading" className="px-5 pt-10 sm:px-7">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(90deg,#585858_0%,#585858_50%,#303030_50%,#303030_100%)] px-6 py-10 text-center text-white shadow-[0_30px_60px_-30px_#303030cc]">
        <img
          src={rings}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[380px] max-w-none -translate-x-1/2 opacity-70 invert"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="relative">
          <h2 id="cta-heading" className="text-[28px] leading-tight font-semibold tracking-[-0.02em]">
            Have a Project <span className="font-serif font-normal italic">in Mind?</span>
          </h2>
          <p className="mx-auto mt-2 max-w-[30ch] text-[15px] leading-relaxed text-white/70">
            Let&apos;s build something extraordinary together.
          </p>
          <a
            href={links.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-medium text-ink transition hover:bg-brand-soft hover:text-brand-ink"
          >
            Get in Touch
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
