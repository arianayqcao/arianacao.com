"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import IntroOverlay from "@/components/IntroOverlay";
import AppleInteractive from "@/components/AppleInteractive";
import HeroTitleReveal from "@/components/HeroTitleReveal";
import ScrambleBioText from "@/components/ScrambleBioText";
import BioHeadlineReveal from "@/components/BioHeadlineReveal";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

/* ─── featured case studies (spur / cura / dubcoin / dubhacks 2026) ── */

interface FeaturedCard {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cursor: string;
  bg: string;
  textDark?: boolean;
  gradient: string;
  aspectRatio?: string;
  heightPx?: number;
  textClearancePx?: number;
  order: number;
  showHoverOverlay?: boolean;
  disableHoverTextChange?: boolean;
}

function FeaturedCoverCard({
  card,
  gridClassName,
  children,
}: {
  card: FeaturedCard;
  gridClassName: string;
  children: React.ReactNode;
}) {
  const [isHovering, setIsHovering] = useState(false);
  const comingSoon = card.cursor === "coming-soon";

  const className = `group relative block overflow-hidden media-clip w-full ${
    card.heightPx ? "" : "case-study-card"
  } ${gridClassName}`;
  const style = {
    background: card.bg,
    height: card.heightPx,
    order: card.order,
    ...(card.heightPx ? {} : { "--card-aspect-desktop": card.aspectRatio }),
  } as React.CSSProperties;

  const eyebrowColor =
    !card.disableHoverTextChange && isHovering && card.textDark
      ? "rgba(255,255,255,0.5)"
      : card.textDark
      ? "var(--color-text-muted)"
      : "rgba(255,255,255,0.5)";
  const titleColor =
    !card.disableHoverTextChange && isHovering && card.textDark
      ? "var(--primitive-white)"
      : card.textDark
      ? "var(--color-text)"
      : "var(--primitive-white)";
  const descriptionColor =
    !card.disableHoverTextChange && isHovering && card.textDark
      ? "rgba(255,255,255,0.7)"
      : card.textDark
      ? "var(--color-text-muted)"
      : "rgba(255,255,255,0.7)";

  const content = (
    <>
      {children}

      {/* hover darken overlay */}
      {card.showHoverOverlay !== false && (
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-200 pointer-events-none" />
      )}

      <div
        className="absolute bottom-0 left-0 w-full flex flex-col select-text"
        style={{ padding: "var(--space-4)", background: card.gradient }}
      >
        {/* Text overrides the card's pill cursor. self-start keeps the I-beam to
            the text's own width; spacing is padding, not gap, so the pill
            doesn't flash between lines. */}
        <span
          data-cursor="text-small"
          className="self-start"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xxs)",
            color: eyebrowColor,
            textTransform: "uppercase",
            lineHeight: "var(--leading-snug)",
          }}
        >
          {card.eyebrow}
        </span>
        <span
          data-cursor="text-medium"
          className="self-start"
          style={{
            paddingTop: "var(--space-1)",
            fontFamily: "var(--font-primary)",
            fontWeight: "var(--weight-bold)",
            fontSize: "var(--text-xl)",
            color: titleColor,
            lineHeight: "normal",
          }}
        >
          {card.title}
        </span>
        <span
          data-cursor="text-regular"
          className="self-start"
          style={{
            paddingTop: "var(--space-1)",
            fontFamily: "var(--font-primary)",
            fontWeight: "var(--weight-regular)",
            fontSize: "var(--text-md)",
            color: descriptionColor,
            lineHeight: "var(--leading-normal)",
          }}
        >
          {card.description}
        </span>
      </div>
    </>
  );

  if (comingSoon) {
    return (
      <div
        data-cursor={card.cursor}
        className={className}
        style={style}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      href={card.href}
      draggable={false}
      onClick={(event) => {
        const selection = window.getSelection();
        if (
          event.detail > 0 &&
          selection &&
          !selection.isCollapsed &&
          selection.containsNode(event.currentTarget, true)
        ) {
          event.preventDefault();
        }
      }}
      data-cursor={card.cursor}
      className={className}
      style={style}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {content}
    </Link>
  );
}

