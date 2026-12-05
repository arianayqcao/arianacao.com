// components/NavLink.tsx
"use client";

import { AnchorHTMLAttributes } from "react";

interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  label: string;
}

export default function NavLink({ href, label, className = "", style, ...rest }: NavLinkProps) {
  return (
    <a
      href={href}
      className={`shrink-0 transition-opacity hover:opacity-[var(--opacity-hover)] ${className}`}
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-xs)",
        color: "var(--color-text)",
        textTransform: "uppercase",
        letterSpacing: "var(--tracking-nav-label)",
        lineHeight: "var(--line-height-nav-label)",
        textDecoration: "none",
        ...style,
      }}
      {...rest}
    >
      {label}
    </a>
  );
}