"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import ProposalDialog from "@/components/ProposalDialog";
import { SocialIconButtonRow } from "@/components/SocialIcons";
import { playVaultClose, playVaultOpen } from "@/lib/book-sounds";

// ---------------------------------------------------------------------------
// Cubic-bezier solver matching the cupboard's physical timing curves
// ---------------------------------------------------------------------------
function makeCubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;

  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const dx = sampleDX(t);
      if (Math.abs(dx) < 1e-6) break;
      t -= (sampleX(t) - x) / dx;
    }
    return Math.min(1, Math.max(0, sampleY(t)));
  };
}

const EASE_OPEN = makeCubicBezier(0.22, 0.8, 0.25, 1);
const EASE_PRESS = makeCubicBezier(0.45, 0, 0.55, 1);
const EASE_CLOSE_IN = makeCubicBezier(0.55, 0.05, 0.85, 0.4);
const EASE_SPRING = makeCubicBezier(0.2, 0.7, 0.3, 1);
const EASE_FADE = makeCubicBezier(0.2, 0.7, 0.2, 1);

function HandleLogoMark() {
  return (
    <svg
      viewBox="0 0 256 256"
      width="14"
      height="14"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="cr-cupboard-handle-stem"
        fill="#93939f"
        fillRule="evenodd"
        d="M 60 36 H 154 C 182.72 36 206 59.28 206 88 C 206 112.5 188.9 133.05 165.81 140 H 80 V 184 H 124 V 220 H 60 A 16 16 0 0 1 44 204 V 52 A 16 16 0 0 1 60 36 Z M 80 72 V 104 H 154 C 162.84 104 170 96.84 170 88 C 170 79.16 162.84 72 154 72 Z"
      />
      <path
        className="cr-cupboard-handle-kick"
        fill="#ff7759"
        d="M 165.81 140 L 212 220 H 165.81 L 119.62 140 Z"
      />
    </svg>
  );
}

