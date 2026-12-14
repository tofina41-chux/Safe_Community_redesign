
import Button from '../ui/Button.jsx';

export default function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  theme = 'blue',
  className = '',
}) {
  const themes = {
    blue: 'from-brand-primary-700 to-brand-primary-900',
    green: 'from-brand-secondary-700 to-brand-secondary-900',
    dark: 'from-slate-900 to-slate-800',
  };

  return (
    <section
      aria-label={title}
      className={`
        relative isolate overflow-hidden rounded-[2rem]
        bg-gradient-to-br ${themes[theme] || themes.blue}
        px-6 py-12 text-white shadow-lg
        sm:px-10 sm:py-14 lg:px-14
        ${className}
      `}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-brand-orange-500/15 blur-2xl"
      />

      <div className="relative z-10 max-w-3xl">
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
            {eyebrow}
          </p>
        )}

        <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>

        {description && (
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {(primaryLabel && primaryTo) ||
        (secondaryLabel && secondaryTo) ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryLabel && primaryTo && (
              <Button
                to={primaryTo}
                variant="primary"
                size="lg"
                showArrow
                className="!bg-white !text-slate-950 hover:!bg-slate-100"
              >
                {primaryLabel}
              </Button>
            )}

            {secondaryLabel && secondaryTo && (
              <Button
                to={secondaryTo}
                variant="outline"
                size="lg"
                className="!border-white !bg-transparent !text-white hover:!bg-white hover:!text-slate-950"
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
