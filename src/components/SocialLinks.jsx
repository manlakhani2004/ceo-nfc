import { socials } from '../data/company';
import { brandIcons } from './BrandIcons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// Only accounts with a configured URL and a matching icon are shown.
const visible = socials.filter((s) => s.url && brandIcons[s.id]);

export default function SocialLinks() {
  if (!visible.length) return null;
  return (
    <Reveal as="section" aria-labelledby="social-heading" className="px-5 pt-8 sm:px-7">
      <SectionHeading id="social-heading">Connect with us</SectionHeading>
      <ul className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${visible.length}, minmax(0, 1fr))` }}>
        {visible.map((s) => {
          const Icon = brandIcons[s.id];
          return (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Qrious Tech on ${s.label} (opens in a new tab)`}
                className="group flex min-h-[64px] w-full flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-white px-1 text-ink transition duration-150 hover:border-ink hover:bg-ink hover:text-white active:scale-[0.97] motion-reduce:active:scale-100"
              >
                <Icon className="h-5 w-5" />
                <span className="text-[11.5px] font-medium text-muted transition group-hover:text-white/80">{s.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
