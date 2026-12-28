"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useMotionValue, useMotionValueEvent, useSpring } from "motion/react";
import { useHydratedReducedMotion } from "@/components/MotionPrimitives";

/** Share of the scroll spent going from the first step to the last, when they sit side by side */
const STEPS_SHARE = 0.6;

interface Shape {
  width: number;
  height: number;
  /** The line itself */
  d: string;
  /** How much of the line is drawn when it reaches each step, 0 to 1 */
  stops: number[];
  /** Step markers, on phones and tablets only */
  dots: { x: number; y: number }[];
  /** Where the line starts and ends, measured from the top of the block */
  top: number;
  bottom: number;
  stacked: boolean;
}

interface ProcessLineProps {
  /** The positioned block the line is drawn in */
  root: RefObject<HTMLElement | null>;
  /** Last step the line has reached, or -1 */
  reached: number;
  onReach: (step: number) => void;
}

/** Position inside `root` from layout alone, so hover and entrance movement can't bend the line. */
function place(el: HTMLElement, root: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top, right: left + el.offsetWidth, bottom: top + el.offsetHeight };
}

/** Reads the steps marked with data-line-* and works out the line that joins them. */
function measure(root: HTMLElement): Shape | null {
  const find = (name: string) =>
    [...root.querySelectorAll<HTMLElement>(`[data-line-${name}]`)].map((el) => place(el, root));
  const cards = find("card");
  const pills = find("pill");
  const end = find("end")[0];
  if (!cards.length) return null;

  const size = { width: root.clientWidth, height: root.clientHeight };
  const stacked = !root.querySelector<HTMLElement>("[data-line-pill]")?.offsetParent;

  if (stacked) {
    const x = cards[0].left - 20;
    const dots = cards.map((card) => ({ x, y: card.top + 33 }));
    const top = dots[0].y;
    const bottom = end ? end.top + 14 : dots[dots.length - 1].y;
    return {
      ...size,
      d: `M${x} ${top}V${bottom}`,
      stops: dots.map((dot) => (dot.y - top) / (bottom - top)),
      dots,
      top,
      bottom,
      stacked,
    };
  }

  const x = pills[0].left;
  const y = (pills[0].top + pills[0].bottom) / 2;
  const last = cards[cards.length - 1];
  let d = `M${x} ${y}H${last.right}`;
  let length = last.right - x;
  let bottom = last.bottom;

  if (end) {
    // Around the last card, back to the middle, and just behind the panel below
    const side = last.right + 34;
    const turn = (last.bottom + end.top) / 2;
    const middle = root.clientWidth / 2;
    const r = Math.min(26, (end.top - last.bottom) / 2);
    bottom = end.top;
    d =
      `M${x} ${y}H${side - r}a${r} ${r} 0 0 1 ${r} ${r}V${turn - r}a${r} ${r} 0 0 1 ${-r} ${r}` +
      `H${middle + r}a${r} ${r} 0 0 0 ${-r} ${r}V${bottom + 14}`;
    length =
      side - x + (turn - y) + (side - middle) + (bottom + 14 - turn) - 6 * r + 1.5 * Math.PI * r;
  }
  return {
    ...size,
    d,
    stops: pills.map((pill) => (pill.left - x) / length),
    dots: [],
    top: y,
    bottom,
    stacked,
  };
}

/** A line that joins the steps and draws itself as the page scrolls. */
export default function ProcessLine({ root, reached, onReach }: ProcessLineProps) {
  const [shape, setShape] = useState<Shape | null>(null);
  const line = useRef<SVGPathElement>(null);
  const tip = useRef<SVGCircleElement>(null);
  const still = useHydratedReducedMotion();
  const target = useMotionValue(0);
  const drawn = useSpring(target, { stiffness: 200, damping: 30, restDelta: 0.0005 });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const read = () => setShape(measure(el));
    read();
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, [root]);

  // How far the visitor has scrolled, as an amount of line
  useEffect(() => {
    const el = root.current;
    if (!el || !shape) return;
    const update = () => {
      const offset = el.getBoundingClientRect().top;
      const view = window.innerHeight;
      // Stacked: the tip keeps to one height on screen. Side by side: it starts and ends in view.
      const from = view * (shape.stacked ? 0.66 : 0.82);
      const to = view * (shape.stacked ? 0.66 : 0.58);
      const start = offset + shape.top - from;
      const finish = offset + shape.bottom - to;
      const scrolled = Math.min(1, Math.max(0, -start / (finish - start)));
      // Side by side, the steps take up a third of the line but get most of the scroll
      const lastStop = shape.stops[shape.stops.length - 1];
      target.set(
        shape.stacked || scrolled === 1
          ? scrolled
          : scrolled < STEPS_SHARE
          ? (scrolled / STEPS_SHARE) * lastStop
          : lastStop + ((scrolled - STEPS_SHARE) / (1 - STEPS_SHARE)) * (1 - lastStop)
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [root, shape, target]);

  const paint = (amount: number) => {
    const path = line.current;
    if (!path || !shape) return;
    const value = still ? 1 : Math.min(1, Math.max(0, amount));
    path.style.strokeDashoffset = String(1 - value);
    path.style.opacity = value > 0.001 ? "1" : "0";
    const dot = tip.current;
    if (dot) {
      const point = path.getPointAtLength(path.getTotalLength() * value);
      dot.setAttribute("transform", `translate(${point.x} ${point.y})`);
      dot.style.opacity = !still && value > 0.001 && value < 0.999 ? "1" : "0";
    }
    if (still) return;
    let step = -1;
    shape.stops.forEach((stop, i) => {
      if (value > 0.001 && value >= stop - 0.002) step = i;
    });
    if (step !== reached) onReach(step);
  };

  useMotionValueEvent(drawn, "change", paint);
  useEffect(() => paint(drawn.get()));

  if (!shape) return null;
  return (
    <svg
      aria-hidden="true"
      data-process-line=""
      width={shape.width}
      height={shape.height}
      fill="none"
      className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible"
    >
      <path d={shape.d} stroke="#195d52" strokeWidth={2} />
      <path
        ref={line}
        d={shape.d}
        pathLength={1}
        stroke="#ff7759"
        strokeWidth={2.5}
        strokeDasharray="1 1"
        style={{ strokeDashoffset: 1, opacity: 0 }}
      />
      {shape.dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r={6}
          strokeWidth={2}
          className={`transition-colors duration-200 motion-reduce:transition-none ${
            still || i <= reached
              ? "fill-[#ff7759] stroke-[#ff7759]"
              : "fill-[#003c33] stroke-[#195d52]"
          }`}
        />
      ))}
      <circle ref={tip} r={5} fill="#ff7759" style={{ opacity: 0 }} />
    </svg>
  );
}
