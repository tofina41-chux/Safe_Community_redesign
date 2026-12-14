
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  HeartHandshake,
  Smartphone,
  Package,
  ShieldCheck,
  Gift,
} from 'lucide-react';

const materialItems = [
  {
    title: 'Computers & IT Equipment',
    description:
      'Computers and other technology resources, subject to the organisation’s current needs.',
  },
  {
    title: 'Learning Resources',
    description:
      'Educational materials and resources that may support learning activities.',
  },
  {
    title: 'Equipment & Supplies',
    description:
      'Useful equipment and supplies identified by the organisation.',
  },
];

function DonationMethod({ icon: Icon, title, description, children }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
        <Icon size={24} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {description}
      </p>

      <div className="mt-6">{children}</div>
    </article>
  );
}

export default function Donate() {
  return (
    <div className="overflow-hidden">

      {/* Hero */}
      <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-slate-950 sm:min-h-[600px]">

        {/* Background image */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/donate.jpg')",
          }}
          aria-hidden="true"
        />

        {/* Dark overlay */}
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
              'linear-gradient(115deg, rgba(22,139,203,0.20), transparent 50%, rgba(38,150,90,0.18))',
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
              <Heart size={14} />
              Support our work
            </span>

            <h1 className="mt-7 max-w-3xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Every contribution
              <span className="mt-2 block text-[#26965a]">
                counts.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Your willingness to support Safe Community Kenya matters.
              Contributions can take different forms, from financial support
              to useful materials and equipment. Together, we can help create
              opportunities for meaningful community change.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#financial-support"
                className="inline-flex items-center gap-2 rounded-full bg-[#26965a] px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700"
              >
                Financial support
                <ArrowRight size={17} />
              </a>

              <a
                href="#material-support"
                className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-slate-950"
              >
                Material donations
              </a>
            </div>

            <div
              className="mt-12 flex items-center gap-2"
              aria-hidden="true"
            >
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
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#26965a]">
            Ways to contribute
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight !text-slate-950 sm:text-4xl">
            Let's make sure your contribution reaches the right place.
          </h2>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Whether you choose to contribute financially or provide useful
            resources, we encourage you to contact the organisation to
            confirm the available arrangements and current needs.
          </p>
        </div>
      </section>

      {/* Financial support */}
      <section id="financial-support" className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#168bcb]">
              Financial contributions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Make a financial contribution.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Official payment and fundraising information will be published
              here once verified by Safe Community Kenya.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <DonationMethod
              icon={Smartphone}
              title="M-Pesa"
              description="Use the organisation’s verified M-Pesa payment instructions to make a contribution."
            >
              <div className="rounded-xl border border-dashed border-sky-300 bg-sky-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                  Official payment details
                </p>

                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Paybill number
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Awaiting organisational verification
                </p>

                <div className="my-4 border-t border-sky-200" />

                <p className="text-sm font-semibold text-slate-800">
                  Account number / reference
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Awaiting confirmation
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-700">
                  <ShieldCheck size={15} />
                  Payment instructions not yet verified
                </div>
              </div>
            </DonationMethod>

            <DonationMethod
              icon={HeartHandshake}
              title="Online Fundraising"
              description="Support the organisation through its official fundraising campaign when a verified link is available."
            >
              <div className="rounded-xl border border-dashed border-green-300 bg-green-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Fundraising campaign
                </p>

                <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                  <Gift size={24} />
                </div>

                <p className="mt-4 text-sm font-semibold text-slate-800">
                  Official fundraising link
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Awaiting confirmation from the organisation.
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-700">
                  <ShieldCheck size={15} />
                  Campaign link not yet verified
                </div>
              </div>
            </DonationMethod>
          </div>
        </div>
      </section>

      {/* Material support */}
      <section
        id="material-support"
        className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#26965a]">
              Beyond money
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Give resources that can be put to use.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Material contributions may help address practical needs.
              Please confirm availability, suitability and delivery
              arrangements with the organisation before making a donation.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#168bcb] px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
            >
              Discuss a donation
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {materialItems.map((item, index) => (
              <article
                key={item.title}
                className={`rounded-2xl border border-slate-200 p-6 ${
                  index === 0
                    ? 'bg-sky-50/70 sm:col-span-2'
                    : 'bg-white'
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#26965a] shadow-sm">
                  <Package size={21} />
                </div>

                <h3 className="mt-4 font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust and contact */}
      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-7 py-10 text-white sm:px-12 sm:py-12">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#168bcb]/20 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#26965a]/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                Questions before contributing?
              </p>

              <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                Let's make sure your contribution reaches the right place.
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Contact Safe Community Kenya to confirm official donation
                channels, current needs and the appropriate arrangements.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#26965a] px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 md:self-center"
            >
              Contact the organisation
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
