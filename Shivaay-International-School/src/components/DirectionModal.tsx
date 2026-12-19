import { useEffect } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone, Printer, X } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface DirectionModalProps {
  open: boolean;
  onClose: () => void;
  school: SchoolProfile;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

export function DirectionModal({
  open,
  onClose,
  school,
  copiedKey,
  onCopy,
}: DirectionModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const gpsString = `${school.coordinates.lat}, ${school.coordinates.lon}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="direction-modal-title"
      className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-paper border border-ink frame-offset-gold overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 bg-deep text-paper border-b border-ink">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-ochre" />
            <h2 id="direction-modal-title" className="font-display text-lg font-semibold">
              Campus Direction Card
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close direction card"
            className="w-8 h-8 inline-flex items-center justify-center border border-paper/40 hover:bg-saffron text-paper"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="font-mono text-xs uppercase text-saffron font-semibold">
              Verified Destination
            </div>
            <div className="font-display text-xl font-semibold text-ink">{school.name}</div>
            <p className="text-sm text-muted leading-relaxed">{school.address.formatted}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-surface border border-border space-y-1">
              <div className="font-mono uppercase text-muted">Primary Landmark</div>
              <div className="font-semibold text-ink text-sm">{school.address.landmark}</div>
              <div className="text-muted">PO: {school.address.postOffice} · PS: {school.address.policeStation}</div>
            </div>

            <div className="p-3.5 bg-surface border border-border space-y-1">
              <div className="font-mono uppercase text-muted">GPS Coordinates</div>
              <div className="font-mono font-semibold text-ink text-sm">{gpsString}</div>
              <div className="text-primary font-mono">{school.coordinates.confidenceLabel}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onCopy('modal-address', school.address.formatted)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-card border border-ink text-xs font-mono font-semibold hover:bg-surface"
            >
              {copiedKey === 'modal-address' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span>Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Address</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onCopy('modal-gps', gpsString)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-card border border-ink text-xs font-mono font-semibold hover:bg-surface"
            >
              {copiedKey === 'modal-gps' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span>GPS Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy GPS</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-card border border-ink text-xs font-mono font-semibold hover:bg-surface"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Card</span>
            </button>
          </div>

          <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
            <a
              href={school.coordinates.mapLink}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-primary text-white text-sm font-semibold border border-ink hover:bg-deep"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={school.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-surface text-ink text-sm font-mono font-semibold border border-ink hover:bg-card"
            >
              <Phone className="w-4 h-4 text-saffron" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
