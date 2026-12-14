
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const variants = {
  primary:
    'bg-brand-primary-600 text-white shadow-sm hover:bg-brand-primary-700',
  secondary:
    'bg-brand-secondary-600 text-white shadow-sm hover:bg-brand-secondary-700',
  outline:
    'border border-slate-300 bg-white text-slate-800 hover:border-brand-primary-500 hover:text-brand-primary-700',
  ghost:
    'bg-transparent text-brand-primary-700 hover:bg-brand-primary-50',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  showArrow = false,
  disabled = false,
  className = '',
  ariaLabel,
}) {
  const isExternal =
    typeof href === 'string' && /^https?:\/\//i.test(href);

  const classes = `
    group inline-flex items-center justify-center gap-2
    rounded-full font-semibold
    transition-all duration-200
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-brand-primary-500 focus-visible:ring-offset-2
    disabled:pointer-events-none disabled:opacity-50
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${className}
  `;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          size={17}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  // Disabled navigation is rendered as a non-interactive element.
  if (disabled && (to || href)) {
    return (
      <span
        aria-disabled="true"
        className={`${classes} cursor-not-allowed opacity-50`}
      >
        {content}
      </span>
    );
  }

  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={classes}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}
