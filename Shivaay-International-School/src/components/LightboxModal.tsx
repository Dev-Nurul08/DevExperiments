import { useEffect, useState } from 'react';
import { Maximize2, Minimize2, ShieldCheck, X } from 'lucide-react';

interface LightboxModalProps {
  open: boolean;
  onClose: () => void;
  schoolName: string;
}

export function LightboxModal({ open, onClose, schoolName }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) {
      setZoomed(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-ink/90 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-paper border border-ink frame-offset-gold overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-deep text-paper border-b border-ink">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-ochre shrink-0" />
            <h2 id="lightbox-title" className="font-display text-base sm:text-lg font-semibold truncate">
              {schoolName} — Official Crest
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-paper/40 hover:border-ochre text-paper"
            >
              {zoomed ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              {zoomed ? '100%' : '135%'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="inline-flex items-center justify-center w-8 h-8 border border-paper/40 hover:bg-saffron text-paper"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-seal p-6 sm:p-10 flex items-center justify-center overflow-auto max-h-[65vh]">
          <img
            src="/assets/school-crest-original.jpg"
            alt={`${schoolName} Shankarpur verified profile emblem`}
            className={`transition-transform duration-300 border border-ochre/60 max-w-full ${
              zoomed ? 'scale-125' : 'scale-100 max-h-[420px]'
            }`}
          />
        </div>

        <div className="px-4 sm:px-6 py-4 bg-surface border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-mono uppercase text-muted">Verified Source: </span>
            <span className="font-medium text-ink">Official School Facebook Profile Emblem (670×670)</span>
          </div>
          <span className="font-mono text-primary font-semibold">Shankarpur · Araria · 854318</span>
        </div>
      </div>
    </div>
  );
}
