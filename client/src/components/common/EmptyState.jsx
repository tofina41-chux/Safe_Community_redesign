
import { Link } from 'react-router-dom';
import { Inbox, ArrowRight, ExternalLink } from 'lucide-react';

export default function EmptyState({
  title = 'Nothing to display yet',
  description = 'There is no content available here at the moment. Please check back later.',
  icon: Icon = Inbox,
  actionLabel,
  actionTo,
  actionHref,
  className = '',
}) {
  const isExternal =
    typeof actionHref === 'string' && /^https?:\/\//i.test(actionHref);

  const actionClassName = `
    mt-5 inline-flex items-center gap-2 rounded-full
    bg-brand-primary-600 px-5 py-2.5
    text-sm font-semibold text-white
    transition-colors hover:bg-brand-primary-700
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-brand-primary-500 focus-visible:ring-offset-2
  `;

  return (
    <div
      className={`
        flex flex-col items-center justify-center rounded-2xl
        border border-dashed border-slate-300 bg-slate-50
        px-6 py-12 text-center
        ${className}
      `}
      role="status"
    >
      <div
        aria-hidden="true"
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary-50 text-brand-primary-700"
      >
        <Icon size={27} strokeWidth={1.7} />
      </div>

      <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
        {description}
      </p>

      {actionLabel && actionTo && (
        <Link to={actionTo} className={actionClassName}>
          {actionLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}

      {actionLabel && actionHref && !actionTo && (
        <a
          href={actionHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className={actionClassName}
        >
          {actionLabel}
          {isExternal ? (
            <ExternalLink size={16} aria-hidden="true" />
          ) : (
            <ArrowRight size={16} aria-hidden="true" />
          )}
        </a>
      )}
    </div>
  );
}
