import { useEffect } from "react";
import type { VideoItem } from "../types/hospital";
import { ArrowUpRightIcon, CloseIcon } from "./Icons";

interface ImageLightboxProps {
  src: string;
  title: string;
  subtitle?: string;
  open: boolean;
  onClose: () => void;
}

export function ImageLightbox({ src, title, subtitle, open, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="bg-paper border-2 border-pine max-w-4xl w-full p-4 sm:p-6 space-y-4 editorial-frame"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sage-border pb-3">
          <div>
            {subtitle && (
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical">
                {subtitle}
              </p>
            )}
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="w-11 h-11 inline-flex items-center justify-center border border-sage-border hover:border-botanical bg-sage-wash text-ink squash-press shrink-0"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-sage-wash border border-sage-border flex items-center justify-center max-h-[72vh] overflow-hidden">
          <img
            src={src}
            alt={title}
            className="w-full max-h-[70vh] object-contain block"
          />
        </div>
      </div>
    </div>
  );
}

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  useEffect(() => {
    if (!video) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className="bg-paper border-2 border-pine max-w-3xl w-full p-4 sm:p-6 space-y-4 editorial-frame"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sage-border pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical">
              {video.category} {video.isShort ? "· YouTube Short" : "· Rane Hospital Video"}
            </p>
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">{video.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-11 h-11 inline-flex items-center justify-center border border-sage-border hover:border-botanical bg-sage-wash text-ink squash-press shrink-0"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-ink border border-sage-border aspect-video w-full overflow-hidden">
          <iframe
            title={video.title}
            src={video.embedUrl}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-slateink">Rane Hospital · @kardiac2474</span>
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-cobalt hover:underline"
          >
            <span>Open on YouTube</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
