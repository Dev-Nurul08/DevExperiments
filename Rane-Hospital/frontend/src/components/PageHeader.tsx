import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  rightSlot?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumbs, rightSlot }: PageHeaderProps) {
  return (
    <section className="bg-sage-wash border-b border-sage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slateink">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-botanical transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-botanical font-semibold">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-botanical shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-botanical font-semibold">
                {eyebrow}
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ink tracking-tight leading-[1.1]">
              {title}
            </h1>
            <p className="text-xs sm:text-base text-slateink leading-relaxed">{subtitle}</p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
