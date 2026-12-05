"use client";

import { useState } from "react";
import Link from "next/link";
import SnakeGame from "@/components/SnakeGame"
import Image from "next/image";
import ContentCopy from '@mui/icons-material/ContentCopy';

const EMAIL = "ariana.yq.cao@gmail.com";

export const NAV_LINKS = [
  { href: "/work", label: "work" },
  { href: "/play", label: "play" },
  { href: "/about", label: "about" },
];

export default function Footer() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 1500);
  };

  return (
    <footer
        className="relative flex flex-col items-center justify-center overflow-hidden w-full"
        style={{
          background: "var(--color-bg-dark)",
          paddingTop: "var(--space-16)",
          paddingBottom: "var(--space-4)",
          paddingInline: "var(--space-4)",
          gap: "var(--space-16)",
        }}
      >

        {/* ── nav links + snake game ──────────────────────────────────── */}
        <div
          className="flex flex-col md:flex-row w-full shrink-0 gap-8"
          style={{ maxWidth: "var(--max-width-content)", width: "100%", margin: "0 auto" }}
        >
          {/* ── col 1: CTA + nav links ──────────────────────────────────── */}
          <div className="flex flex-col justify-between w-full md:w-1/3 gap-8 md:gap-0">
            {/* top: heading + tagline */}
            <div className="flex flex-col shrink-0 w-full md:w-[340px]" style={{ gap: 19 }}>
              <h2
                data-cursor="text-large"
                style={{
                  fontFamily: "var(--font-primary)",
                  fontWeight: "var(--weight-bold)",
                  fontSize: "var(--text-3xl)",
                  color: "var(--primitive-white)",
                  lineHeight: "normal",
                  margin: 0,
                }}
              >
                Hey, have you played yet today?
              </h2>
              <p
                data-cursor="text-regular"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-md)",
                  color: "var(--primitive-white)",
                  lineHeight: "var(--leading-body)",
                  margin: 0,
                  fontStyle: "normal",
                }}
              >
                MADE WITH &lt;3 AND LOTS OF PLAY.
              </p>
            </div>

            {/* bottom: link columns */}
            <div className="flex items-center shrink-0" style={{ gap: "var(--space-8)" }}>
              {/* say hi */}
              <div className="flex flex-col" style={{ gap: "var(--space-2)", width: 145 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-xxs)",
                    color: "var(--primitive-white)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--tracking-wider)",
                    lineHeight: "var(--leading-snug)",
                  }}
                >
                  Say hi
                </span>
                {[
                  { label: "linkedin", href: "https://www.linkedin.com/in/ariana-yq-cao/" },
                  { label: "twitter", href: "https://x.com/arianayqcao" },
                  { label: "resume", href: "/resume" },
                  { label: "email", href: null },
                ].map(({ label, href }) =>
                  href === null ? (
                    <button
                      key={label}
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={emailCopied ? "Email copied to clipboard" : "Copy email address"}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--text-md)",
                        color: "var(--color-text-on-dark-muted)",
                        lineHeight: "var(--leading-body)",
                        textDecoration: "none",
                        background: "none",
                        border: "none",
                        padding: 0,
                        margin: 0,
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      {emailCopied ? "copied!" : label}
                    </button>
                  ) : (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--text-md)",
                        color: "var(--color-text-on-dark-muted)",
                        lineHeight: "var(--leading-body)",
                        textDecoration: "none",
                      }}
                    >
                      {label}
                    </a>
                  )
                )}
              </div>

              {/* page */}
              <div className="flex flex-col" style={{ gap: "var(--space-2)", width: 145 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-xxs)",
                    color: "var(--primitive-white)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--tracking-wider)",
                    lineHeight: "var(--leading-snug)",
                  }}
                >
                  Page
                </span>
                {NAV_LINKS.map(({ href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-md)",
                      color: "var(--color-text-on-dark-muted)",
                      lineHeight: "var(--leading-body)",
                      textDecoration: "none",
                    }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ── col 2: snake game ───────────────────────────────────────── */}
          <div className="shrink-0 w-full md:w-2/3" >
            <SnakeGame />
          </div>
        </div>

        {/* ── bottom bar ───────────────────────────────────────── */}
        <div
          className="flex items-center justify-between w-full shrink-0"
          style={{ opacity: 0.898, maxWidth: "var(--max-width-content)", width: "100%", margin: "0 auto" }}
        >
          <div className="flex flex-col">
            <span
              style={{
                fontFamily: "var(--font-primary)",
                fontWeight: "var(--weight-regular)",
                fontSize: "var(--text-md)",
                color: "var(--color-text-on-dark-muted)",
                lineHeight: "var(--leading-body)",
              }}
            >
              © Built by Ariana Cao
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-md)",
                color: "var(--color-text-on-dark-muted)",
                lineHeight: "var(--leading-body)",
                fontStyle: "normal",
              }}
            >
              LAST PUSH: JUNE 17, 2026.
            </span>
          </div>

          <div className="flex items-center" style={{ gap: "var(--space-8)" }}>
            <a
              href="https://x.com/arianayqcao"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <Image
                src="/logos/x-logo.svg"
                alt="Twitter"
                width={20}
                height={20}
              />
            </a>

            <a
              href="https://www.linkedin.com/in/ariana-yq-cao/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Image
                src="/logos/InBug-White.png"
                alt="LinkedIn"
                width={20}
                height={20}
              />
            </a>
          </div>
        </div>
      </footer>
    );
}