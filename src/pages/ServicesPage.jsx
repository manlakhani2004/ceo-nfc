import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  ChevronRight,
  Cloud,
  FileSearch,
  Handshake,
  Layers,
  MessageSquare,
  MonitorSmartphone,
  Rocket,
  Users,
  Workflow,
  Wand2,
} from 'lucide-react';
import {
  coreServices,
  onboardingSteps,
  serviceGroups,
  serviceItems,
  servicesIntro,
} from '../data/services';
import CardShell from '../components/CardShell';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import usePageTitle from '../utils/usePageTitle';

const coreIcons = {
  'ai-agents': Bot,
  'generative-ai': FileSearch,
  salesforce: Cloud,
  'power-bi': BarChart3,
  servicenow: Workflow,
  'web-mobile': MonitorSmartphone,
};
const groupIcons = { 'ai-modernization': Wand2, 'dedicated-teams': Users, 'saas-partner': Rocket };
const stepIcons = [MessageSquare, Layers, Users, Handshake];

function ProjectLink({ project }) {
  if (!project) return null;
  const cls = 'mt-3 inline-flex min-h-9 items-center gap-1 text-[13px] font-medium text-ink underline-offset-4 hover:underline';
  return project.productId ? (
    <Link to={`/products/${project.productId}`} className={cls}>
      See {project.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
    </Link>
  ) : (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={cls}>
      See {project.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function ServicesPage() {
  usePageTitle('Our Services', servicesIntro);

  return (
    <CardShell>
      <PageHeader backTo="/" backLabel="Back to card" eyebrow="Qrious Tech" title="Our Services">
        <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{servicesIntro}</p>
      </PageHeader>

      {/* Core capabilities */}
      <Reveal as="section" aria-labelledby="core-heading" className="px-5 pt-8 sm:px-7">
        <SectionHeading id="core-heading">What we do</SectionHeading>
        <ul className="flex flex-col gap-3">
          {coreServices.map((s) => {
            const Icon = coreIcons[s.id];
            return (
              <li key={s.id} className="card p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-tight text-ink">{s.name}</h3>
                </div>
                <p className="mt-3 text-[15px] leading-snug font-medium text-ink">{s.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${s.name} highlights`}>
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
                <ProjectLink project={s.project} />
              </li>
            );
          })}
        </ul>
      </Reveal>

      {/* Engagement models + detailed services */}
      <Reveal as="section" aria-labelledby="models-heading" className="px-5 pt-10 sm:px-7">
        <SectionHeading id="models-heading">How we work with you</SectionHeading>
        <div className="flex flex-col gap-4">
          {serviceGroups.map((g) => {
            const Icon = groupIcons[g.id];
            const items = serviceItems.filter((s) => s.group === g.id);
            return (
              <article key={g.id} className="card overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-[16px] font-semibold tracking-tight text-ink">{g.title}</h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{g.description}</p>
                </div>
                <ul className="divide-y divide-line border-t border-line">
                  {items.map((s) => (
                    <li key={s.id}>
                      <Link
                        to={`/services/${s.id}`}
                        className="group flex items-start gap-3 px-4 py-3.5 transition hover:bg-surface"
                      >
                        <span className="mt-0.5 w-6 shrink-0 text-[12px] font-semibold text-subtle tabular-nums">
                          {s.number}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="text-[14.5px] font-medium text-ink">{s.title}</span>
                          <span className="mt-0.5 text-[12.5px] leading-snug text-muted">{s.tagline}</span>
                        </span>
                        <ChevronRight
                          className="mt-1 h-4 w-4 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Reveal>

      {/* Onboarding steps */}
      <Reveal as="section" aria-labelledby="steps-heading" className="px-5 pt-10 sm:px-7">
        <SectionHeading id="steps-heading">How it works</SectionHeading>
        <p className="-mt-1 mb-4 text-[13.5px] leading-relaxed text-muted">
          Our onboarding is streamlined so you get started quickly — no surprises, no delays.
        </p>
        <ol className="relative flex flex-col gap-5 pl-1">
          <span aria-hidden="true" className="absolute top-5 bottom-5 left-[21px] w-px bg-line" />
          {onboardingSteps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={s.title} className="relative flex gap-4">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-subtle uppercase">
                    Step {i + 1} · {s.tag}
                  </p>
                  <h3 className="mt-0.5 text-[15px] font-semibold text-ink">{s.title}</h3>
                  <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">{s.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </CardShell>
  );
}
