import { ArrowUpRight, ChevronRight, Globe, Layers, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';
import { links } from '../data/company';
import { preload } from '../pages/loaders';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const items = [
  { label: 'Visit Our Website', href: links.website, icon: Globe },
  { label: 'Explore Our Products', to: '/products', page: 'products', icon: LayoutGrid },
  { label: 'Our Services', to: '/services', page: 'services', icon: Layers },
];

const row =
  'group flex min-h-[60px] items-center gap-3.5 rounded-2xl border border-line bg-white py-2.5 pr-3.5 pl-2.5 transition duration-150 hover:border-ink/30 hover:shadow-[0_12px_28px_-18px_#30303099] active:scale-[0.985] active:bg-surface motion-reduce:active:scale-100';

export default function CompanyNavigation() {
  return (
    <Reveal as="section" aria-labelledby="nav-heading" className="px-5 pt-8 sm:px-7">
      <SectionHeading id="nav-heading">For more information</SectionHeading>
      <nav aria-label="More about Qrious Tech">
        <ul className="flex flex-col gap-2.5">
          {items.map(({ label, href, to, page, icon: Icon }) => {
            const Arrow = to ? ChevronRight : ArrowUpRight;
            const body = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-ink transition group-hover:bg-ink group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-medium text-ink">{label}</span>
                <Arrow
                  className="h-5 w-5 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </>
            );
            return (
              <li key={label}>
                {to ? (
                  <Link
                    to={to}
                    className={row}
                    onPointerEnter={() => preload(page)}
                    onTouchStart={() => preload(page)}
                    onFocus={() => preload(page)}
                  >
                    {body}
                  </Link>
                ) : (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={row}>
                    {body}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </Reveal>
  );
}
