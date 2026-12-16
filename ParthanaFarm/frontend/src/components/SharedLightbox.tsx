import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { rubberBandOffset, useReducedMotion } from "../motion/physics";
import type { GallerySlide } from "../types/farm";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "./Icons";
import { TactileButton } from "./TactileButton";

interface SharedLightboxProps {
  slides: GallerySlide[];
  activeIndex: number | null;
  sourceRect: DOMRect | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

/**
 * Principles #4 (Shared Element Transition), #5 (Origin Awareness), #9 (Rubber Banding),
 * #17 (Interruptible Motion), #19 (Fling):
 * Expands from the exact clicked thumbnail bounding box via FLIP transform,
 * supports horizontal swipe/fling between slides, and vertical rubber-band pull-to-dismiss.
 */
export function SharedLightbox({
  slides,
  activeIndex,
  sourceRect,
  onSelectIndex,
  onClose
}: SharedLightboxProps) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [entered, setEntered] = useState(false);
  const [flipStyle, setFlipStyle] = useState<{ transform: string; opacity: number }>({
    transform: "translate3d(0,0,0) scale(1)",
    opacity: 1
  });
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    vx: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    vx: 0
  });

  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const currentSlide = isOpen && activeIndex !== null ? slides[activeIndex] : null;

  const handleStep = useCallback(
    (delta: number) => {
      if (activeIndex === null) return;
      const next = (activeIndex + delta + slides.length) % slides.length;
      onSelectIndex(next);
    },
    [activeIndex, slides.length, onSelectIndex]
  );

  // FLIP open transition measured from the source element rect
  useLayoutEffect(() => {
    if (!isOpen) {
      setEntered(false);
      return;
    }

    const stage = stageRef.current;
    if (!stage || !sourceRect || reduced) {
      setFlipStyle({ transform: "translate3d(0,0,0) scale(1)", opacity: 1 });
      setEntered(true);
      return;
    }

    const targetRect = stage.getBoundingClientRect();
    const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
    const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
    const scaleX = Math.max(0.25, sourceRect.width / Math.max(1, targetRect.width));
    const scaleY = Math.max(0.25, sourceRect.height / Math.max(1, targetRect.height));
    const initialScale = (scaleX + scaleY) / 2;

    setEntered(false);
    setFlipStyle({
      transform: `translate3d(${dx}px, ${dy}px, 0) scale(${initialScale})`,
      opacity: 0.72
    });

    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setEntered(true);
        setFlipStyle({
          transform: "translate3d(0, 0, 0) scale(1)",
          opacity: 1
        });
      });
    });

    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, sourceRect, reduced]);

  // Keyboard navigation + Escape close
  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleStep(1);
      if (e.key === "ArrowLeft") handleStep(-1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, handleStep]);

  if (!isOpen || !currentSlide || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${currentSlide.title} preview`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      style={{
        backgroundColor: entered ? "rgba(16, 35, 46, 0.94)" : "rgba(16, 35, 46, 0.0)",
        transition: reduced ? "none" : "background-color 260ms ease"
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={stageRef}
        className="relative w-full max-w-4xl bg-card-ivory border border-hairline editorial-frame overflow-hidden select-none"
        style={{
          transform:
            dragOffset.x !== 0 || dragOffset.y !== 0
              ? `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) scale(${Math.max(0.88, 1 - Math.abs(dragOffset.y) / 900)})`
              : flipStyle.transform,
          opacity: flipStyle.opacity,
          transition: dragRef.current.active || reduced
            ? "none"
            : "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease"
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startY: e.clientY,
            lastX: e.clientX,
            lastTime: performance.now(),
            vx: 0
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const now = performance.now();
          const dt = Math.max(8, now - dragRef.current.lastTime);
          dragRef.current.vx = (e.clientX - dragRef.current.lastX) / dt;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastTime = now;

          const rawDx = e.clientX - dragRef.current.startX;
          const rawDy = e.clientY - dragRef.current.startY;
          setDragOffset({
            x: rubberBandOffset(rawDx, 320, 0.55),
            y: rubberBandOffset(rawDy, 260, 0.45)
          });
        }}
        onPointerUp={() => {
          if (!dragRef.current.active) return;
          const { vx } = dragRef.current;
          dragRef.current.active = false;

          if (Math.abs(dragOffset.y) > 85) {
            setDragOffset({ x: 0, y: 0 });
            onClose();
            return;
          }
          if (dragOffset.x < -55 || vx < -0.45) {
            handleStep(1);
          } else if (dragOffset.x > 55 || vx > 0.45) {
            handleStep(-1);
          }
          setDragOffset({ x: 0, y: 0 });
        }}
      >
        {/* Top editorial bar */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-midnight text-paper border-b border-hairline">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs px-2 py-0.5 bg-canopy text-white shrink-0">
              {currentSlide.code} / 0{slides.length}
            </span>
            <p className="font-serif text-lg sm:text-xl font-semibold truncate">{currentSlide.title}</p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-ochre-soft/40 text-paper hover:bg-crimson transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Real verified photo frame */}
        <div className="relative bg-parchment aspect-[16/10] w-full overflow-hidden border-b border-hairline">
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            draggable={false}
            className="w-full h-full object-contain bg-midnight/95"
          />
          <span className="absolute top-3 left-3 font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 bg-midnight text-paper border border-ochre-soft/50">
            {currentSlide.category}
          </span>
        </div>

        {/* Caption & Fitts-friendly Prev / Next navigation */}
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card-ivory">
          <div className="space-y-1 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopy font-semibold">
              {currentSlide.highlight} · Swipe or drag down to close
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">{currentSlide.caption}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <TactileButton
              type="button"
              onClick={() => handleStep(-1)}
              rippleColorClass="bg-canopy"
              className="px-4 py-2.5 border border-hairline bg-paper text-ink text-sm font-medium hover:border-canopy"
              aria-label="Previous photo"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>Prev</span>
            </TactileButton>
            <TactileButton
              type="button"
              onClick={() => handleStep(1)}
              rippleColorClass="bg-white"
              className="px-4 py-2.5 bg-canopy text-white text-sm font-medium hover:bg-canopy-deep"
              aria-label="Next photo"
            >
              <span>Next</span>
              <ArrowRightIcon className="w-4 h-4" />
            </TactileButton>
          </div>
        </div>
      </div>
    </div>
  );
}
