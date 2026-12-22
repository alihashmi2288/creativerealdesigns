"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { playSoftDetent } from "@/lib/book-sounds";

export type InteractiveButtonVariant = "primary" | "forest" | "light" | "outline";
export type InteractiveButtonSize = "sm" | "md" | "lg";
export type InteractiveButtonEffect = "roll" | "sweep" | "editorial";

interface SharedProps {
  children: React.ReactNode;
  variant?: InteractiveButtonVariant;
  size?: InteractiveButtonSize;
  /**
   * Three distinct brand-locked micro-interaction styles:
   * - "roll": Signature slot-roll text + gliding circular arrow badge (Hero / primary CTAs)
   * - "sweep": Architectural bottom-to-top fill sweep + diagonal arrow nudge (Service card CTAs)
   * - "editorial": Restraint-first coral dot + expanding underline link (Secondary / nav CTAs)
   */
  effect?: InteractiveButtonEffect;
  showArrow?: boolean;
  fullWidth?: boolean;
  sound?: boolean;
  className?: string;
}

export type InteractiveButtonProps = SharedProps &
  (
    | ({ href: string; prefetch?: boolean } & Omit<
        React.AnchorHTMLAttributes<HTMLAnchorElement>,
        "href" | "className" | "children"
      >)
    | ({ href?: undefined } & Omit<
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        "className" | "children"
      >)
  );

const ROLL_VARIANTS: Record<
  InteractiveButtonVariant,
  { shell: string; badge: string; badgeHover: string }
> = {
  primary: {
    shell:
      "bg-[#17171c] text-white border border-[#17171c] hover:bg-[#0b0b0e] shadow-[0_8px_20px_rgba(23,23,28,0.12)] hover:shadow-[0_12px_26px_rgba(23,23,28,0.18)]",
    badge: "bg-[#ff7759] text-[#17171c]",
    badgeHover: "group-hover/ib:bg-[#ff8a70]",
  },
  forest: {
    shell:
      "bg-[#003c33] text-white border border-[#003c33] hover:bg-[#064a40] shadow-[0_8px_20px_rgba(0,60,51,0.16)] hover:shadow-[0_12px_26px_rgba(0,60,51,0.24)]",
    badge: "bg-[#ff7759] text-[#17171c]",
    badgeHover: "group-hover/ib:bg-white group-hover/ib:text-[#003c33]",
  },
  light: {
    shell:
      "bg-white text-[#17171c] border border-white hover:bg-[#eeece7] shadow-[0_8px_20px_rgba(0,0,0,0.16)]",
    badge: "bg-[#003c33] text-white",
    badgeHover: "group-hover/ib:bg-[#ff7759] group-hover/ib:text-[#17171c]",
  },
  outline: {
    shell:
      "bg-white text-[#17171c] border border-[#d9d9dd] hover:border-[#17171c] hover:bg-[#eeece7]/65",
    badge: "bg-[#eeece7] text-[#17171c]",
    badgeHover: "group-hover/ib:bg-[#17171c] group-hover/ib:text-white",
  },
};

const SWEEP_VARIANTS: Record<
  InteractiveButtonVariant,
  { shell: string; fill: string; textHover: string }
> = {
  primary: {
    shell: "bg-[#17171c] text-white border border-[#17171c]",
    fill: "bg-[#003c33]",
    textHover: "hover:text-white",
  },
  forest: {
    shell: "bg-[#003c33] text-white border border-[#003c33]",
    fill: "bg-[#17171c]",
    textHover: "hover:text-white",
  },
  light: {
    shell: "bg-white text-[#17171c] border border-white/90 hover:border-[#ff7759]",
    fill: "bg-[#ff7759]",
    textHover: "hover:text-[#17171c]",
  },
  outline: {
    shell: "bg-white text-[#17171c] border border-[#d9d9dd] hover:border-[#17171c]",
    fill: "bg-[#17171c]",
    textHover: "hover:text-white",
  },
};

const EDITORIAL_VARIANTS: Record<
  InteractiveButtonVariant,
  { text: string; dot: string; line: string }
> = {
  primary: {
    text: "text-[#17171c] hover:text-[#003c33]",
    dot: "bg-[#ff7759]",
    line: "bg-[#17171c]",
  },
  forest: {
    text: "text-[#003c33] hover:text-[#17171c]",
    dot: "bg-[#ff7759]",
    line: "bg-[#003c33]",
  },
  light: {
    text: "text-white hover:text-[#ffad9b]",
    dot: "bg-[#ff7759]",
    line: "bg-white",
  },
  outline: {
    text: "text-[#212121] hover:text-[#17171c]",
    dot: "bg-[#ff7759]",
    line: "bg-[#17171c]",
  },
};

const ROLL_SIZES: Record<
  InteractiveButtonSize,
  { shell: string; shellNoArrow: string; badge: string; icon: number }
> = {
  sm: {
    shell: "min-h-[40px] pl-4 pr-1.5 py-1.5 text-xs gap-2.5",
    shellNoArrow: "min-h-[40px] px-5 py-2 text-xs gap-2",
    badge: "size-7",
    icon: 13,
  },
  md: {
    shell: "min-h-[46px] pl-5 pr-2 py-2 text-sm gap-3",
    shellNoArrow: "min-h-[46px] px-6 py-2.5 text-sm gap-2",
    badge: "size-8",
    icon: 14,
  },
  lg: {
    shell: "min-h-[52px] pl-6 pr-2 py-2 text-sm sm:text-[15px] gap-3.5",
    shellNoArrow: "min-h-[52px] px-7 py-3 text-sm sm:text-[15px] gap-2.5",
    badge: "size-9",
    icon: 15,
  },
};

