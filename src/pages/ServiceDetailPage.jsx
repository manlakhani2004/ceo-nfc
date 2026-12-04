import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Mail, Target, Wrench } from 'lucide-react';
import { BOOK_A_CALL_URL, getGroup, getService, serviceItems } from '../data/services';
import { company } from '../data/company';
import CardShell from '../components/CardShell';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import usePageTitle from '../utils/usePageTitle';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const s = getService(id);
  usePageTitle(s?.title ?? 'Service not found', s?.tagline);

  if (!s) {
    return (
      <CardShell>
        <PageHeader backTo="/services" backLabel="All services" title="Service not found" />
        <div className="px-5 py-10 text-center sm:px-7">
          <p className="text-[15px] text-muted">This service doesn&apos;t exist or has moved.</p>
          <Link to="/services" className="btn-primary mt-6">
            View all services
          </Link>
        </div>
      </CardShell>
    );
  }

  const group = getGroup(s.group);
  const i = serviceItems.indexOf(s);
  const prev = serviceItems[(i - 1 + serviceItems.length) % serviceItems.length];
  const next = serviceItems[(i + 1) % serviceItems.length];

  return (
    <CardShell>
      <PageHeader backTo="/services" backLabel="All services" eyebrow={`${s.number} · ${group.title}`} title={s.title}>
        <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{s.tagline}</p>
      </PageHeader>

      <Reveal as="section" aria-labelledby="how-heading" className="px-5 pt-8 sm:px-7">
        <SectionHeading id="how-heading">How it works</SectionHeading>
        <div className="card flex gap-3.5 p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-[14.5px] leading-relaxed text-ink">{s.howItWorks}</p>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="outcome-heading" className="px-5 pt-8 sm:px-7">
        <SectionHeading id="outcome-heading">The outcome</SectionHeading>
        <div className="flex gap-3.5 rounded-3xl bg-ink p-4 text-white">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
            <Target className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-[14.5px] leading-relaxed text-white/90">{s.outcome}</p>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="deliverables-heading" className="px-5 pt-8 sm:px-7">
        <SectionHeading id="deliverables-heading">What you get</SectionHeading>
        <ul className="card divide-y divide-line">
          {s.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-3 px-4 py-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-[14px] leading-snug text-ink">{d}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" aria-labelledby="group-heading" className="px-5 pt-8 sm:px-7">
        <SectionHeading id="group-heading">Part of {group.title}</SectionHeading>
        <p className="text-[14px] leading-relaxed text-muted">{group.description}</p>
      </Reveal>

      <Reveal as="section" aria-label="Next steps" className="px-5 pt-8 sm:px-7">
        <a href={BOOK_A_CALL_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
          <CalendarCheck className="h-[18px] w-[18px]" aria-hidden="true" />
          Book a discovery call
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href={`mailto:${company.email}?subject=${encodeURIComponent(`Enquiry: ${s.title}`)}`}
          className="btn-secondary mt-3 w-full"
        >
          <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
          Email us about this
        </a>
      </Reveal>

      <nav aria-label="More services" className="grid grid-cols-2 gap-3 px-5 pt-9 sm:px-7">
        <Link
          to={`/services/${prev.id}`}
          className="flex min-h-16 flex-col justify-center rounded-2xl border border-line p-3 transition hover:border-ink/30"
        >
          <span className="inline-flex items-center gap-1 text-[11.5px] text-muted">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous
          </span>
          <span className="mt-0.5 line-clamp-2 text-[13.5px] leading-snug font-medium text-ink">{prev.title}</span>
        </Link>
        <Link
          to={`/services/${next.id}`}
          className="flex min-h-16 flex-col items-end justify-center rounded-2xl border border-line p-3 text-right transition hover:border-ink/30"
        >
          <span className="inline-flex items-center gap-1 text-[11.5px] text-muted">
            Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="mt-0.5 line-clamp-2 text-[13.5px] leading-snug font-medium text-ink">{next.title}</span>
        </Link>
      </nav>
    </CardShell>
  );
}
