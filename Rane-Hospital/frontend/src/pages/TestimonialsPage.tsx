import { useState } from "react";
import { Link } from "react-router-dom";
import type { HospitalCatalog, VideoItem } from "../types/hospital";
import { PlayIcon, QuoteIcon } from "../components/Icons";
import { VideoPlayerModal } from "../components/MediaModals";
import { PageHeader } from "../components/PageHeader";

interface TestimonialsPageProps {
  catalog: HospitalCatalog;
}

export function TestimonialsPage({ catalog }: TestimonialsPageProps) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const patientStoryVideos = catalog.videos.filter((v) => v.category === "Patient Stories");

  return (
    <>
      <PageHeader
        eyebrow="Patient Experiences"
        title="Patient Testimonials & Recovery Stories"
        subtitle="Verified written reviews and video testimonials from patients and families treated across Chembur and Maharashtra."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Testimonials" }]}
      />

      {/* Written Patient Reviews + QR Feedback Card */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {catalog.testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="bg-sage-wash border border-sage-border p-6 flex flex-col justify-between space-y-4 editorial-frame"
              >
                <div className="space-y-3">
                  <QuoteIcon className="w-6 h-6 text-botanical/40" />
                  <p className="text-sm sm:text-base text-ink leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <footer className="pt-3 border-t border-sage-border">
                  <cite className="not-italic font-serif text-lg font-semibold text-ink block">
                    {t.name}
                  </cite>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical">
                    {t.location} &middot; {t.department}
                  </span>
                </footer>
              </blockquote>
            ))}

            <div className="bg-pine text-paper border border-pine p-6 flex flex-col items-center justify-between text-center space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
                Share Your Feedback
              </p>
              <div className="bg-paper p-2.5 border border-sprout">
                <img
                  src={catalog.assets.reviewQr}
                  alt="Scan QR to share patient feedback"
                  className="w-32 h-32 object-contain"
                />
              </div>
              <p className="text-xs text-sage-mist">Scan QR code with your phone camera</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-sage-border pb-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Patient Video Stories
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink mt-1">
                Heard Directly From Recovering Patients
              </h2>
            </div>
            <Link to="/videos" className="font-mono text-xs text-cobalt font-semibold hover:underline">
              Browse All {catalog.videos.length} Hospital Videos &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {patientStoryVideos.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="text-left bg-paper border border-sage-border overflow-hidden group editorial-frame"
              >
                <div className="relative aspect-video bg-ink border-b border-sage-border overflow-hidden">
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
                <div className="p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                    {vid.isShort ? "Patient Short" : "Full Video"}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-ink mt-1 line-clamp-2">
                    {vid.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
