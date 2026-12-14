import { useMemo, useState } from "react";
import type { HospitalCatalog, VideoItem } from "../types/hospital";
import { ArrowUpRightIcon, PlayIcon, SearchIcon } from "../components/Icons";
import { VideoPlayerModal } from "../components/MediaModals";
import { PageHeader } from "../components/PageHeader";

interface VideosPageProps {
  catalog: HospitalCatalog;
}

export function VideosPage({ catalog }: VideosPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(catalog.videos.map((v) => v.category)));
    return ["All", ...uniq];
  }, [catalog.videos]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalog.videos.filter((v) => {
      if (selectedCategory !== "All" && v.category !== selectedCategory) return false;
      if (q && !v.title.toLowerCase().includes(q) && !v.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [catalog.videos, selectedCategory, search]);

  return (
    <>
      <PageHeader
        eyebrow="Patient Education & Clinical Stories"
        title="Rane Hospital Videos & YouTube Channel"
        subtitle="Watch hospital walkthroughs, cardiac rehabilitation sessions, Guru Vidya clinical lectures, and real patient recovery stories from @kardiac2474."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Videos" }]}
        rightSlot={
          <a
            href={catalog.contacts.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-crimson hover:bg-ink text-paper text-xs font-semibold px-5 py-3 min-h-[44px] transition-colors"
          >
            <span>Visit @kardiac2474</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        }
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          <div className="bg-sage-wash border border-sage-border p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <SearchIcon className="w-4 h-4 text-slateink absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search videos (e.g., Cathlab, Guru Vidya, Rehab, Hypertension)..."
                  aria-label="Search videos"
                  className="w-full bg-paper border border-sage-border pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt min-h-[44px]"
                />
              </div>
              <p className="font-mono text-xs text-slateink">
                Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
                {catalog.videos.length} videos
              </p>
            </div>

            <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-2 text-xs font-medium border transition-colors squash-press ${
                    selectedCategory === cat
                      ? "bg-botanical text-paper border-botanical"
                      : "bg-paper text-ink border-sage-border hover:border-botanical"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="text-left bg-sage-wash border border-sage-border overflow-hidden group editorial-frame flex flex-col justify-between"
              >
                <div className="relative aspect-video bg-ink border-b border-sage-border overflow-hidden">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-ink/25 flex items-center justify-center">
                    <span className="w-12 h-12 bg-crimson text-paper flex items-center justify-center border border-paper">
                      <PlayIcon className="w-5 h-5 ml-0.5" />
                    </span>
                  </span>
                  {vid.isShort && (
                    <span className="absolute top-2.5 left-2.5 font-mono text-[10px] uppercase tracking-wider bg-pine text-sprout px-2 py-0.5 border border-botanical">
                      Short
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                    {vid.category}
                  </span>
                  <h2 className="font-serif text-base font-semibold text-ink leading-snug line-clamp-2">
                    {vid.title}
                  </h2>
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
