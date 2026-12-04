import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { aiProducts, sectorLabel } from '../data/allProducts';
import CardShell from '../components/CardShell';
import PageHeader from '../components/PageHeader';
import usePageTitle from '../utils/usePageTitle';

export default function ProductsPage() {
  usePageTitle('Our Products', `${aiProducts.length} AI products built and shipped by Qrious Tech.`);

  return (
    <CardShell>
      <PageHeader backTo="/" backLabel="Back to card" eyebrow="Qrious Tech" title="Our Products & Solutions">
        <p className="mt-2 max-w-[34ch] text-[14.5px] leading-relaxed text-white/75">
          {aiProducts.length} AI products engineered from concept to scale, across workforce, healthcare, commerce and
          more.
        </p>
      </PageHeader>

      <section aria-label="Products" className="px-5 pt-5 sm:px-7">
        <ul className="flex flex-col gap-3.5">
          {aiProducts.map((p) => (
            <li key={p.id}>
              <Link
                to={`/products/${p.id}`}
                className="card group flex flex-col overflow-hidden rounded-[22px] transition duration-200 hover:border-ink/25 hover:shadow-[0_18px_36px_-22px_#30303059]"
              >
                <div className="relative aspect-video overflow-hidden border-b border-line bg-surface">
                  <img
                    src={p.thumb}
                    alt={`${p.name} product preview`}
                    width="640"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted">
                      {p.category}
                    </span>
                    {p.isAI && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10.5px] font-medium text-white">
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        AI
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2.5 text-[17px] leading-snug font-semibold tracking-tight text-ink">
                    {p.name}
                  </h2>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{p.subtitle}</p>
                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3">
                    <span className="truncate text-[12px] font-medium text-subtle">{sectorLabel(p.sector)}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-ink transition group-hover:translate-x-0.5">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </CardShell>
  );
}
