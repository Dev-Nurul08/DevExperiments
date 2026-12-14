import { useState } from "react";
import { Link } from "react-router-dom";
import type { HospitalCatalog } from "../types/hospital";
import { ArrowRightIcon, PulseShieldIcon } from "../components/Icons";
import { ImageLightbox } from "../components/MediaModals";
import { PageHeader } from "../components/PageHeader";

interface ResearchPageProps {
  catalog: HospitalCatalog;
}

export function ResearchPage({ catalog }: ResearchPageProps) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Medical Science & Ethics"
        title={catalog.research.title}
        subtitle={catalog.research.overview}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Research" }]}
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-sage-wash border border-sage-border border-l-4 border-l-botanical p-6 space-y-2">
                <div className="flex items-center gap-2 text-botanical font-mono text-xs uppercase tracking-wider font-semibold">
                  <PulseShieldIcon className="w-4 h-4" />
                  <span>Licensed Institutional Ethics Body</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {catalog.research.committee}
                </h2>
                <p className="text-sm text-slateink leading-relaxed">{catalog.research.focus}</p>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  Ongoing Research Projects
                </h2>
                <div className="space-y-4">
                  {catalog.research.projects.map((proj, idx) => (
                    <article
                      key={proj.title}
                      className="bg-sage-wash border border-sage-border p-5 space-y-2 editorial-frame"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider bg-pine text-sprout px-2.5 py-0.5">
                          Project 0{idx + 1}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                          {proj.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-ink">{proj.title}</h3>
                      <p className="text-sm text-slateink leading-relaxed">{proj.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {catalog.research.images.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: img.src,
                      title: img.caption,
                      subtitle: catalog.research.committee
                    })
                  }
                  className="w-full text-left bg-sage-wash border border-sage-border p-4 space-y-3 editorial-frame"
                >
                  <div className="bg-paper border border-sage-border overflow-hidden aspect-[4/3]">
                    <img src={img.src} alt={img.caption} className="w-full h-full object-cover" />
                  </div>
                  <p className="font-mono text-xs text-slateink">{img.caption}</p>
                </button>
              ))}

              <div className="bg-pine text-paper p-6 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
                  Research Collaboration
                </p>
                <p className="text-xs sm:text-sm text-sage-mist leading-relaxed">
                  For academic or clinical trial queries with the Rane Ethics Committee, contact our
                  research coordinator via the Patient &amp; Institutional Desk.
                </p>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 bg-sprout text-pine font-semibold text-xs px-4 py-2.5 hover:bg-paper transition-colors"
                >
                  <span>Contact Research Desk</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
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
