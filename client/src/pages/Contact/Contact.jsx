
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  HeartHandshake,
  Smartphone,
  Package,
  ShieldCheck,
  Gift,
  Laptop,
  BookOpen,
  Boxes,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';

const materialItems = [
  {
    icon: Laptop,
    number: '01',
    title: 'Computers & IT Equipment',
    description:
      'Computers and other technology resources, subject to the organisation’s current needs.',
    background: 'bg-sky-50',
    iconColor: 'text-sky-700',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Learning Resources',
    description:
      'Educational materials and resources that may support learning activities.',
    background: 'bg-green-50',
    iconColor: 'text-green-700',
  },
  {
    icon: Boxes,
    number: '03',
    title: 'Equipment & Supplies',
    description:
      'Useful equipment and supplies identified by the organisation.',
    background: 'bg-orange-50',
    iconColor: 'text-orange-700',
  },
];

function DonationMethod({ icon: Icon, title, description, children }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5 sm:p-9">
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-700 transition group-hover:bg-sky-700 group-hover:text-white">
          <Icon size={26} strokeWidth={1.8} />
        </div>
        <ShieldCheck size={20} className="text-slate-300" />
      </div>

      <h3 className="mt-7 text-xl font-extrabold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {description}
      </p>

      <div className="mt-7 flex-1">{children}</div>
    </article>
  );
}

function VerificationNotice({ children }) {
  return (
    <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-orange-50 px-4 py-3 text-xs font-semibold leading-5 text-orange-800">
      <ShieldCheck size={16} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

export default function Donate() {
  return (
    <main className="overflow-hidden pb-10">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-green-500/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)',
              backgroundSize: '54px 54px',
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-300/25 bg-green-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-green-200">
              <Heart size={14} />
              Support our work
            </span>

            <h1 className="mt-8 max-w-3xl text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Every contribution
              <span className="block text-green-300">counts.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Support can take many forms. From financial contributions
              to useful resources, every offer of support begins with
              understanding what is needed and how it can help.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#financial-support"
                className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-500"
              >
                Financial support
                <ArrowRight size={17} />
              </a>

              <a
                href="#material-support"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Material donations
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-7 shadow-2xl backdrop-blur-sm sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-400/15 text-green-300">
                <HeartHandshake size={30} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
                Support beyond a transaction
              </p>

              <h2 className="mt-4 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                Meaningful support starts with shared purpose.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Whether through resources, collaboration or financial
                assistance, let's first establish what the organisation needs.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6">
                <ShieldCheck size={21} className="shrink-0 text-green-300" />
                <p className="text-xs leading-6 text-slate-300">
                  Always confirm official donation arrangements before
                  sending money or materials.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-3 -z-10 h-32 w-32 rounded-full bg-sky-400/20 blur-2xl" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-sky-500 via-green-500 to-orange-400" />
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
            Ways to contribute
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Support can take many forms.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Whether you choose to contribute financially or provide useful
            resources, we encourage you to contact the organisation to
            confirm the available arrangements and current needs.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <span className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700">
              Financial contributions
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700">
              Equipment and resources
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700">
              Collaboration
            </span>
          </div>
        </div>
      </section>

      {/* Financial support */}
      <section
        id="financial-support"
        className="scroll-mt-24 bg-slate-50 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">
                Financial contributions
              </p>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Make a financial contribution.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                Official payment and fundraising information will be
                published here once verified by Safe Community Kenya.
              </p>
            </div>

            <span className="text-sm font-semibold text-slate-400">
              01 / Financial support
            </span>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <DonationMethod
              icon={Smartphone}
              title="M-Pesa"
              description="Use the organisation's verified M-Pesa payment instructions to make a contribution."
            >
              <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/80 p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-sky-800">
                    Official payment details
                  </p>
                  <Smartphone size={19} className="text-sky-700" />
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-slate-500">
                    Paybill number
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-slate-800">
                    Awaiting verification
                  </p>
                </div>

                <div className="my-5 border-t border-sky-200" />

                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Account number / reference
                  </p>
                  <p className="mt-1 text-base font-bold text-slate-800">
                    Awaiting confirmation
                  </p>
                </div>

                <VerificationNotice>
                  Payment instructions have not yet been verified.
                </VerificationNotice>
              </div>
            </DonationMethod>

            <DonationMethod
              icon={HeartHandshake}
              title="Online fundraising"
              description="Support the organisation through its official fundraising campaign when a verified link is available."
            >
              <div className="rounded-2xl border border-dashed border-green-300 bg-green-50/80 p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-green-800">
                    Fundraising campaign
                  </p>
                  <Gift size={20} className="text-green-700" />
                </div>

                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-green-700 shadow-sm">
                  <Heart size={25} />
                </div>

                <p className="mt-5 text-xs font-semibold text-slate-500">
                  Official fundraising link
                </p>
                <p className="mt-1 text-lg font-extrabold text-slate-800">
                  Awaiting confirmation
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Verified campaign information will be displayed here
                  when supplied by the organisation.
                </p>

                <VerificationNotice>
                  Campaign details and link are not yet verified.
                </VerificationNotice>
              </div>
            </DonationMethod>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <ShieldCheck size={21} className="mt-0.5 shrink-0 text-green-700" />
            <p className="text-sm leading-7 text-slate-600">
              <strong className="text-slate-900">
                Please verify before paying.
              </strong>{' '}
              Do not send money to unofficial numbers or accounts.
              Confirm payment instructions directly with the organisation.
            </p>
          </div>
        </div>
      </section>

      {/* Material support */}
      <section
        id="material-support"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
              Beyond money
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Give resources that can be put to use.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              Support doesn't always have to be financial. Useful
              equipment, learning materials and other resources may
              contribute to practical organisational needs.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Before arranging a material donation, please confirm
              suitability, availability and delivery arrangements
              with the organisation.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-sky-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-sky-800"
            >
              Discuss a donation
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {materialItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className={`group rounded-3xl border border-slate-200 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    item.background
                  } ${
                    item.number === '01' ? 'sm:col-span-2 sm:p-9' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                      <Icon size={23} className={item.iconColor} />
                    </div>
                    <span className="text-sm font-bold tracking-widest text-slate-400">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust and contact */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-12 -top-20 -z-10 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 -z-10 h-64 w-64 rounded-full bg-green-500/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-300">
                <MessageCircle size={24} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                Questions before contributing?
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Let's make sure your contribution reaches the right place.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
                Contact Safe Community Kenya to confirm official
                donation channels, current needs and the appropriate
                arrangements.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-green-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-green-500 md:self-center"
            >
              Contact the organisation
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative mt-12 grid gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="shrink-0 text-green-300" />
              <span className="text-xs font-medium text-slate-300">
                Confirm current needs
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="shrink-0 text-green-300" />
              <span className="text-xs font-medium text-slate-300">
                Verify official channels
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="shrink-0 text-green-300" />
              <span className="text-xs font-medium text-slate-300">
                Agree on arrangements
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
