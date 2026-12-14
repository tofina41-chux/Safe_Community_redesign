
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'blue',
  className = '',
}) {
  const alignment = {
    left: 'text-left',
    center: 'text-center mx-auto',
  };

  const themes = {
    blue: 'text-brand-primary-700',
    green: 'text-brand-secondary-700',
    orange: 'text-brand-orange-600',
    red: 'text-brand-red-600',
  };

  return (
    <div
      className={`max-w-3xl ${alignment[align] || alignment.left} ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            themes[theme] || themes.blue
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}
