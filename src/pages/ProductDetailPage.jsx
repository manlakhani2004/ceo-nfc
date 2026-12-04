import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, Sparkles } from 'lucide-react';
import { aiProducts, allProducts, getProduct, sectorLabel } from '../data/allProducts';
import { company } from '../data/company';
import { productDetails } from '../data/productDetails';
import CardShell from '../components/CardShell';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import usePageTitle from '../utils/usePageTitle';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProduct(id);
  usePageTitle(product?.name ?? 'Product not found', product?.summary);

  if (!product) {
    return (
      <CardShell>
        <PageHeader backTo="/products" backLabel="All products" title="Product not found" />
        <div className="px-5 py-10 text-center sm:px-7">
          <p className="text-[15px] text-muted">This product doesn&apos;t exist or has moved.</p>
          <Link to="/products" className="btn-primary mt-6">
            View all products
          </Link>
        </div>
      </CardShell>
    );
  }

  const navList = aiProducts.some((item) => item.id === product.id) ? aiProducts : allProducts;
  const i = navList.indexOf(product);
  const prev = navList[(i - 1 + navList.length) % navList.length];
  const next = navList[(i + 1) % navList.length];
  const p = { ...product, ...productDetails[product.id] };

  return (
    <CardShell>
      <PageHeader backTo="/products" backLabel="All products" eyebrow={sectorLabel(p.sector)} title={p.name}>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/75">{p.subtitle}</p>
      </PageHeader>

      <div className="px-5 pt-5 sm:px-7">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <img
            src={p.hero}
            alt={`${p.name} product interface`}
            width="960"
            height="540"
            decoding="async"
            className="aspect-video h-auto w-full object-cover"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-surface px-3 py-1 text-[12px] font-medium text-ink">{p.category}</span>
          {p.isAI && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-[12px] font-medium text-white">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              AI Product
            </span>
          )}
          {p.year && (
            <span className="rounded-full border border-line px-3 py-1 text-[12px] font-medium text-muted">{p.year}</span>
          )}
        </div>

        <p className="mt-4 text-[15.5px] leading-relaxed text-ink">{p.summary}</p>
      </div>

      {p.metrics.length > 0 && (
        <Reveal as="section" aria-label="Results" className="px-5 pt-6 sm:px-7">
          <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white py-3.5">
            {p.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse items-center gap-0.5 px-1.5 text-center">
                <dt className="text-[11px] leading-tight text-muted">{m.label}</dt>
                <dd className="text-[17px] font-semibold tracking-tight break-words text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {p.overview.length > 0 && (
        <Reveal as="section" aria-labelledby="overview-heading" className="px-5 pt-9 sm:px-7">
          <SectionHeading id="overview-heading">Overview</SectionHeading>
          <div className="space-y-3 text-[14.5px] leading-relaxed text-muted">
            {p.overview.map((t) => (
              <p key={t.slice(0, 40)}>{t}</p>
            ))}
          </div>
        </Reveal>
      )}

      {p.features.length > 0 && (
        <Reveal as="section" aria-labelledby="features-heading" className="px-5 pt-9 sm:px-7">
          <SectionHeading id="features-heading">Key features</SectionHeading>
          <ul className="card divide-y divide-line">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3 px-4 py-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="text-[14px] leading-snug text-ink">{f}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {p.technicalOverview.length > 0 && (
        <Reveal as="section" aria-labelledby="tech-overview-heading" className="px-5 pt-9 sm:px-7">
          <SectionHeading id="tech-overview-heading">How we built it</SectionHeading>
          <div className="space-y-3 text-[14.5px] leading-relaxed text-muted">
            {p.technicalOverview.map((t) => (
              <p key={t.slice(0, 40)}>{t}</p>
            ))}
          </div>
        </Reveal>
      )}

      {p.technologies.length > 0 && (
        <Reveal as="section" aria-labelledby="stack-heading" className="px-5 pt-9 sm:px-7">
          <SectionHeading id="stack-heading">Technologies</SectionHeading>
          <ul className="flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <li key={t} className="rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <Reveal as="section" aria-label="Next steps" className="px-5 pt-9 sm:px-7">
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
          View full product page
          <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href={`mailto:${company.email}?subject=${encodeURIComponent(`Enquiry about ${p.name}`)}`}
          className="btn-secondary mt-3 w-full"
        >
          <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
          Discuss a similar project
        </a>
      </Reveal>

      <nav aria-label="More products" className="grid grid-cols-2 gap-3 px-5 pt-9 sm:px-7">
        <Link
          to={`/products/${prev.id}`}
          className="group flex min-h-16 flex-col justify-center rounded-2xl border border-line p-3 transition hover:border-ink/30"
        >
          <span className="inline-flex items-center gap-1 text-[11.5px] text-muted">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous
          </span>
          <span className="mt-0.5 truncate text-[14px] font-medium text-ink">{prev.name}</span>
        </Link>
        <Link
          to={`/products/${next.id}`}
          className="group flex min-h-16 flex-col items-end justify-center rounded-2xl border border-line p-3 text-right transition hover:border-ink/30"
        >
          <span className="inline-flex items-center gap-1 text-[11.5px] text-muted">
            Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="mt-0.5 max-w-full truncate text-[14px] font-medium text-ink">{next.name}</span>
        </Link>
      </nav>
    </CardShell>
  );
}
