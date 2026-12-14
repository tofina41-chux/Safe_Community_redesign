
import {
  CalendarDays,
  ClipboardList,
  FolderOpen,
  Sparkles,
} from 'lucide-react';

import Button from '../../components/ui/Button.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import CTASection from '../../components/common/CTASection.jsx';

const programmeSections = [
  {
    id: 'programme-areas',
    number: '01',
    title: 'Programme Areas',
    description:
      'Explore the different areas of work through which Safe Community Kenya carries out its mission.',
    icon: FolderOpen,
    theme: 'blue',
    status: 'Programme information coming soon',
  },
  {
    id: 'current-activities',
    number: '02',
    title: 'Current Activities',
    description:
      'Discover updates, community activities and initiatives as they are shared by the organisation.',
    icon: ClipboardList,
    theme: 'green',
    status: 'Activity updates coming soon',
  },
  {
    id: 'upcoming-events',
    number: '03',
    title: 'Upcoming Events',
    description:
      'Keep up with upcoming events, community engagements and opportunities to participate.',
    icon: CalendarDays,
    theme: 'orange',
    status: 'Event announcements coming soon',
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
};

function ProgrammeCard({ item }) {
  const Icon = item.icon;
  const style = themes[item.theme] || themes.blue;

  return (
    <article
      id={item.id}
      className={`group flex h-full scroll-mt-28 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 ${style.hover}`}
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

export default function Programmes() {
  return (
    <div className="public-programmes">

      {/* Full-background hero */}
      <section className="relative isolate flex min-h-[580px] items-center overflow-hidden bg-slate-950 sm:min-h-[650px] lg:min-h-[700px]">

        <img
          src="/images/programmes.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
        />

        {/* Dark overlays */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/10"
        />

        <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <Sparkles size={14} aria-hidden="true" />
              Our work in action
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Programmes that bring
              <span className="block text-orange-400">
                communities together.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
              Learn about the programme areas, activities and events that
              shape the work of Safe Community Kenya.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                href="#programme-areas"
                size="lg"
                showArrow
              >
                Explore programmes
              </Button>

              <Button
                to="/get-involved"
                variant="outline"
                size="lg"
                className="border-white/70 text-white hover:border-white hover:bg-white hover:text-slate-900"
              >
                Get involved
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm font-semibold tracking-wide text-white/85">
              <span className="h-1 w-12 rounded-full bg-orange-400" />
              Explore. Participate. Make a difference.
            </div>
          </div>
        </div>

        {/* Four brand colour accents */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-1.5 w-1/2 bg-sky-500"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 h-1.5 w-1/4 bg-green-500"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-3/4 h-1.5 w-[12.5%] bg-orange-400"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-1.5 w-[12.5%] bg-red-500"
        />
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="What we do"
          title="Turning purpose into action."
          description="This section brings together information about the organisation's programmes, ongoing activities and upcoming engagements. More details will be added as official content becomes available."
          theme="green"
        />
      </section>

      {/* Programme sections */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Explore"
              title="Our programmes and activities"
              description="Find out what we do, what is happening and what is coming next."
              theme="blue"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programmeSections.map((item) => (
              <ProgrammeCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <CTASection
          eyebrow="Be part of the journey"
          title="Interested in supporting our work?"
          description="Find out how you can connect with Safe Community Kenya and contribute to its work."
          primaryLabel="Get involved"
          primaryTo="/get-involved"
          secondaryLabel="Learn about us"
          secondaryTo="/about"
          theme="dark"
        />
      </section>
    </div>
  );
}
