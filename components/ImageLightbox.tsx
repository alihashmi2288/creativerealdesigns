"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_QUINT } from "@/components/MotionPrimitives";
import { playLightboxClose, playLightboxOpen } from "@/lib/book-sounds";

export interface LightboxItem {
  src: string;
  title: string;
  caption?: string;
  category?: string;
  /** Phone screens get a narrow window instead of the wide one. */
  portrait?: boolean;
  /** Desktop designs. Phones show them at full height and pan sideways. */
  landscape?: boolean;
  /** Set together with onChange to step through related images. */
  gallery?: LightboxItem[];
}

interface ImageLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
  onChange?: (item: LightboxItem) => void;
}

export default function ImageLightbox({ item, onClose, onChange }: ImageLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const prevItemRef = useRef<LightboxItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const gallery = onChange ? item?.gallery : undefined;
  const index = gallery ? gallery.findIndex((g) => g.src === item?.src) : -1;
  const step = useCallback(
    (delta: 1 | -1) => {
      const next = gallery?.[index + delta];
      if (next) onChange?.({ ...next, gallery });
    },
    [gallery, index, onChange]
  );

  // Fetch the neighbours early so stepping never shows a blank frame.
  useEffect(() => {
    for (const neighbour of [gallery?.[index + 1], gallery?.[index - 1]]) {
      if (neighbour) new Image().src = neighbour.src;
    }
  }, [gallery, index]);

  const handleClose = useCallback(() => {
    playLightboxClose();
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (item && !prevItemRef.current) {
      playLightboxOpen();
    }
    prevItemRef.current = item;
  }, [item]);

  // Keyboard users land on the close button, then return to the image they opened.
  const isOpen = Boolean(item);
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => opener?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        // Keep focus inside the preview.
        const buttons = [
          ...(panelRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []),
        ];
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = (at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length;
        e.preventDefault();
        buttons[next]?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, handleClose, step]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.2, ease: EASE_OUT_QUINT }}
          onClick={handleClose}
          className={`fixed inset-0 z-[1000] bg-[#17171c]/82 flex items-center justify-center ${
            item.landscape ? "p-4 sm:p-3" : "p-4 sm:p-8"
          }`}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: shouldReduceMotion ? 0.12 : 0.26, ease: EASE_OUT_QUINT }}
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              // Wide designs use the swipe to pan, so they step with the buttons.
              touchStartX.current =
                e.touches.length === 1 && !item.landscape ? e.touches[0].clientX : null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchStartX.current = null;
            }}
            className={`relative w-full ${item.portrait ? "max-w-md" : item.landscape ? "max-w-[1440px]" : "max-w-5xl"} ${item.landscape ? "max-h-[97vh]" : "max-h-[90vh]"} rounded-[16px] bg-white border border-[#d9d9dd] overflow-hidden flex flex-col`}
          >
            <div className={`flex items-start justify-between gap-4 px-5 sm:px-6 border-b border-[#d9d9dd] bg-[#eeece7]/60 ${item.landscape ? "py-4 sm:items-center sm:py-2" : "py-4"}`}>
              <div className="min-w-0">
                {item.category && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-coral-ink block mb-0.5">
                    {item.category}
                  </span>
                )}
                <h3 className="font-display text-lg sm:text-xl font-medium text-[#17171c] truncate">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className={`font-sans text-xs sm:text-sm text-[#616161] mt-0.5 ${gallery && item.landscape ? "sm:hidden" : ""}`}>
                    {item.caption}
                  </p>
                )}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close preview"
                className="size-9 rounded-full bg-white border border-[#d9d9dd] hover:border-[#17171c] text-[#17171c] flex items-center justify-center shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                <X size={16} />
              </button>
            </div>
            {item.landscape && (
              <p className="px-5 pt-3 bg-[#f8f7f5] font-sans text-xs text-[#616161] sm:hidden">
                Swipe sideways to see the whole screen.
              </p>
            )}
            <div
              key={item.landscape ? item.src : undefined}
              className={`overflow-auto bg-[#f8f7f5] flex items-center ${
                item.landscape ? "p-3 sm:justify-center" : "p-4 sm:p-6 justify-center"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                className={
                  item.portrait
                    ? "h-[min(66vh,720px)] w-auto max-w-full aspect-[1206/2622] object-cover object-top rounded-[20px] border border-[#d9d9dd] bg-white"
                    : item.landscape
                      ? "aspect-[16/10] h-[56dvh] w-auto max-w-none shrink-0 sm:h-auto sm:w-full sm:max-w-[calc((97vh-154px)*1.6)] rounded-[8px] border border-[#d9d9dd] bg-white"
                      : "w-auto h-auto max-w-full max-h-[70vh] object-contain rounded-[8px] border border-[#d9d9dd] bg-white"
                }
              />
            </div>
            {gallery && gallery.length > 1 && (
              <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-t border-[#d9d9dd] bg-white">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-disabled={index === 0}
                  aria-label="Previous screen"
                  className="size-11 rounded-full border border-[#d9d9dd] hover:border-[#17171c] text-[#17171c] flex items-center justify-center cursor-pointer transition-[transform,border-color] duration-150 ease-out active:scale-[0.97] aria-disabled:opacity-35 aria-disabled:cursor-default aria-disabled:hover:border-[#d9d9dd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span aria-live="polite" className="font-sans text-sm text-[#616161] tabular-nums">
                  {index + 1} of {gallery.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-disabled={index === gallery.length - 1}
                  aria-label="Next screen"
                  className="size-11 rounded-full border border-[#d9d9dd] hover:border-[#17171c] text-[#17171c] flex items-center justify-center cursor-pointer transition-[transform,border-color] duration-150 ease-out active:scale-[0.97] aria-disabled:opacity-35 aria-disabled:cursor-default aria-disabled:hover:border-[#d9d9dd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
