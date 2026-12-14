import { useState } from "react";
import { Link } from "react-router-dom";
import type { HospitalCatalog } from "../types/hospital";
import { ArrowRightIcon, ArrowUpRightIcon, AwardIcon, QuoteIcon } from "../components/Icons";
import { ImageLightbox } from "../components/MediaModals";
import { PageHeader } from "../components/PageHeader";

interface AboutPageProps {
  catalog: HospitalCatalog;
}

export function AboutPage({ catalog }: AboutPageProps) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="About Rane Hospital Pvt. Ltd."
        title="Over 40 Years of Clinical Care & Community Service"
        subtitle={catalog.about.summary}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
      />

      {/* Campus Story & Strengths */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-ink">{catalog.about.headline}</h2>
            <p className="text-sm sm:text-base text-slateink leading-relaxed">
              {catalog.about.secondary}
            </p>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold mb-3">
                Our Clinical Strengths
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {catalog.about.strengths.map((item) => (
                  <li
                    key={item}
                    className="bg-sage-wash border border-sage-border p-3.5 text-xs sm:text-sm text-ink font-medium flex items-start gap-2.5"
                  >
                    <span className="w-2 h-2 bg-botanical mt-1.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3 min-h-[44px]"
              >
                <span>Meet Our 35 Specialists</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/specialities"
                className="inline-flex items-center gap-2 border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-5 py-3 min-h-[44px]"
              >
                <span>View 19 Specialities</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-sage-wash border border-sage-border p-4 editorial-frame">
              <img
                src={catalog.assets.building}
                alt="Rane Hospital & Mumbai Heart Clinic Campus"
                className="w-full h-80 object-contain bg-paper border border-sage-border p-2"
              />
              <p className="text-xs text-slateink mt-3 font-mono">
                Rane Hospital Pvt. Ltd. &middot; {catalog.contacts.address.formatted}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman's Desk */}
      <section className="bg-pine text-paper border-b border-botanical">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
          <QuoteIcon className="w-10 h-10 text-sprout/40" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sprout">
            Chairman&apos;s Desk
          </p>
          <blockquote className="font-serif text-2xl sm:text-3xl leading-snug italic">
            &ldquo;{catalog.about.chairman.message}&rdquo;
          </blockquote>
          <div className="pt-4 border-t border-botanical flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-serif text-xl font-semibold">{catalog.about.chairman.name}</p>
              <p className="text-xs text-sage-mist mt-1">{catalog.about.chairman.credentials}</p>
            </div>
            <Link
              to="/core-team"
              className="bg-sprout text-pine font-semibold text-xs px-5 py-3 min-h-[44px] inline-flex items-center gap-2 hover:bg-paper transition-colors"
            >
              <span>View Core Team</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Accreditations & Press Coverage */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
              Accreditation &amp; Recognition
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Official Hospital Certificates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catalog.certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-paper border border-sage-border p-5 flex flex-col justify-between space-y-4 editorial-frame"
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: cert.image,
                        title: cert.title,
                        subtitle: cert.subtitle
                      })
                    }
                    className="w-full aspect-[4/3] bg-sage-wash border border-sage-border p-3 block hover:border-botanical transition-colors"
                  >
                    <img src={cert.image} alt={cert.title} className="w-full h-full object-contain" />
                  </button>
                  <div className="flex items-center gap-2 text-botanical font-mono text-[10px] uppercase tracking-wider">
                    <AwardIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.subtitle}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-ink">{cert.title}</h3>
                  <p className="text-xs text-slateink leading-relaxed">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-paper border border-sage-border p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                {catalog.about.middayArticle.publication}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {catalog.about.middayArticle.title}
              </h3>
              <p className="text-xs sm:text-sm text-slateink">{catalog.about.middayArticle.excerpt}</p>
            </div>
            <a
              href={catalog.about.middayArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3.5 min-h-[44px]"
            >
              <span>Read on Mid-Day</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <ImageLightbox
        open={Boolean(lightboxImage)}
        src={lightboxImage?.src || ""}
        title={lightboxImage?.title || ""}
        subtitle={lightboxImage?.subtitle}
        onClose={() => setLightboxImage(null)}
      />
    </>
  );
}
