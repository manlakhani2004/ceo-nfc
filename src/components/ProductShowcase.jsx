import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid, Sparkles } from 'lucide-react';
import { aiProducts, featuredProducts as products, sectorLabel } from '../data/allProducts';
import { preload } from '../pages/loaders';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const SLIDES = products.length + 1; // featured products + "view all" card

export default function ProductShowcase() {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const stepWidth = () => {
    const el = track.current;
    const card = el?.querySelector('li');
    return card ? card.getBoundingClientRect().width + 12 : (el?.clientWidth ?? 300) * 0.84;
  };

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
    setIndex(el.scrollLeft >= max - 2 ? SLIDES - 1 : Math.round(el.scrollLeft / stepWidth()));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sync]);

  const scroll = (dir) => track.current?.scrollBy({ left: dir * stepWidth(), behavior: 'smooth' });

  const navBtn =
    'flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink/30 active:scale-95 disabled:pointer-events-none disabled:opacity-35';

  return (
    <Reveal as="section" aria-labelledby="products-heading" className="pt-8">
      <div className="px-5 sm:px-7">
        <SectionHeading
          id="products-heading"
          action={
            <div className="flex gap-2">
              <button type="button" className={navBtn} onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous product">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" className={navBtn} onClick={() => scroll(1)} disabled={atEnd} aria-label="Next product">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          }
        >
          <span className="min-[360px]:hidden">Our products</span>
          <span className="hidden min-[360px]:inline">Our products &amp; solutions</span>
        </SectionHeading>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Featured products — swipe or scroll sideways"
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 pt-0.5 pb-3 sm:scroll-px-7 sm:px-7"
      >
        {products.map((p, i) => (
          <li key={p.id} className="w-[84%] max-w-[320px] shrink-0 snap-start">
            <Link
              to={`/products/${p.id}`}
              onPointerEnter={() => preload('productDetail')}
              onTouchStart={() => preload('productDetail')}
              aria-label={`${p.name} — view product`}
              className="card group flex h-full flex-col overflow-hidden rounded-[22px] transition duration-150 active:scale-[0.985] motion-reduce:active:scale-100"
            >
              <div className="relative aspect-video overflow-hidden bg-surface">
                <img
                  src={p.thumb}
                  alt=""
                  width="640"
                  height="360"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-medium text-ink shadow-sm backdrop-blur">
                  {p.isAI && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                  {sectorLabel(p.sector)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[17px] font-semibold tracking-tight text-ink">{p.name}</h3>
                <p className="mt-1 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-muted">{p.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink">
                  Explore
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
        <li className="w-[84%] max-w-[320px] shrink-0 snap-start">
          <Link
            to="/products"
            onPointerEnter={() => preload('products')}
            onTouchStart={() => preload('products')}
            className="group flex h-full min-h-[240px] flex-col items-center justify-center gap-3 rounded-[22px] border border-dashed border-ink/20 bg-surface p-5 text-center transition hover:border-ink/40 hover:bg-white active:scale-[0.985] motion-reduce:active:scale-100"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
              <LayoutGrid className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-[16px] font-semibold text-ink">View all {aiProducts.length} products</span>
            <span className="inline-flex items-center gap-1 text-[13px] text-muted transition group-hover:text-ink">
              Explore AI products <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </li>
      </ul>

      {/* Position indicator */}
      <div className="flex items-center justify-center gap-1.5 pt-1" aria-hidden="true">
        {Array.from({ length: SLIDES }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-5 bg-ink' : 'w-1.5 bg-ink/20'}`}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing item {index + 1} of {SLIDES}
      </p>
    </Reveal>
  );
}
