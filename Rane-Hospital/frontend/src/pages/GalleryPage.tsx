import { useState } from "react";
import type { HospitalCatalog } from "../types/hospital";
import { ExpandIcon } from "../components/Icons";
import { ImageLightbox } from "../components/MediaModals";
import { PageHeader } from "../components/PageHeader";

interface GalleryPageProps {
  catalog: HospitalCatalog;
}

export function GalleryPage({ catalog }: GalleryPageProps) {
  const [filter, setFilter] = useState<string>("All");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const items = [
    ...catalog.gallery.map((g) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      src: g.src
    })),
    ...catalog.certificates.map((c) => ({
      id: c.id,
      title: c.title,
      category: "Accreditation & Quality",
      src: c.image
    }))
  ];

  const categories = ["All", "Clinical Infrastructure", "Accreditation & Quality"];
  const visible = filter === "All" ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <PageHeader
        eyebrow="Campus & Infrastructure"
        title="Photo Gallery & Clinical Recognition"
        subtitle="Explore diagnostic suites, inpatient facilities, and official accreditation awards at Rane Hospital Pvt. Ltd., Chembur."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Photo Gallery" }]}
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-sage-wash border border-sage-border p-3.5 sm:p-4">
            <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 text-xs font-semibold border transition-colors squash-press ${
                    filter === cat
                      ? "bg-botanical text-paper border-botanical"
                      : "bg-paper text-ink border-sage-border hover:border-botanical"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs text-slateink">{visible.length} plates shown</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((plate) => (
              <button
                key={plate.id}
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: plate.src,
                    title: plate.title,
                    subtitle: plate.category
                  })
                }
                className="text-left bg-sage-wash border border-sage-border overflow-hidden group editorial-frame"
              >
                <div className="relative aspect-[4/3] bg-paper border-b border-sage-border overflow-hidden">
                  <img
                    src={plate.src}
                    alt={plate.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 right-2.5 bg-pine/90 text-paper p-2 border border-botanical opacity-90 group-hover:opacity-100">
                    <ExpandIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                    {plate.category}
                  </span>
                  <h2 className="font-serif text-base font-semibold text-ink mt-1">{plate.title}</h2>
                </div>
              </button>
            ))}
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
