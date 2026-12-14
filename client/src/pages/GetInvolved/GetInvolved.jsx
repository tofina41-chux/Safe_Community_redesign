
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Package,
  Users,
} from 'lucide-react';

import SectionHeading from '../../components/common/SectionHeading.jsx';
import CTASection from '../../components/common/CTASection.jsx';
import Button from '../../components/ui/Button.jsx';

const opportunities = [
  {
    id: 'volunteering',
    number: '01',
    title: 'Volunteer With Us',
    description:
      'Contribute your time, skills and ideas towards supporting the organisation’s work and community initiatives.',
    icon: Users,
    theme: 'blue',
    label: 'Volunteer pathways',
  },
  {
    id: 'internships',
    number: '02',
    title: 'Internships & Attachments',
    description:
      'Explore opportunities to gain practical experience, develop your skills and learn within an organisational environment.',
    icon: GraduationCap,
    theme: 'green',
    label: 'Student pathways',
  },
  {
    id: 'partnerships',
    number: '03',
    title: 'Become a Partner',
    description:
      'Connect with the organisation to explore collaboration, shared initiatives and opportunities for partnership.',
    icon: Handshake,
    theme: 'orange',
    label: 'Partnership pathways',
  },
  {
    id: 'donations',
    number: '04',
    title: 'Support With Materials',
    description:
      'Contribute useful materials and equipment that may support the organisation’s work and operational needs.',
    icon: Package,
    theme: 'red',
    label: 'Material support',
  },
];

const themeStyles = {
  blue: {
    icon: 'bg-brand-primary-50 text-brand-primary-700',
    number: 'text-brand-primary-600',
    hover: 'group-hover:border-brand-primary-200',
    link: 'text-brand-primary-700',
  },
  green: {
    icon: 'bg-brand-secondary-50 text-brand-secondary-700',
    number: 'text-brand-secondary-600',
    hover: 'group-hover:border-brand-secondary-200',
    link: 'text-brand-secondary-700',
  },
  orange: {
    icon: 'bg-brand-orange-50 text-brand-orange-700',
    number: 'text-brand-orange-600',
    hover: 'group-hover:border-brand-orange-200',
    link: 'text-brand-orange-700',
  },
  red: {
    icon: 'bg-brand-red-50 text-brand-red-700',
    number: 'text-brand-red-600',
    hover: 'group-hover:border-brand-red-200',
    link: 'text-brand-red-700',
  },
};

function OpportunityCard({ item }) {
  const Icon = item.icon;
  const styles = themeStyles[item.theme];

  return (
    <article
      id={item.id}
      className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 ${styles.hover}`}
    >
      <div className="flex items-start justify-between">
        <span className={`text-sm font-extrabold tracking-widest ${styles.number}`}>
          {item.number}
        </span>

        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles.icon}`}>
          <Icon size={23} strokeWidth={1.8} />
        </div>
      </div>

      <h3 className="mt-7 font-heading text-xl font-bold tracking-tight text-slate-900">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
        {item.description}
      </p>

      <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
        <span className="text-xs font-semibold text-slate-400">
          {item.label}
        </span>

        <Link
          to="/contact"
          className={`inline-flex items-center gap-1.5 text-sm font-bold transition hover:gap-2.5 ${styles.link}`}
          aria-label={`Enquire about ${item.title}`}
        >
          Enquire
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default function GetInvolved() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-primary-50 via-white to-brand-secondary-50">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-primary-200/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-secondary-200/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-primary-700">
              <HeartHandshake size={15} />
              Be part of something meaningful
            </span>

            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Change begins when{' '}
              <span className="text-brand-primary-600">
                we participate.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              There are different ways to connect with Safe Community Kenya.
              Whether you have time, skills, resources or an idea for
              collaboration, discover how you could contribute.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#opportunities" size="lg" showArrow>
                Explore opportunities
              </Button>

              <Button to="/contact" variant="outline" size="lg">
                Talk to us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Your contribution matters"
              title="Different skills. Different strengths. Shared possibilities."
              description="Supporting an organisation does not look the same for everyone. You might be a student seeking experience, a professional willing to volunteer, an organisation interested in partnering or someone who can contribute useful resources."
              theme="green"
            />
          </div>

          <div className="rounded-2xl border border-brand-secondary-100 bg-brand-secondary-50/70 p-7 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-secondary-700 shadow-sm">
              <BriefcaseBusiness size={24} />
            </div>

            <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
              There is room to contribute.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Explore the different pathways and contact the organisation
              to discuss your interests, skills and possible opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section id="opportunities" className="scroll-mt-24 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Find your pathway"
            title="How would you like to get involved?"
            description="Explore the different ways individuals and organisations can connect with Safe Community Kenya."
            theme="blue"
            className="mb-9"
          />

          <div className="grid gap-5 md:grid-cols-2">
            {opportunities.map((item) => (
              <OpportunityCard key={item.id} item={item} />
            ))}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-slate-500">
            These are possible pathways for engagement, not confirmation of
            currently available vacancies or open calls. Contact the
            organisation to enquire about current opportunities.
          </p>
        </div>
      </section>

      {/* Material support */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-8 rounded-3xl border border-brand-primary-100 bg-brand-primary-50/60 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-secondary-700">
              Beyond financial contributions
            </p>

            <h2 className="mt-3 font-heading text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Useful resources can make a difference too.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Material support may include equipment, learning resources
              and other items identified by the organisation as useful
              to its work.
            </p>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              Please contact the organisation to confirm current needs
              and suitable donation arrangements before making a contribution.
            </p>
          </div>

          <Button to="/donate" variant="secondary" size="lg" showArrow>
            Explore support options
          </Button>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16">
        <CTASection
          eyebrow="Let's start a conversation"
          title="Have an idea or want to contribute?"
          description="Your time, skills, resources or willingness to collaborate could be a starting point. Reach out to Safe Community Kenya and start a conversation."
          primaryLabel="Contact the team"
          primaryTo="/contact"
          secondaryLabel="Explore our programmes"
          secondaryTo="/programmes"
          theme="dark"
        />
      </section>
    </div>
  );
}