const DARK_GRADIENT =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 100%)";
const LIGHT_GRADIENT =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 100%)";

const SPUR_CARD: FeaturedCard = {
  eyebrow: "Design for America · 2026 · Won Best Research-Driven Impact Award.",
  title: "Stop losing the design inspiration you save.",
  description: "Creative inspiration is often saved impulsively, quickly forgotten, and turns into digital clutter.",
  href: "/work/spur",
  cursor: "view-case-study",
  bg: "var(--primitive-pure-black)",
  gradient: DARK_GRADIENT,
  aspectRatio: "1 / 1",
  textClearancePx: 190,
  order: 1,
  showHoverOverlay: true,
};

const DUBCOIN_CARD: FeaturedCard = {
  eyebrow: "DubHacks · 2026 · Shipped · Product Design Lead",
  title: "A faster way to hand out prizes at a hackathon.",
  description: "Redesigning the DubCoin experience and DubCoin distribution system for the largest hackathon in the PNW.",
  href: "/work/dubcoin-system",
  cursor: "view-case-study",
  bg: "var(--primitive-hot-pink)",
  gradient: DARK_GRADIENT,
  aspectRatio: "1 / 1",
  order: 3,
  showHoverOverlay: true,
};

// const CURA_CARD: FeaturedCard = {
//   eyebrow: "WINFO Hackathon · 2025",
//   title: "Cura",
//   description: "Empowering families to manage caregiving with accessible, user-friendly tools and resources.",
//   href: "/work/cura",
//   cursor: "coming-soon",
//   bg: "#EAEAF0",
//   textDark: true,
//   gradient: LIGHT_GRADIENT,
//   aspectRatio: "1 / 1",
//   order: 2,
//   showHoverOverlay: false,
//   disableHoverTextChange: true,
// };

// const DUBHACKS_2026_CARD: FeaturedCard = {
//   eyebrow: "DubHacks · 2026",
//   title: "DubHacks 2026",
//   description: "Designing cooking-themed annual website for largest hackathon in the Pacific Northwest.",
//   href: "/work/dubhacks-2026",
//   cursor: "coming-soon",
//   bg: "var(--primitive-dubhacks-blue)",
//   gradient: DARK_GRADIENT,
//   aspectRatio: "1 / 1",
//   order: 4,
//   showHoverOverlay: false,
// };

/* ─── logo strip ────────────────────────────────────────────────── */

const LOGOS = [
  { name: "Figma", src: "/logos/figma-logo-lockup-trimmed.jpg" },
  { name: "Adobe", src: "/logos/Adobe_Corporate_wordmark.svg" },
  { name: "Blender", src: "/logos/Logo_Blender.svg" },
  { name: "React", src: "/logos/reactjs_logo_icon_cropped.svg" },
  { name: "Tailwind CSS", src: "/logos/Tailwind_CSS_logo_with_dark_text.svg" },
  { name: "Jitter", src: "/logos/Jitter_logo-cropped.PNG" },
  { name: "Lovable", src: "/logos/lovable-dark-png.png" },
  { name: "GSAP", src: "/logos/gsap-logo-trimmed.jpeg" },
];

/* ─── skills data ───────────────────────────────────────────────── */

const PRACTICES = [
  { label: "UI / UX Design", tools: ["Figma", "Lovable", "Claude Design"] },
  { label: "Graphic Design", tools: ["Photoshop", "Illustrator"] },
  {
    label: "Front End Development",
    tools: ["Claude Code", "GSAP", "React", "Tailwind CSS"],
  },
  {
    label: "2D / 3D Animation",
    tools: ["After Effects", "Jitter", "Blender", "Maya"],
  },
];

const LOVES = [
  "Stardew Valley",
  "coloring books",
  "Minato",
  "Paint the Town",
  "lilies",
  "live theatre",
  "Terraria",
  "audiobooks",
  "candid photos",
  "apples",
  "leaving google maps reviews",
  "collecting the Stranger Magazines",
  "photography",
  "the hungry caterpillar",
  "physical computing",
];

