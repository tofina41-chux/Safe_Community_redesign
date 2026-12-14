
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const themes = {
  blue: {
    icon: 'bg-sky-100 text-sky-700',
    eyebrow: 'text-brand-primary-700',
    hover: 'hover:border-sky-400',
    action: 'text-brand-primary-700',
    focus: 'focus-visible:ring-brand-primary-500',
  },
  green: {
    icon: 'bg-green-100 text-green-700',
    eyebrow: 'text-brand-secondary-700',
    hover: 'hover:border-green-500',
    action: 'text-brand-secondary-700',
    focus: 'focus-visible:ring-brand-secondary-500',
  },
  orange: {
    icon: 'bg-orange-100 text-orange-700',
    eyebrow: 'text-brand-orange-600',
    hover: 'hover:border-orange-400',
    action: 'text-brand-orange-600',
    focus: 'focus-visible:ring-brand-orange-500',
  },
  red: {
    icon: 'bg-red-100 text-red-700',
    eyebrow: 'text-brand-red-600',
    hover: 'hover:border-red-400',
    action: 'text-brand-red-600',
    focus: 'focus-visible:ring-brand-red-500',
  },
};

export default function ContentCard({
  eyebrow,
  title,
  description,
  to,
  href,
  image,
  imageAlt = '',
  imageLoading = 'lazy',
  icon: Icon,
  actionLabel = 'Learn more',
  theme = 'blue',
  className = '',
  children,
}) {
  const Wrapper = to ? Link : href ? 'a' : 'div';
  const styles = themes[theme] || themes.blue;

  const isExternal =
    typeof href === 'string' && /^https?:\/\//i.test(href);

  const isClickable = Boolean(to || href);

  const wrapperProps = to
    ? { to }
    : href
      ? {
          href,
          target: isExternal ? '_blank' : undefined,
          rel: isExternal ? 'noopener noreferrer' : undefined,
        }
      : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`
        group flex h-full flex-col overflow-hidden rounded-2xl
        border border-slate-200 bg-white
        transition-all duration-300
        ${
          isClickable
            ? `hover:-translate-y-1 hover:shadow-lg ${styles.hover} focus-visible:outline-none focus-visible:ring-2 ${styles.focus} focus-visible:ring-offset-2`
            : ''
        }
        ${className}
      `}
    >
      {image && (
        <div className="aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={imageAlt}
            loading={imageLoading}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        {Icon && (
          <div
            aria-hidden="true"
            className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${styles.icon}`}
          >
            <Icon size={23} strokeWidth={1.8} />
          </div>
        )}

        {eyebrow && (
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${styles.eyebrow}`}>
            {eyebrow}
          </p>
        )}

        {title && (
          <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-slate-950">
            {title}
          </h3>
        )}

        {description && (
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {description}
          </p>
        )}

        {children && <div className="mt-4">{children}</div>}

        {isClickable && (
          <span className={`mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold ${styles.action}`}>
            {actionLabel}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        )}
      </div>
    </Wrapper>
  );
}
