import { useState } from "react";
import { Link } from "react-router-dom";
import type { HospitalCatalog } from "../types/hospital";
import { ArrowRightIcon, SearchIcon } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";

interface SpecialitiesPageProps {
  catalog: HospitalCatalog;
}

export function SpecialitiesPage({ catalog }: SpecialitiesPageProps) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = catalog.specialities.filter(
    (s) =>
      !q || s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q)
  );

  return (
    <>
      <PageHeader
        eyebrow="19 Clinical Departments"
        title="Specialities & Super-Speciality Care"
        subtitle="Explore comprehensive medical, surgical, cardiac, and rehabilitative departments equipped with diagnostic precision at Rane Hospital, Chembur."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Specialities" }]}
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-sage-wash border border-sage-border p-4">
            <div className="relative flex-1 max-w-md">
              <SearchIcon className="w-4 h-4 text-slateink absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search department (e.g., Cardiology, Orthopedic, Urology)..."
                aria-label="Search clinical specialities"
                className="w-full bg-paper border border-sage-border pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt min-h-[44px]"
              />
            </div>
            <p className="font-mono text-xs text-slateink">
              Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
              {catalog.specialities.length} specialities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((spec, idx) => (
              <article
                key={spec.slug}
                className="bg-sage-wash border border-sage-border border-t-4 border-t-botanical flex flex-col justify-between editorial-frame overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] bg-paper border-b border-sage-border overflow-hidden">
                    <img
                      src={spec.image}
                      alt={spec.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                      <span className="text-botanical font-semibold">
                        Department {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-slateink">
                        {spec.doctorIds.length}{" "}
                        {spec.doctorIds.length === 1 ? "Specialist" : "Specialists"}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-ink">{spec.name}</h2>
                    <p className="text-xs sm:text-sm text-slateink leading-relaxed line-clamp-3">
                      {spec.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-sage-border/70">
                  <Link
                    to={`/specialities/${spec.slug}`}
                    className="anticipate-arrow inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-botanical hover:text-pine"
                  >
                    <span>Explore Department &amp; Doctors</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 arrow-glyph" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
