import { useState } from "react";
import type { HospitalCatalog, VideoItem } from "../types/hospital";
import { PlayIcon } from "../components/Icons";
import { ImageLightbox, VideoPlayerModal } from "../components/MediaModals";
import { PageHeader } from "../components/PageHeader";

interface CsrPageProps {
  catalog: HospitalCatalog;
}

export function CsrPage({ catalog }: CsrPageProps) {
  const [selectedGalleryId, setSelectedGalleryId] = useState<string>(
    catalog.csrGalleries[0]?.id || "police-camp"
  );
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const activeGroup =
    catalog.csrGalleries.find((g) => g.id === selectedGalleryId) || catalog.csrGalleries[0];

  const getVideo = (id: string) => catalog.videos.find((v) => v.id === id);

  return (
    <>
      <PageHeader
        eyebrow="Community Outreach & Service"
        title={catalog.csrInfo.title}
        subtitle={catalog.csrInfo.overview}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "CSR Activities" }]}
      />

      {/* Core Initiatives: Guru Vidya & Golden Wings Association */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          {catalog.csrInfo.initiatives.map((init) => {
            const linkedVideos = init.videoIds
              .map(getVideo)
              .filter((v): v is VideoItem => Boolean(v));
            return (
              <div
                key={init.id}
                className="bg-sage-wash border border-sage-border border-t-4 border-t-botanical p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-2 border-b border-sage-border pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                    {init.subtitle}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                    {init.title}
                  </h2>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-slateink leading-relaxed max-w-4xl">
                  {init.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {linkedVideos.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
                    {linkedVideos.map((vid) => (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideo(vid)}
                        className="text-left bg-paper border border-sage-border overflow-hidden group editorial-frame"
                      >
                        <div className="relative aspect-video bg-ink overflow-hidden">
                          <img
                            src={vid.thumbnail}
                            alt={vid.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute inset-0 bg-ink/25 flex items-center justify-center">
                            <span className="w-11 h-11 bg-crimson text-paper flex items-center justify-center border border-paper">
                              <PlayIcon className="w-5 h-5 ml-0.5" />
                            </span>
                          </span>
                        </div>
                        <div className="p-3.5">
                          <h3 className="font-serif text-sm font-semibold text-ink line-clamp-2">
                            {vid.title}
                          </h3>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Filterable Community Camp Photo Galleries (18 Real Photos) */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sage-border pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Field Outreach Archives
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink mt-1">
                Community Health Camps &amp; Drives
              </h2>
            </div>

            <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {catalog.csrGalleries.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setSelectedGalleryId(grp.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 text-xs font-semibold border transition-colors squash-press ${
                    grp.id === activeGroup.id
                      ? "bg-botanical text-paper border-botanical"
                      : "bg-paper text-ink border-sage-border hover:border-botanical"
                  }`}
                >
                  {grp.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeGroup.photos.map((photoSrc, idx) => (
              <button
                key={photoSrc}
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: photoSrc,
                    title: `${activeGroup.title} — Plate ${idx + 1}`,
                    subtitle: activeGroup.title
                  })
                }
                className="text-left bg-paper border border-sage-border overflow-hidden editorial-frame group"
              >
                <div className="aspect-[4/3] bg-sage-wash overflow-hidden border-b border-sage-border">
                  <img
                    src={photoSrc}
                    alt={`${activeGroup.title} community photo ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                    {activeGroup.title}
                  </span>
                  <p className="text-xs text-ink mt-1">
                    Community outreach activity &mdash; Plate {String(idx + 1).padStart(2, "0")}
                  </p>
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
      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