const LOVE_PHOTOS: Record<string, string[]> = {
  "Stardew Valley": ["stardew-valley.webp"],
  "coloring books": [
    "farmers-market-coloring-book.webp",
  ],
  Minato: ["minato.webp"],
  "Paint the Town": ["paint-the-town.webp"],
  "live theatre": ["anything-goes.webp", "pnb-curtain.webp"],
  "candid photos": [
    "jonny-xian.webp",
    "meiyao-ballet-candid.webp",
    "the-cut-candid.webp",
  ],
  photography: [
    "anjelina-scarf-yellow.webp",
    "anjelina-telephone-booth.webp",
    "lauren-grad.webp",
  ],
  "physical computing": ["hello-world-venmo-arduino.webp"],
};

const LOVE_PHOTO_DIMENSIONS: Record<string, [number, number]> = {
  "stardew-valley.webp": [1500, 844],
  "farmers-market-coloring-book.webp": [2268, 2979],
  "minato.webp": [2268, 4032],
  "paint-the-town.webp": [400, 711],
  "anything-goes.webp": [2268, 4032],
  "pnb-curtain.webp": [3072, 3599],
  "jonny-xian.webp": [4032, 3024],
  "meiyao-ballet-candid.webp": [3648, 2736],
  "the-cut-candid.webp": [3872, 2592],
  "anjelina-scarf-yellow.webp": [806, 1208],
  "anjelina-telephone-booth.webp": [806, 538],
  "lauren-grad.webp": [3648, 2736],
  "hello-world-venmo-arduino.webp": [400, 711],
};

const LOVE_PHOTO_LAYOUT: Record<string, { left: number; top: number; width: number; rotate: number }> = {
  "stardew-valley.webp": { left: 57, top: 4, width: 27, rotate: 1 },
  "farmers-market-coloring-book.webp": { left: 80, top: 20, width: 17, rotate: -2 },
  "minato.webp": { left: 69, top: 40, width: 17, rotate: 2 },
  "paint-the-town.webp": { left: 37, top: 66, width: 13, rotate: 1 },
  "anything-goes.webp": { left: 8, top: 50, width: 17, rotate: -1 },
  "pnb-curtain.webp": { left: 34, top: 48, width: 18, rotate: 1 },
  "jonny-xian.webp": { left: 17, top: 17, width: 27, rotate: -2 },
  "meiyao-ballet-candid.webp": { left: 45, top: 26, width: 29, rotate: 1 },
  "the-cut-candid.webp": { left: 52, top: 58, width: 25, rotate: -1 },
  "anjelina-scarf-yellow.webp": { left: 79, top: 52, width: 15, rotate: 2 },
  "anjelina-telephone-booth.webp": { left: 3, top: 31, width: 17, rotate: 1 },
  "lauren-grad.webp": { left: 63, top: 76, width: 25, rotate: -2 },
  "hello-world-venmo-arduino.webp": { left: 21, top: 66, width: 13, rotate: -1 },
};

/* ─── page ──────────────────────────────────────────────────────── */

