import { Link } from "react-router-dom";
import type { HospitalCatalog } from "../types/hospital";
import { ArrowRightIcon } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";

interface BlogPageProps {
  catalog: HospitalCatalog;
}

export function BlogPage({ catalog }: BlogPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Patient Education & Preventive Cardiology"
        title="Rane Hospital Health Blog"
        subtitle="Evidence-based clinical articles from Rane Hospital clinicians covering stroke awareness, muscle health, sarcopenia, stress management, and cardiac care."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Health Blog" }]}
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalog.blogs.map((post, idx) => {
              const readMinutes = Math.max(
                2,
                Math.round(post.sections.join(" ").split(/\s+/).length / 180)
              );
              return (
                <article
                  key={post.slug}
                  className="bg-sage-wash border border-sage-border border-t-4 border-t-botanical p-6 flex flex-col justify-between space-y-5 editorial-frame"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slateink">
                      <span className="text-botanical font-semibold">
                        Article 0{idx + 1} &middot; {post.date}
                      </span>
                      <span>{readMinutes} min read</span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-slateink leading-relaxed">{post.excerpt}</p>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="anticipate-arrow inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-botanical hover:text-pine pt-3 border-t border-sage-border/70"
                  >
                    <span>Read Full Article</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 arrow-glyph" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
