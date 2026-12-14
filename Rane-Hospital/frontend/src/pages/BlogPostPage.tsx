import { Link, useParams } from "react-router-dom";
import type { HospitalCatalog } from "../types/hospital";
import { ArrowRightIcon, CalendarIcon } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";

interface BlogPostPageProps {
  catalog: HospitalCatalog;
}

export function BlogPostPage({ catalog }: BlogPostPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const post = catalog.blogs.find((b) => b.slug === slug) || catalog.blogs[0];
  const others = catalog.blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  const readMinutes = Math.max(
    2,
    Math.round(post.sections.join(" ").split(/\s+/).length / 180)
  );

  return (
    <>
      <PageHeader
        eyebrow={`${post.date} · ${readMinutes} min read`}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Health Blog", to: "/blog" },
          { label: post.title.slice(0, 36) + (post.title.length > 36 ? "…" : "") }
        ]}
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <article className="lg:col-span-8 space-y-5 text-base text-ink leading-relaxed">
            {post.sections.map((p, idx) => (
              <p key={idx} className="text-slateink leading-relaxed">
                {p}
              </p>
            ))}

            <div className="mt-8 bg-sage-wash border border-sage-border border-l-4 border-l-botanical p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Want to discuss symptoms or preventive screening?
                </h2>
                <p className="text-xs text-slateink mt-1">
                  Consult with Rane Hospital&apos;s specialists in Chembur West.
                </p>
              </div>
              <Link
                to="/make-appointment"
                className="shrink-0 inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3 min-h-[44px]"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
              More Health Articles
            </h3>
            <div className="space-y-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="block bg-sage-wash border border-sage-border hover:border-botanical p-4 space-y-1.5 transition-colors"
                >
                  <span className="font-mono text-[10px] text-slateink">{item.date}</span>
                  <h4 className="font-serif text-base font-semibold text-ink leading-snug">
                    {item.title}
                  </h4>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-botanical">
                    <span>Read</span>
                    <ArrowRightIcon className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
