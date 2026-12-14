
import { useTranslation } from 'react-i18next';
import {
  HeartHandshake,
  Newspaper,
  Target,
  Users,
} from 'lucide-react';

import Button from '../../components/ui/Button.jsx';
import ContentCard from '../../components/ui/ContentCard.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';

const entryPoints = [
  {
    key: 'programmes',
    path: '/programmes',
    description: 'Discover the programmes and areas of work.',
    icon: Users,
    color: 'blue',
  },
  {
    key: 'impact',
    path: '/impact',
    description: 'Explore the organisation’s work and progress.',
    icon: Target,
    color: 'green',
  },
  {
    key: 'news',
    path: '/news',
    description: 'Read updates, stories and announcements.',
    icon: Newspaper,
    color: 'orange',
  },
  {
    key: 'getInvolved',
    path: '/get-involved',
    description: 'Find ways to connect and participate.',
    icon: HeartHandshake,
    color: 'red',
  },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="public-home">

      {/* Full-background hero */}
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-slate-950 sm:min-h-[680px] lg:min-h-[740px]">

        <img
          src="/images/home.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
        />

        {/* Dark overlay for readable text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/10"
        />

        <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              {t('orgName')}
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Community begins
              <span className="block text-white">
                with connection.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
              Discover Safe Community Kenya, explore our programmes and
              learn how you can connect with the organisation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                to="/programmes"
                size="lg"
                showArrow
              >
                {t('nav.programmes')}
              </Button>

              <Button
                to="/get-involved"
                variant="outline"
                size="lg"
                className="border-white/70 text-white hover:border-white hover:bg-white hover:text-slate-900"
              >
                {t('nav.getInvolved')}
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm font-semibold tracking-wide text-white/85">
              <span className="h-1 w-12 rounded-full bg-orange-400" />
              Explore. Connect. Get involved.
            </div>
          </div>
        </div>

        {/* Brand colour accents */}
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

      {/* Explore sections */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-9">
          <SectionHeading
            eyebrow="Explore our website"
            title="Find your way around."
            description="Learn more about the organisation, explore its work and discover opportunities to get involved."
            theme="blue"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {entryPoints.map((item) => (
            <ContentCard
              key={item.key}
              to={item.path}
              title={t(`nav.${item.key}`)}
              description={item.description}
              icon={item.icon}
              actionLabel="Explore"
              theme={item.color}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
