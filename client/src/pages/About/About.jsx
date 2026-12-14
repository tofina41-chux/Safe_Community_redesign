
import {
  Compass,
  Users,
  Handshake,
  BookOpen,
  ArrowDown,
} from 'lucide-react';

import SectionHeading from '../../components/common/SectionHeading.jsx';
import CTASection from '../../components/common/CTASection.jsx';
import Button from '../../components/ui/Button.jsx';

const aboutSections = [
  {
    id: 'mission',
    number: '01',
    title: 'Mission & Vision',
    description:
      'Discover the organisation’s mission, vision and the values that guide its work.',
    icon: Compass,
    theme: 'blue',
  },
  {
    id: 'story',
    number: '02',
    title: 'Our Story',
    description:
      'Learn about the organisation’s background, journey and development.',
    icon: BookOpen,
    theme: 'green',
  },
  {
    id: 'leadership',
    number: '03',
    title: 'Board & Leadership',
    description:
      'Meet the people responsible for providing leadership and direction.',
    icon: Users,
    theme: 'orange',
  },
  {
    id: 'partners',
    number: '04',
    title: 'Our Partners',
    description:
      'Explore the organisations and stakeholders connected to our work.',
    icon: Handshake,
    theme: 'red',
  },
];

const sectionThemes = {
  blue: {
    icon: 'bg-sky-100 text-sky-700',
    number: 'text-brand-primary-700',
    line: 'bg-brand-primary-500',
  },
  green: {
    icon: 'bg-green-100 text-green-700',
    number: 'text-brand-secondary-700',
    line: 'bg-brand-secondary-500',
  },
  orange: {
    icon: 'bg-orange-100 text-orange-700',
    number: 'text-brand-orange-600',
    line: 'bg-brand-orange-500',
  },
  red: {
    icon: 'bg-red-100 text-red-700',
    number: 'text-brand-red-600',
    line: 'bg-brand-red-500',
  },
};

function ContentSection({
  id,
  number,
  title,
  description,
  icon: Icon,
  theme,
}) {
  const styles = sectionThemes[theme] || sectionThemes.blue;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="group scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:p-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          aria-hidden="true"
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
        >
          <Icon size={26} strokeWidth={1.7} />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold tracking-widest ${styles.number}`}>
              {number}
            </span>

            <span className={`h-px w-8 ${styles.line}`} />

            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              About the organisation
            </span>
          </div>

          <h2
            id={`${id}-heading`}
            className="mt-3 font-heading text-2xl font-bold tracking-tight text-slate-950"
          >
            {title}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            {description}
          </p>

          <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Content awaiting confirmation
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Official {title.toLowerCase()} content will be added here after
              confirmation by Safe Community Kenya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="public-about">

      {/* About hero - full background logo */}
      <section className="relative isolate flex min-h-[580px] items-center overflow-hidden bg-slate-950 sm:min-h-[650px] lg:min-h-[700px]">

        {/* Full-width logo background */}
        <img
          src="/assets/branding/logo.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark overlays for readable text */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20" />

        {/* Hero content */}
        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand-secondary-500" />
              Get to know us
            </span>

            <h1 className="mt-7 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl">
              About
              <span className="block text-white">
                Safe Community Kenya.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Learn about the organisation, its story, the people who
              provide leadership and the partnerships connected to its work.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#mission">
                Discover who we are
              </Button>

              <a
                href="#about-sections"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-brand-orange-500"
              >
                Explore our profile
                <ArrowDown size={16} />
              </a>
            </div>

            {/* Brand colour accents */}
            <div className="mt-12 flex items-center gap-2">
              <span className="h-1.5 w-12 rounded-full bg-brand-primary-500" />
              <span className="h-1.5 w-8 rounded-full bg-brand-secondary-500" />
              <span className="h-1.5 w-4 rounded-full bg-brand-orange-500" />
              <span className="h-1.5 w-3 rounded-full bg-brand-red-500" />
            </div>

          </div>
        </div>
      </section>

      {/* Page navigation */}
      <nav
        aria-label="About page sections"
        className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-5 py-4 sm:px-8">
          {aboutSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="shrink-0 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-primary-500 hover:bg-sky-50 hover:text-brand-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary-500 focus-visible:ring-offset-2"
            >
              {section.title}
            </a>
          ))}
        </div>
      </nav>

      {/* About content */}
      <section
        id="about-sections"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-10">
          <SectionHeading
            eyebrow="Who we are"
            title="The organisation behind the work."
            description="Explore the key parts of Safe Community Kenya’s organisational profile."
            theme="blue"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {aboutSections.map((section) => (
            <ContentSection key={section.id} {...section} />
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        <CTASection
          eyebrow="Stay connected"
          title="Interested in learning more?"
          description="Explore the organisation’s programmes and discover ways to connect and participate."
          primaryLabel="Explore programmes"
          primaryTo="/programmes"
          secondaryLabel="Get involved"
          secondaryTo="/get-involved"
          theme="dark"
        />
      </section>
    </div>
  );
}
