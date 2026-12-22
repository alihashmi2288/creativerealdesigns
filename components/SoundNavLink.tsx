"use client";

import React from "react";
import Link from "next/link";
import { playNavTap } from "@/lib/book-sounds";

interface SoundNavLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  external?: boolean;
  prefetch?: boolean;
  children: React.ReactNode;
}

/**
 * Lightweight client link wrapper that triggers a crisp studio navigation tap
 * when used inside Server Components (e.g., Portfolio detail pages).
 */
export default function SoundNavLink({
  href,
  external = false,
  prefetch = false,
  onClick,
  children,
  ...rest
}: SoundNavLinkProps) {
  if (external) {
    return (
      <a
        href={href}
        onClick={(e) => {
          playNavTap();
          onClick?.(e);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      onClick={(e) => {
        playNavTap();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