const SWEEP_SIZES: Record<InteractiveButtonSize, { shell: string; icon: number }> = {
  sm: { shell: "min-h-[40px] px-4 py-2 text-xs gap-2", icon: 14 },
  md: { shell: "min-h-[46px] px-5 py-2.5 text-sm gap-2.5", icon: 15 },
  lg: { shell: "min-h-[52px] px-6 py-3 text-sm sm:text-[15px] gap-3", icon: 16 },
};

const EDITORIAL_SIZES: Record<InteractiveButtonSize, { shell: string; icon: number }> = {
  sm: { shell: "min-h-[38px] py-1.5 px-1 text-xs gap-2", icon: 13 },
  md: { shell: "min-h-[42px] py-2 px-1 text-sm gap-2", icon: 14 },
  lg: { shell: "min-h-[46px] py-2.5 px-1 text-sm sm:text-[15px] gap-2.5", icon: 15 },
};

/**
 * Brand-locked interactive button/link primitive with 3 distinct motion styles
 * ("roll", "sweep", "editorial") so hierarchy stays varied and intentional.
 * Supports Radix DialogTrigger `asChild` via forwardRef.
 */
const InteractiveButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  InteractiveButtonProps
>(function InteractiveButton(
  {
    children,
    variant = "primary",
    size = "md",
    effect = "roll",
    showArrow = true,
    fullWidth = false,
    sound = true,
    className = "",
    ...rest
  },
  ref
) {
  let baseClassName = "";
  let innerContent: React.ReactNode = null;

  if (effect === "sweep") {
    const sv = SWEEP_VARIANTS[variant];
    const ss = SWEEP_SIZES[size];
    baseClassName = [
      "group/ib relative isolate overflow-hidden inline-flex items-center rounded-full font-sans font-medium select-none cursor-pointer",
      "transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
      "active:scale-[0.97] active:duration-100",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-2",
      fullWidth ? "w-full justify-between" : "justify-center",
      ss.shell,
      sv.shell,
      sv.textHover,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    innerContent = (
      <>
        {/* GPU bottom-to-top fill sweep curtain */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 transition-transform duration-[280ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:scale-y-100 motion-reduce:transition-none ${sv.fill}`}
        />
        <span className="relative z-10 transition-colors duration-200">{children}</span>
        {showArrow && (
          <ArrowUpRight
            size={ss.icon}
            strokeWidth={2}
            aria-hidden="true"
            className="relative z-10 shrink-0 transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:translate-x-0.5 group-hover/ib:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          />
        )}
      </>
    );
  } else if (effect === "editorial") {
    const ev = EDITORIAL_VARIANTS[variant];
    const es = EDITORIAL_SIZES[size];
    baseClassName = [
      "group/ib relative inline-flex items-center font-sans font-medium select-none cursor-pointer",
      "transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
      "active:scale-[0.98] active:duration-100",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:rounded-md",
      fullWidth ? "w-full justify-between" : "justify-center",
      es.shell,
      ev.text,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    innerContent = (
      <>
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:scale-150 motion-reduce:transition-none ${ev.dot}`}
        />
        <span className="relative pb-0.5">
          <span>{children}</span>
          <span
            aria-hidden="true"
            className={`absolute left-0 right-0 bottom-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:scale-x-100 motion-reduce:transition-none ${ev.line}`}
          />
        </span>
        {showArrow && (
          <ArrowRight
            size={es.icon}
            strokeWidth={2}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
          />
        )}
      </>
    );
  } else {
    // Default "roll": Signature kinetic slot-roll label + gliding circular arrow badge
    const rv = ROLL_VARIANTS[variant];
    const rs = ROLL_SIZES[size];
    baseClassName = [
      "group/ib relative inline-flex items-center rounded-full font-sans font-medium select-none cursor-pointer",
      "transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
      "active:scale-[0.97] active:duration-100",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-2",
      fullWidth ? "w-full justify-between" : "justify-center",
      showArrow ? rs.shell : rs.shellNoArrow,
      rv.shell,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    innerContent = (
      <>
        <span className="relative inline-flex overflow-hidden leading-[1.25] py-[1px]">
          <span className="inline-block transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:-translate-y-[125%] motion-reduce:transition-none motion-reduce:transform-none">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 inline-block translate-y-[125%] transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:translate-y-0 motion-reduce:hidden"
          >
            {children}
          </span>
        </span>

        {showArrow && (
          <span
            aria-hidden="true"
            className={`relative shrink-0 rounded-full inline-flex items-center justify-center overflow-hidden transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${rs.badge} ${rv.badge} ${rv.badgeHover}`}
          >
            <ArrowRight
              size={rs.icon}
              strokeWidth={2.2}
              className="transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:translate-x-[170%] motion-reduce:transition-none motion-reduce:transform-none"
            />
            <ArrowRight
              size={rs.icon}
              strokeWidth={2.2}
              className="absolute -translate-x-[170%] transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ib:translate-x-0 motion-reduce:hidden"
            />
          </span>
        )}
      </>
    );
  }

  if ("href" in rest && typeof rest.href === "string") {
    const { href, prefetch = false, onClick, ...anchorProps } = rest;
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        prefetch={prefetch}
        onClick={(e) => {
          if (sound) playSoftDetent(1.06);
          onClick?.(e);
        }}
        className={baseClassName}
        {...anchorProps}
      >
        {innerContent}
      </Link>
    );
  }

  const { type = "button", onClick, ...buttonProps } =
    rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={(e) => {
        if (sound) playSoftDetent(1.04);
        onClick?.(e);
      }}
      className={baseClassName}
      {...buttonProps}
    >
      {innerContent}
    </button>
  );
});

export default InteractiveButton;
