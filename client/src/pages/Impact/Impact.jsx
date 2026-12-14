
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  FileText,
  Flag,
  ShieldCheck,
} from 'lucide-react';

import Button from '../../components/ui/Button.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import CTASection from '../../components/common/CTASection.jsx';

const impactSections = [
  {
    id: 'impact-summary',
    number: '01',
    title: 'Impact Summary',
    description:
      'An overview of the organisation’s work, progress and the changes its programmes aim to support.',
    icon: BarChart3,
    theme: 'blue',
    status: 'Impact data coming soon',
  },
  {
    id: 'monitoring-evaluation',
    number: '02',
    title: 'Monitoring & Evaluation',
    description:
      'Learn about the processes used to monitor activities, assess progress and evaluate programme outcomes.',
    icon: ClipboardCheck,
    theme: 'green',
    status: 'M&E framework coming soon',
  },
  {
    id: 'milestones',
    number: '03',
    title: 'Milestones & Progress',
    description:
      'Follow key milestones and progress updates as they are documented and verified.',
    icon: Flag,
    theme: 'orange',
    status: 'Verified milestones coming soon',
  },
  {
    id: 'reports',
    number: '04',
    title: 'Reports & Publications',
    description:
      'Access reports, publications and other documents that provide insight into the organisation’s work.',
    icon: FileText,
    theme: 'red',
    status: 'Publications coming soon',
  },
];

const themes = {
  blue: {
    icon: 'bg-sky-100 text-sky-700',
    number: 'text-brand-primary-700',
    line: 'bg-brand-primary-500',
    hover: 'hover:border-sky-300',
  },
  green: {
    icon: 'bg-green-100 text-green-700',
    number: 'text-brand-secondary-700',
    line: 'bg-brand-secondary-500',
    hover: 'hover:border-green-400',
  },
  orange: {
    icon: 'bg-orange-100 text-orange-700',
    number: 'text-brand-orange-600',
    line: 'bg-brand-orange-500',
    hover: 'hover:border-orange-300',
  },
  red: {
    icon: 'bg-red-100 text-red-700',
    number: 'text-brand-red-600',
    line: 'bg-brand-red-500',
    hover: 'hover:border-red-300',
  },
};

function ImpactCard({ item }) {
  const Icon = item.icon;
  const style = themes[item.theme] || themes.blue;

  return (
    <article
      id={item.id}
      className={`group flex h-full scroll-mt-28 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 ${style.hover}`}
    >
      <div className="flex items-start justify-between">
        <span className={`text-sm font-bold tracking-widest ${style.number}`}>
          {item.number}
        </span>

        <div
          aria-hidden="true"
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.icon}`}
        >
          <Icon size={23} strokeWidth={1.8} />
        </div>
      </div>

      <div className={`mt-6 h-1 w-10 rounded-full ${style.line}`} />

      <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-slate-950">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
        {item.description}
      </p>

      <div className="mt-7 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          {item.status}
        </span>
      </div>
    </article>
  );
}

export default function Impact() {
  return (
    <div className="public-impact">

      {/* Hero */}
      <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-slate-950 sm:min-h-[600px]">

        {/* Ripple background image */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/impact.jpg')",
          }}
          aria-hidden="true"
        />

        {/* Dark overlay for readable text */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/25"
          aria-hidden="true"
        />

        {/* Brand colour atmosphere */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(115deg, rgba(22,139,203,0.22), transparent 48%, rgba(38,150,90,0.18))',
          }}
        />

        {/* Brand accents */}
        <div
          className="pointer-events-none absolute right-10 top-10 hidden items-center gap-2 sm:flex"
          aria-hidden="true"
        >
          <span className="h-2 w-10 rounded-full bg-[#168bcb]" />
          <span className="h-2 w-7 rounded-full bg-[#26965a]" />
          <span className="h-2 w-4 rounded-full bg-[#f39a32]" />
          <span className="h-2 w-3 rounded-full bg-[#d94b45]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              <ShieldCheck size={14} aria-hidden="true" />
              Accountability & transparency
            </span>

            <h1 className="mt-7 font-heading text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Change that reaches further.
              <span className="mt-2 block text-[#168bcb]">
                Impact that lasts.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Explore how Safe Community Kenya documents its work, monitors
              progress and reports on programme results. Because meaningful
              change deserves to be understood, measured and shared.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                href="#impact-overview"
                size="lg"
                showArrow
                className="!bg-white !text-slate-950 hover:!bg-sky-50"
              >
                Explore our impact
              </Button>

              <Button
                href="#reports"
                variant="outline"
                size="lg"
                className="!border-white/70 !text-white hover:!border-white hover:!bg-white/10"
              >
                View reports
              </Button>
            </div>

            {/* Small colour signature */}
            <div className="mt-12 flex items-center gap-2" aria-hidden="true">
              <span className="h-1 w-12 rounded-full bg-[#168bcb]" />
              <span className="h-1 w-8 rounded-full bg-[#26965a]" />
              <span className="h-1 w-5 rounded-full bg-[#f39a32]" />
              <span className="h-1 w-3 rounded-full bg-[#d94b45]" />
            </div>
          </div>
        </div>

        {/* Curved transition */}
        <div
          className="absolute -bottom-1 left-0 h-12 w-full rounded-t-[50%] bg-white sm:h-16"
          aria-hidden="true"
        />
      </section>

      {/* Introduction */}
      <section
        id="impact-overview"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Understanding our work"
              title="Impact goes beyond activities."
              description="Monitoring and evaluation help organisations understand what they do, how they are progressing and what can be learned along the way. This page brings together Safe Community Kenya’s verified impact information, evaluation resources and reports."
              theme="green"
            />
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-7 sm:p-8">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm"
            >
              <BookOpen size={24} />
            </div>

            <h3 className="mt-5 font-heading text-xl font-bold text-slate-950">
              Evidence matters.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Clear documentation and accessible reporting help stakeholders
              understand progress, review findings and follow the organisation’s
              work.
            </p>
          </div>
        </div>
      </section>

      {/* Impact categories */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Explore the evidence"
              title="Impact, learning & accountability"
              description="Explore the different ways progress, learning and results will be documented."
              theme="blue"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {impactSections.map((item) => (
              <ImpactCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Reporting call to action */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <CTASection
          eyebrow="Reports & resources"
          title="Looking for our publications?"
          description="Official reports and publications will be made available here as they are approved for public access."
          primaryLabel="Contact us"
          primaryTo="/contact"
          secondaryLabel="Explore programmes"
          secondaryTo="/programmes"
          theme="dark"
        />
      </section>
    </div>
  );
}