export default function Home() {
  const [photoOffsets, setPhotoOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const [draggingPhoto, setDraggingPhoto] = useState<string | null>(null);
  const [hoveredLoveText, setHoveredLoveText] = useState<string | null>(null);
  const [hoveredLovePhoto, setHoveredLovePhoto] = useState<string | null>(null);
  const photoDrag = useRef<{ file: string; x: number; y: number; offsetX: number; offsetY: number } | null>(null);
  const caseStudyGrid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = caseStudyGrid.current;
    if (!grid) return;

    const observer = new ResizeObserver(([entry]) => {
      grid.style.setProperty("--featured-grid-height", `${entry.contentRect.height}px`);
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <IntroOverlay />

      <div className="bg-white flex flex-col items-center min-h-screen">
        {/* ══ HEADER ════════════════════════════════════════════════ */}
        <SiteHeader />

        {/* ══ MAIN ══════════════════════════════════════════════════ */}
        <main
          className="flex flex-col items-center w-full"
        >
          {/* ── HERO ─────────────────────────────────────────────── */}
          <section
            className="flex items-start justify-center w-full max-h-[90dvh] md:min-h-0"
            style={{ padding: "0px" }}
          >
            <div
              className="flex flex-col items-center gap-0 md:gap-2"
              style={{
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <HeroTitleReveal text="ariana cao." />
              <div
                className="mt-6 md:mt-[-40px]"
                style={{
                  width: 575,
                  maxWidth: "100%",
                  height: 510,
                  marginBottom: -80,
                  marginInline: "auto",
                }}
              >
                <AppleInteractive />
              </div>
            </div>
          </section>

          {/* ── BIO ──────────────────────────────────────────────── */}

          <section
            className="flex flex-col items-center w-full"
            style={{ padding: "var(--space-4)" }}
          >
            <div
              className="flex flex-col w-full md:w-1/2"
              style={{
                maxWidth: "var(--max-width-content)",
                gap: "var(--space-6)",
                margin: "0 auto",
              }}
            >
              <BioHeadlineReveal />

              <ScrambleBioText />
            </div>
          </section>

          {/* ── CASE STUDIES ─────────────────────────────────────── */}
          <section
            className="flex items-start justify-center w-full pb-4 md:pb-32"
            style={{ paddingInline: "var(--space-4)", paddingTop: "var(--space-4)" }}
          >
            <div
              className="home-case-studies flex flex-col flex-1 min-w-0"
              style={{
                gap: "var(--space-4)",
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <div
                ref={caseStudyGrid}
                className="home-case-studies-grid grid grid-cols-1 md:grid-cols-2 w-full"
                style={{ gap: "var(--space-4)" }}
              >
                <FeaturedCoverCard
                  card={SPUR_CARD}
                  gridClassName="order-1 md:order-none md:col-start-1 md:row-start-1"
                >
                  <div
                    className="absolute flex items-center justify-center"
                    style={{
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: SPUR_CARD.textClearancePx,
                    }}
                  >
                    <video
                      src="/videos/spur/spur-adding-content.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-auto object-contain"
                      style={{ height: "90%", translate: "0 10%" }}
                    />
                  </div>
                </FeaturedCoverCard>

                <FeaturedCoverCard
                  card={DUBCOIN_CARD}
                  gridClassName="order-2 md:order-none md:col-start-2 md:row-start-1"
                >
                  <picture>
                    <source
                      media="(min-width: 768px)"
                      srcSet="/images/Case Study Cover Images/dubcoins-cover-image-desktop.webp"
                    />
                    <Image
                      src="/images/Case Study Cover Images/dubcoins-cover-image-desktop.webp"
                      alt="DubCoin prizes screen showing a QR code to redeem coins"
                      fill
                      sizes="(max-width: 768px) 100vw, 1000px"
                      className="object-cover"
                    />
                  </picture>
                </FeaturedCoverCard>

                {/* <FeaturedCoverCard card={CURA_CARD} gridClassName="order-3 md:order-none md:col-start-1 md:row-start-2">
                  <Image
                    src="/images/Case Study Cover Images/Updated-Cura-Cover-Image-4k-1-1-ratio.png"
                    alt="Cura app home screen showing today's caregiving schedule"
                    fill
                    sizes="(max-width: 768px) 100vw, 696px"
                    className="object-cover"
                  />
                </FeaturedCoverCard> */}

                {/* <FeaturedCoverCard card={DUBHACKS_2026_CARD} gridClassName="order-4 md:order-none md:col-start-2 md:row-start-2">
                  <video
                    src="/videos/Sponsor-Us-Button-Animation-DH26-Jitter.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute object-cover md:h-[435.8px] h-[250px]"
                    style={{ left: 83.5, top: 0, width: 673.5, height: 435.8, objectPosition: "left" }}
                  />
                </FeaturedCoverCard> */}
              </div>
            </div>
          </section>

          {/* ── ABOUT ────────────────────────────────────────────── */}
          <section
            className="flex flex-col items-start w-full px-4 pt-8 pb-12 md:px-32"
          >
            <div
              className="flex flex-col md:flex-row items-start w-full"
              style={{
                gap: "var(--space-4)",
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              {/* text */}
              <div
                className="flex flex-col flex-[2] min-w-0 self-stretch"
                style={{ gap: "var(--space-4)" }}
              >
                <h2
                  data-cursor="text-large"
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontWeight: "var(--weight-bold)",
                    fontSize: "var(--text-2xl)",
                    color: "var(--color-text)",
                    lineHeight: "40px",
                    margin: 0,
                  }}
                >
                  Play isn’t just for kids. It’s how the best products work.
                </h2>
                <div
                  data-cursor="text-regular"
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontWeight: "var(--weight-regular)",
                    fontSize: "var(--text-sm)",
                    color: "var(--color-text)",
                    lineHeight: "normal",
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--space-3)",
                  }}
                >
                  <p style={{ margin: 0 }}>
                    My friends know me for being a deep advocate for kids&apos;
                    books and shows like Bluey. 
                  </p>
                  <p style={{ margin: 0 }}>
                    It&apos;s because they prove play isn’t just for early childhood. It&apos;s 
                    fundamental to how we learn, explore complex ideas, connect with others, 
                    at every age, without fear of breaking things. Because of this, I always want to design by:
                  </p>
                  <p style={{ margin: 0 }}>
                    
                  </p>
                  <Image 
                    src="/strive-to-design-post-its.svg"
                    alt="post-it notes with making mistakes early 
                    sweating the tiny details
                    poking at constraints"
                    width={544}
                    height={198}
                  />
                  {/* <p style={{ margin: 0 }}>
                    Above all, I a commitment to inclusive, women- and minority- centered tech to every team I
                    join.
                  </p> */}
                </div>
              </div>

              {/* blank space in between */}
              <div className="hidden md:block md:flex-1" />

              {/* photo */}
              <div className="flex flex-col gap-4 flex-[2]">
                <div
                  className="relative overflow-hidden w-full"
                  style={{ aspectRatio: "3 / 2" }}
                >
                  <Image
                    src="/images/ariana-in-davis-pointing-at-cows.jpg"
                    alt="Ariana Cao in Davis pointing at cows!"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* <div>
              <p style={{ 
                margin: 0,
                fontFamily: "var(--font-primary)",
                fontWeight: "var(--weight-regular)",
                fontSize: "var(--text-sm)",
                color: "var(--color-text)",
                lineHeight: "normal",
              }}
              >
                I've stayed true to this by designing playful
                experiences for DubHacks (<em>the Pacific Northwest’s largest hackathon</em>)
                and leading Figma at UW, to working on an AI assistant app 
                targeted towards ADHD college students at Maximal Learning and
                wiring up physical computing hardware. 
              </p>
            </div> */}
          </section>

          {/* ── SKILLS ───────────────────────────────────── */}
          <section className="flex flex-col items-start w-full gap-16 bg-slate-50 px-4 py-8 md:px-32">
            <div
              className="flex flex-col items-start w-full"
              style={{
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                {/* practices / toolkit grid */}
                <div
                  data-cursor="text-regular"
                  className="w-full min-w-0"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    columnGap: "var(--space-8)",
                    rowGap: "var(--space-4)",
                  }}
                >
                  {/* headers */}
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xxs)",
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "var(--tracking-wider)",
                      lineHeight: "var(--leading-snug)",
                    }}
                  >
                    Practices
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xxs)",
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "var(--tracking-wider)",
                      lineHeight: "var(--leading-snug)",
                    }}
                  >
                    Toolkit
                  </span>

                  {/* rows */}
                  {PRACTICES.map(({ label, tools }) => (
                    <Fragment key={label}>
                      <span
                        style={{
                          fontFamily: "var(--font-primary)",
                          fontWeight: "var(--weight-regular)",
                          fontSize: "var(--text-md)",
                          color: "var(--color-text)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {label}
                      </span>
                      <div
                        className="flex flex-col"
                        style={{
                          fontFamily: "var(--font-primary)",
                          fontWeight: "var(--weight-regular)",
                          fontSize: "var(--text-md)",
                          color: "var(--color-text)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {tools.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div className="relative w-full min-w-0" style={{ aspectRatio: "3498 / 1757" }}>
                    <Image
                      src="/svg/stack-apps-stacked.svg"
                      alt="Stack of apps and tools I use"
                      fill
                      sizes="(max-width: 768px) 100vw, 66vw"
                      className="object-contain"
                    />
                </div>
              </div>
            </div>
          </section>

          {/* ── APPLE & CATERPILLAR ──────────────────────────────── */}
          {/* <section
            aria-labelledby="apple-caterpillar-title"
            className="relative flex items-center justify-center w-full overflow-hidden"
            style={{ minHeight: 460, padding: "var(--space-16) var(--space-4)" }}
          >
            <img
              src="/about-behind-apple-caterpillar.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 w-[min(58vw,520px)] -translate-y-1/2"
            />
            <div
              className="relative z-10 w-full max-w-[590px] border-[12px] border-white p-6 md:p-8 md:translate-x-32"
              style={{ background: "#ffdf8b" }}
            >
              <h2
                id="apple-caterpillar-title"
                data-cursor="text-large"
                style={{
                  fontFamily: "var(--font-primary)",
                  fontWeight: "var(--weight-bold)",
                  fontSize: "var(--text-xl)",
                  color: "var(--color-text)",
                  lineHeight: "var(--leading-snug)",
                  margin: "0 0 16px",
                }}
              >
                <em>Why the apple &amp; caterpillar?</em>
              </h2>
              <div
                data-cursor="text-regular"
                className="flex flex-col"
                style={{
                  gap: "var(--space-3)",
                  fontFamily: "var(--font-primary)",
                  fontWeight: "var(--weight-regular)",
                  fontSize: "var(--text-md)",
                  color: "var(--color-text)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                <p style={{ margin: 0 }}>
                  My portfolio is a love letter to The Very Hungry Caterpillar. I wear this green scarf + red sweater combo pretty often. One day, my friend said to me, “Ariana, you look like the hungry caterpillar!” It&apos;s now becoming my brand, and I think it&apos;s perfectly fitting. It&apos;s one of my most nostalgic childhood picture books, and a reminder that great products grow through curiosity and iteration. Look closely at the apple sticker, too: the Chinese characters are my Chinese name.
                </p>
                <p style={{ margin: 0 }}>
                  It&apos;s a small nod to my heritage :), something I try to honor in my work and life as much as possible.
                </p>
              </div>
            </div>
          </section> */}
          
          {/* ── LOGO STRIP ───────────────────────────────────────── */}
          {/* <section
            className="flex flex-col items-start w-full overflow-hidden"
            style={{ padding: "var(--space-32)" }}
          >
            <div className="overflow-hidden w-full">
              <div
                className="flex items-center shrink-0"
                style={{
                  width: "max-content",
                  height: 28,
                  animation: "marquee 30s linear infinite",
                }}
              >
                {[0, 1].map((group) => (
                  <div
                    className="flex items-center shrink-0"
                    key={group}
                    aria-hidden={group === 1}
                    style={{ gap: "var(--space-16)", paddingRight: "var(--space-16)" }}
                  >
                    {LOGOS.map(({ name, src }, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={`${group}-${i}`}
                        src={src}
                        alt={group === 0 ? name : ""}
                        style={{
                          height: 24,
                          width: "auto",
                          opacity: 1,
                          userSelect: "none",
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section> */}

          {/* ── LOVES ───────────────────────────────────────────── */}
          <section
            className="flex flex-col items-start w-full bg-slate-50 px-4 py-8 md:p-32"
          >
            <div
              className="flex flex-col md:flex-row w-full gap-8"
              style={{
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >

              {/* left: media collage */}
              <div className="w-full md:min-w-2/3">
                <div className="relative h-[470px] w-full md:h-[520px]">
                  {Object.entries(LOVE_PHOTOS).flatMap(([love, files]) =>
                    files.map((file, i) => {
                      const offset = photoOffsets[file] ?? { x: 0, y: 0 };
                      const layout = LOVE_PHOTO_LAYOUT[file];
                      const isMatch = hoveredLoveText === love;
                      const scale = hoveredLoveText === null ? 1 : isMatch ? 1.25 : 0.9;

                      return (
                        <div
                          key={`${love}-${file}`}
                          className={`absolute select-none ${draggingPhoto === file ? "cursor-grabbing" : "cursor-grab"}`}
                          style={{
                            left: `${layout.left}%`,
                            top: `${layout.top}%`,
                            width: `${layout.width}%`,
                            zIndex: draggingPhoto === file ? 50 : (isMatch ? 10 : 0) + i + 1,
                            transform: `translate(${offset.x}px, ${offset.y}px) rotate(${layout.rotate}deg)`,
                            touchAction: "none",
                          }}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setHoveredLovePhoto(love);
                          }}
                          onPointerLeave={(event) => {
                            if (event.pointerType === "mouse") setHoveredLovePhoto(null);
                          }}
                          onPointerDown={(event) => {
                            event.currentTarget.setPointerCapture(event.pointerId);
                            photoDrag.current = { file, x: event.clientX, y: event.clientY, offsetX: offset.x, offsetY: offset.y };
                            setDraggingPhoto(file);
                          }}
                          onPointerMove={(event) => {
                            const drag = photoDrag.current;
                            if (!drag || drag.file !== file) return;
                            setPhotoOffsets((current) => ({
                              ...current,
                              [file]: { x: drag.offsetX + event.clientX - drag.x, y: drag.offsetY + event.clientY - drag.y },
                            }));
                          }}
                          onPointerUp={() => {
                            photoDrag.current = null;
                            setDraggingPhoto(null);
                          }}
                          onPointerCancel={() => {
                            photoDrag.current = null;
                            setDraggingPhoto(null);
                          }}
                        >
                          <Image
                            src={`/for-portfolio-about/${file}`}
                            unoptimized
                            alt={file.replace(/[-.].*/, "").replaceAll("-", " ")}
                            width={LOVE_PHOTO_DIMENSIONS[file][0]}
                            height={LOVE_PHOTO_DIMENSIONS[file][1]}
                            draggable={false}
                            className="block h-auto w-full pointer-events-none shadow-lg transition-transform duration-200 motion-reduce:transition-none"
                            style={{ transform: `scale(${scale})` }}
                          />
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* right: loves */}
              <div
                className="w-full md:w-1/3"
                style={{ gap: "var(--space-8)" }}
              >

                {/* loves */}
                <div
                  data-cursor="text-regular"
                  className="flex flex-col w-full md:w-[145px] shrink-0"
                  style={{ gap: "var(--space-4)" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xxs)",
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "var(--tracking-wider)",
                      lineHeight: "var(--leading-snug)",
                    }}
                  >
                    Loves &lt;3
                  </span>
                  <div
                    className="flex flex-col gap-1"
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontWeight: "var(--weight-regular)",
                      fontSize: "var(--text-md)",
                      color: "var(--color-text)",
                      lineHeight: "var(--leading-snug)",
                    }}
                  >
                    {LOVES.map((item) => (
                      <span
                        key={item}
                        tabIndex={0}
                        className={`cursor-pointer hover:text-lime-600 focus:text-lime-600 ${hoveredLovePhoto === item ? "text-lime-600" : ""}`}
                        onPointerEnter={(event) => {
                          if (event.pointerType === "mouse" && LOVE_PHOTOS[item]?.length) {
                            setHoveredLoveText(item);
                          }
                        }}
                        onPointerLeave={(event) => {
                          if (event.pointerType === "mouse") setHoveredLoveText(null);
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </section>
        </main>

        {/* ══ FOOTER ════════════════════════════════════════════════ */}
        <Footer />
      </div>
    </>
  );
}
