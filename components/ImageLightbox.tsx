"use client";

import { useCallback, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_QUINT } from "@/components/MotionPrimitives";
import { playLightboxClose, playLightboxOpen } from "@/lib/book-sounds";

export interface LightboxItem {
  src: string;
  title: string;
  caption?: string;
  category?: string;
}

interface ImageLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export default function ImageLightbox({ item, onClose }: ImageLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const prevItemRef = useRef<LightboxItem | null>(null);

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

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, handleClose]);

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
          className="fixed inset-0 z-[1000] bg-[#17171c]/82 p-4 sm:p-8 flex items-center justify-center"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: shouldReduceMotion ? 0.12 : 0.26, ease: EASE_OUT_QUINT }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] rounded-[16px] bg-white border border-[#d9d9dd] overflow-hidden flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#d9d9dd] bg-[#eeece7]/60">
              <div className="min-w-0">
                {item.category && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#ff7759] block mb-0.5">
                    {item.category}
                  </span>
                )}
                <h3 className="font-display text-lg sm:text-xl font-medium text-[#17171c] truncate">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className="font-sans text-xs sm:text-sm text-[#616161] mt-0.5">
                    {item.caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close preview"
                className="size-9 rounded-full bg-white border border-[#d9d9dd] hover:border-[#17171c] text-[#17171c] flex items-center justify-center shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-auto bg-[#f8f7f5] flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                className="w-auto h-auto max-w-full max-h-[70vh] object-contain rounded-[8px] border border-[#d9d9dd] bg-white"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