export default function Footer() {
  const stageRef = useRef<HTMLElement | null>(null);
  const doorsRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const dimRef = useRef<HTMLDivElement | null>(null);

  const angleRef = useRef(0);
  const litRef = useRef(0);
  const openDegRef = useRef(36);
  const tokenRef = useRef(0);
  const rafIdsRef = useRef<number[]>([]);
  const timeoutIdsRef = useRef<number[]>([]);

  const [isOpen, setIsOpen] = useState(false);
  const [isLit, setIsLit] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isOpenRef = useRef(false);
  const suppressNextClickRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    side: "left" | "right";
    startX: number;
    startAngle: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    side: "left",
    startX: 0,
    startAngle: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: false,
  });

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const applyDoorVisuals = useCallback((angle: number, lit: number) => {
    angleRef.current = angle;
    litRef.current = lit;

    if (leftDoorRef.current) {
      leftDoorRef.current.style.transform = `rotateY(${angle.toFixed(3)}deg)`;
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.style.transform = `rotateY(${(-angle).toFixed(3)}deg)`;
    }

    const shadeOpacity = (Math.max(0, -angle) / 50) * 0.28;
    if (leftShadeRef.current) {
      leftShadeRef.current.style.opacity = shadeOpacity.toFixed(3);
    }
    if (rightShadeRef.current) {
      rightShadeRef.current.style.opacity = shadeOpacity.toFixed(3);
    }
    if (dimRef.current) {
      dimRef.current.style.opacity = (0.78 * (1 - lit)).toFixed(3);
    }
  }, []);

  const recomputeGeometry = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vw = rect.width || 1440;
    const vh = rect.height || 740;

    // 16° FOV perspective match
    const D = vh / 2 / Math.tan((8 * Math.PI) / 180);
    if (doorsRef.current) {
      doorsRef.current.style.perspective = `${Math.round(D)}px`;
    }

    // Wide architectural reveal so the Deep Green Studio Vault reads cleanly on both desktop and mobile
    const isMobile = vw < 640;
    const targetHalfGap = isMobile
      ? Math.max(118, vw * 0.34)
      : Math.min(280, Math.max(150, vw * 0.195));
    const maxAngle = isMobile ? 78 : 68;
    const W = vw / 2;
    let chosen = maxAngle;
    for (let a = 18; a <= maxAngle; a += 0.5) {
      const rad = (a * Math.PI) / 180;
      const gap = ((W - W * Math.cos(rad)) * D) / (D - W * Math.sin(rad));
      if (gap >= targetHalfGap) {
        chosen = a;
        break;
      }
    }
    openDegRef.current = chosen;
  }, []);

  const clearScheduled = useCallback(() => {
    rafIdsRef.current.forEach((id) => cancelAnimationFrame(id));
    rafIdsRef.current = [];
    timeoutIdsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutIdsRef.current = [];
  }, []);

  useEffect(() => {
    recomputeGeometry();
    applyDoorVisuals(0, 0);
    window.addEventListener("resize", recomputeGeometry);
    return () => {
      window.removeEventListener("resize", recomputeGeometry);
      clearScheduled();
    };
  }, [applyDoorVisuals, clearScheduled, recomputeGeometry]);

  const tweenValue = useCallback(
    (
      token: number,
      durationMs: number,
      easeFn: (t: number) => number,
      onUpdate: (eased: number) => void,
      onDone?: () => void
    ) => {
      const start = performance.now();
      const step = (now: number) => {
        if (tokenRef.current !== token) return;
        const raw = Math.min(1, (now - start) / durationMs);
        onUpdate(easeFn(raw));
        if (raw < 1) {
          const id = requestAnimationFrame(step);
          rafIdsRef.current.push(id);
        } else if (onDone) {
          onDone();
        }
      };
      const id = requestAnimationFrame(step);
      rafIdsRef.current.push(id);
    },
    []
  );

  const openCupboard = useCallback(
    (fromDrag = false, silent = false) => {
      clearScheduled();
      const token = ++tokenRef.current;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      isOpenRef.current = true;
      setIsOpen(true);
      if (!silent) {
        playVaultOpen();
      }

      if (reduced) {
        setIsLit(true);
        applyDoorVisuals(-openDegRef.current, 1);
        return;
      }

      const startAngle = angleRef.current;
      const startLit = litRef.current;
      const targetAngle = -openDegRef.current;

      if (fromDrag) {
        // Already pulled partway open — swing smoothly from current dragged angle
        const remaining = Math.min(
          1,
          Math.abs(targetAngle - startAngle) / Math.max(1, openDegRef.current)
        );
        const swingMs = Math.max(200, Math.round(420 * remaining));
        setIsLit(true);
        tweenValue(token, swingMs, EASE_OPEN, (e) => {
          applyDoorVisuals(
            startAngle + (targetAngle - startAngle) * e,
            startLit + (1 - startLit) * e
          );
        });
        return;
      }

      // Phase 1: 240ms anticipation press-in (+2deg)
      tweenValue(
        token,
        240,
        EASE_PRESS,
        (e) => {
          applyDoorVisuals(startAngle + (2 - startAngle) * e, startLit);
        },
        () => {
          // Phase 2: 470ms outward swing (+2deg -> -OPEN_DEG)
          tweenValue(token, 470, EASE_OPEN, (e) => {
            applyDoorVisuals(2 + (targetAngle - 2) * e, litRef.current);
          });

          const litTimer = window.setTimeout(() => {
            if (tokenRef.current !== token) return;
            setIsLit(true);
          }, 90);
          timeoutIdsRef.current.push(litTimer);

          tweenValue(token, 340, EASE_FADE, (e) => {
            applyDoorVisuals(angleRef.current, startLit + (1 - startLit) * e);
          });
        }
      );
    },
    [applyDoorVisuals, clearScheduled, tweenValue]
  );

  const closeCupboard = useCallback(
    (fromDrag = false, silent = false) => {
      clearScheduled();
      const token = ++tokenRef.current;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      isOpenRef.current = false;
      setIsOpen(false);
      if (!silent) {
        playVaultClose();
      }

      if (reduced) {
        setIsLit(false);
        applyDoorVisuals(0, 0);
        return;
      }

      const startAngle = angleRef.current;
      const startLit = litRef.current;

      if (fromDrag && Math.abs(startAngle) < openDegRef.current * 0.25) {
        // Gentle spring-back when released after a small tug
        setIsLit(false);
        tweenValue(token, 220, EASE_SPRING, (e) => {
          applyDoorVisuals(startAngle * (1 - e), startLit * (1 - e));
        });
        return;
      }

      // Slam shut with slight overshoot (+1.6deg), then spring back to 0
      tweenValue(token, 340, EASE_FADE, (e) => {
        applyDoorVisuals(angleRef.current, startLit * (1 - e));
      });

      tweenValue(
        token,
        340,
        EASE_CLOSE_IN,
        (e) => {
          applyDoorVisuals(startAngle + (1.6 - startAngle) * e, litRef.current);
        },
        () => {
          setIsLit(false);
          tweenValue(token, 180, EASE_SPRING, (e) => {
            applyDoorVisuals(1.6 * (1 - e), 0);
          });
        }
      );
    },
    [applyDoorVisuals, clearScheduled, tweenValue]
  );

  const toggleCupboard = useCallback(() => {
    if (!isOpenRef.current) {
      openCupboard(false, false);
    } else {
      closeCupboard(false, false);
    }
  }, [closeCupboard, openCupboard]);

  const handlePointerDown = useCallback(
    (side: "left" | "right", e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      clearScheduled();
      tokenRef.current += 1;

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Safe fallback if pointer capture is unavailable
      }

      dragRef.current = {
        active: true,
        pointerId: e.pointerId,
        side,
        startX: e.clientX,
        startAngle: angleRef.current,
        lastX: e.clientX,
        lastTime: performance.now(),
        velocityX: 0,
        moved: false,
      };
      setIsDragging(true);
    },
    [clearScheduled]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== e.pointerId) return;

      const now = performance.now();
      const dt = Math.max(8, now - drag.lastTime);
      drag.velocityX = (e.clientX - drag.lastX) / dt;
      drag.lastX = e.clientX;
      drag.lastTime = now;

      const dx = e.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
      }
      if (!drag.moved) return;

      // Pulling the left handle left OR the right handle right opens both doors
      const outwardPx = drag.side === "left" ? -dx : dx;
      const stageWidth = stageRef.current?.clientWidth || 1200;
      const dragSpan = Math.min(165, Math.max(95, stageWidth * 0.135));
      const openDeg = openDegRef.current;

      const rawAngle = drag.startAngle - (outwardPx / dragSpan) * openDeg;
      const clampedAngle = Math.max(-openDeg * 1.06, Math.min(2.5, rawAngle));
      const progress = Math.max(0, Math.min(1, -clampedAngle / openDeg));

      applyDoorVisuals(clampedAngle, progress);
      setIsLit(progress > 0.28);
    },
    [applyDoorVisuals]
  );

  const finishHandleDrag = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== e.pointerId) return;

      drag.active = false;
      setIsDragging(false);

      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }

      // Suppress the browser's trailing click so pointerup owns pointer interaction
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 320);

      if (!drag.moved) {
        toggleCupboard();
        return;
      }

      const openDeg = openDegRef.current;
      const progress = Math.max(0, Math.min(1, -angleRef.current / openDeg));
      const outwardVel =
        drag.side === "left" ? -drag.velocityX : drag.velocityX;

      if (!isOpenRef.current) {
        if (progress >= 0.15 || outwardVel > 0.22) {
          openCupboard(true, false);
        } else {
          closeCupboard(true, true);
        }
      } else {
        if (progress <= 0.84 || outwardVel < -0.22) {
          closeCupboard(true, false);
        } else {
          openCupboard(true, true);
        }
      }
    },
    [closeCupboard, openCupboard, toggleCupboard]
  );

  const handleKeyboardClick = useCallback(() => {
    if (suppressNextClickRef.current) return;
    toggleCupboard();
  }, [toggleCupboard]);

  const year = new Date().getFullYear();

  return (
    <footer
      ref={stageRef}
      role="contentinfo"
      data-open={isOpen ? "true" : "false"}
      data-lit={isLit ? "true" : "false"}
      data-dragging={isDragging ? "true" : "false"}
      className="cr-cupboard"
      aria-label="Creative Realm Designs Footer"
    >
      {/* =================================================================== */}
      {/* LAYER 1: Deep Forest Green (#003c33) Interactive Studio Vault       */}
      {/* =================================================================== */}
      <div className="cr-cupboard-interior" aria-hidden={!isOpen}>
        <div className="cr-cupboard-gapshade" />

        <div className="cr-vault-content">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ffad9b] mb-3">
            Direct Studio Access
          </span>
          <span className="w-8 h-[2px] bg-[#ff7759] rounded-full mb-5" />

          <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.08] text-white mb-3.5">
            Ready to build something fast?
          </h2>

          <p className="font-sans text-sm text-[#d4e6e1] leading-relaxed mb-7 max-w-[300px]">
            Work directly with senior designers and engineers. Clear, written
            quote within 24 hours.
          </p>

          <ProposalDialog>
            <button type="button" className="cr-vault-cta">
              <span>Book a free 15-min call</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </ProposalDialog>

          <div className="cr-vault-metrics">
            <div>
              <div className="font-display text-xl sm:text-2xl text-white tabular-nums leading-none">
                0.8s
              </div>
              <div className="font-sans text-[11px] text-[#bdd5ce] mt-1.5">
                Mobile load
              </div>
            </div>
            <div className="border-l border-[#195d52]">
              <div className="font-display text-xl sm:text-2xl text-white tabular-nums leading-none">
                100%
              </div>
              <div className="font-sans text-[11px] text-[#bdd5ce] mt-1.5">
                Ownership
              </div>
            </div>
            <div className="border-l border-[#195d52]">
              <div className="font-display text-xl sm:text-2xl text-white tabular-nums leading-none">
                24h
              </div>
              <div className="font-sans text-[11px] text-[#bdd5ce] mt-1.5">
                Quote reply
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleCupboard}
            className="mt-7 font-mono text-[11px] uppercase tracking-[0.08em] text-[#bdd5ce] hover:text-[#ff7759] underline underline-offset-4 decoration-[#195d52] hover:decoration-[#ff7759] transition-colors cursor-pointer"
          >
            Close studio vault
          </button>
        </div>

        <div ref={dimRef} className="cr-cupboard-dim" />
      </div>

      {/* =================================================================== */}
      {/* LAYER 2: Two 3D Mineral-Stone Paper Doors                           */}
      {/* =================================================================== */}
      <div id="cr-cupboard-doors" ref={doorsRef} className="cr-cupboard-doors">
        {/* ---------------- LEFT DOOR ---------------- */}
        <div
          ref={leftDoorRef}
          className="cr-cupboard-door cr-cupboard-door-left"
        >
          <div className="cr-cupboard-face">
            <div className="cr-cupboard-grain" aria-hidden="true" />
            <div
              ref={leftShadeRef}
              className="cr-cupboard-shade"
              aria-hidden="true"
            />
            <div className="cr-cupboard-seam" aria-hidden="true" />

            <div className="cr-cupboard-content-left">
              <p
                suppressHydrationWarning
                className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.04em] text-[#b84229] mb-2.5"
              >
                © {year} Creative Realm Designs
              </p>

              <p className="font-sans text-sm sm:text-[15px] leading-[1.45] text-[#44444d] mb-5">
                Built to rank.
                <br />
                Designed to win&nbsp;clients.
              </p>

              <a
                href="mailto:hello@creativerealmdesigns.com"
                className="inline-block text-xs sm:text-sm font-medium text-[#17171c] hover:text-[#b84229] underline underline-offset-4 decoration-[#cfccc4] hover:decoration-[#b84229] transition-colors duration-150 mb-7 max-sm:-mr-8"
              >
                hello@<wbr />creativerealmdesigns.com
              </a>

              <div className="max-w-[290px] mb-6">
                <div className="text-xs font-medium text-[#17171c] mb-1">
                  Strategy briefing
                </div>
                <p className="text-xs text-[#616161] leading-relaxed mb-2.5">
                  Monthly notes on website speed, conversions, and search.
                </p>
                <NewsletterForm variant="light" />
              </div>

              <SocialIconButtonRow
                className="flex flex-wrap items-center gap-2.5"
                buttonClassName="cr-cupboard-social-btn"
              />
            </div>

            {/* Rock-solid CSS Blind-Debossed "[R] Creative" Wordmark */}
            <div className="cr-deboss-word-left" aria-hidden="true">
              <svg
                viewBox="0 0 256 256"
                className="cr-deboss-mark"
                fill="none"
              >
                <path
                  fill="#e4e1d9"
                  fillRule="evenodd"
                  d="M 60 36 H 154 C 182.72 36 206 59.28 206 88 C 206 112.5 188.9 133.05 165.81 140 H 80 V 184 H 124 V 220 H 60 A 16 16 0 0 1 44 204 V 52 A 16 16 0 0 1 60 36 Z M 80 72 V 104 H 154 C 162.84 104 170 96.84 170 88 C 170 79.16 162.84 72 154 72 Z"
                />
                <path
                  fill="#e4e1d9"
                  d="M 165.81 140 L 212 220 H 165.81 L 119.62 140 Z"
                />
              </svg>
              <span>Creative</span>
            </div>
          </div>

          <div className="cr-cupboard-edge" aria-hidden="true" />

          <button
            type="button"
            onPointerDown={(e) => handlePointerDown("left", e)}
            onPointerMove={handlePointerMove}
            onPointerUp={finishHandleDrag}
            onPointerCancel={finishHandleDrag}
            onClick={handleKeyboardClick}
            aria-controls="cr-cupboard-doors"
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? "Pull inward or tap to close the studio vault"
                : "Pull outward or tap to open the studio vault"
            }
            className="cr-cupboard-handle"
          >
            <HandleLogoMark />
          </button>
        </div>

        {/* ---------------- RIGHT DOOR ---------------- */}
        <div
          ref={rightDoorRef}
          className="cr-cupboard-door cr-cupboard-door-right"
        >
          <div className="cr-cupboard-face">
            <div className="cr-cupboard-grain" aria-hidden="true" />
            <div
              ref={rightShadeRef}
              className="cr-cupboard-shade"
              aria-hidden="true"
            />
            <div className="cr-cupboard-seam" aria-hidden="true" />

            <div className="cr-cupboard-content-right">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-6 lg:gap-10 max-w-[540px]">
                <div>
                  <h3 className="font-sans text-sm font-medium text-[#17171c] leading-none mb-3.5">
                    Navigation
                  </h3>
                  <ul className="sm:space-y-2 text-[13px] sm:text-sm text-[#5c5c66]">
                    <li>
                      <Link
                        href="/"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/about"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        About Agency
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Services
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/packages"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Packages
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/portfolio"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Portfolio
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contact"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-medium text-[#17171c] leading-none mb-3.5">
                    Capabilities
                  </h3>
                  <ul className="sm:space-y-2 text-[13px] sm:text-sm text-[#5c5c66]">
                    <li>
                      <Link
                        href="/services/websites"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200"
                      >
                        Websites (Design &amp; Dev)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services/mobile-apps"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200"
                      >
                        Mobile Apps (iOS &amp; Android)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services/seo"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200"
                      >
                        SEO &amp; AI Search (GEO)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services#growth-services"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200"
                      >
                        Growth Services
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services/ai"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200"
                      >
                        AI Services &amp; Products
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/white-label"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        White-Label Agencies
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-medium text-[#17171c] leading-none mb-3.5">
                    Legal
                  </h3>
                  <ul className="sm:space-y-2 text-[13px] sm:text-sm text-[#5c5c66]">
                    <li>
                      <Link
                        href="/contact"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200"
                      >
                        Book a free call
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/privacy-policy"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Privacy policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/terms-and-conditions"
                        prefetch={false}
                        className="inline-block py-2 sm:py-0 leading-[1.5] hover:text-[#17171c] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                      >
                        Terms of service
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Rock-solid CSS Blind-Debossed "Realm" Wordmark */}
            <div className="cr-deboss-word-right" aria-hidden="true">
              <span>Realm</span>
            </div>
          </div>

          <div className="cr-cupboard-edge" aria-hidden="true" />

          <button
            type="button"
            onPointerDown={(e) => handlePointerDown("right", e)}
            onPointerMove={handlePointerMove}
            onPointerUp={finishHandleDrag}
            onPointerCancel={finishHandleDrag}
            onClick={handleKeyboardClick}
            aria-controls="cr-cupboard-doors"
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? "Pull inward or tap to close the studio vault"
                : "Pull outward or tap to open the studio vault"
            }
            className="cr-cupboard-handle"
          >
            <HandleLogoMark />
          </button>
        </div>
      </div>

      {/* Centered Vault Handle Instruction Pill — fades smoothly as doors swing open */}
      <button
        type="button"
        onClick={toggleCupboard}
        aria-controls="cr-cupboard-doors"
        aria-expanded={isOpen}
        tabIndex={isOpen ? -1 : 0}
        className="cr-cupboard-hint"
      >
        <ChevronLeft
          size={14}
          strokeWidth={2.4}
          aria-hidden="true"
          className="cr-cupboard-hint-arrow-left"
        />
        <span className="hidden sm:inline">
          Pull or tap handles to open Studio Vault
        </span>
        <span className="sm:hidden">Pull or tap handles to open vault</span>
        <ChevronRight
          size={14}
          strokeWidth={2.4}
          aria-hidden="true"
          className="cr-cupboard-hint-arrow-right"
        />
      </button>
    </footer>
  );
}
