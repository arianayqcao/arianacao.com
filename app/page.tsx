"use client";

import { Fragment, useRef, useState } from "react";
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

  const className = `group relative block overflow-hidden rounded w-full ${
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
      ? "rgba(0,0,0,0.5)"
      : "rgba(255,255,255,0.5)";
  const titleColor =
    !card.disableHoverTextChange && isHovering && card.textDark
      ? "#fff"
      : card.textDark
      ? "#000"
      : "#fff";
  const descriptionColor =
    !card.disableHoverTextChange && isHovering && card.textDark
      ? "rgba(255,255,255,0.7)"
      : card.textDark
      ? "rgba(0,0,0,0.5)"
      : "rgba(255,255,255,0.7)";

  const content = (
    <>
      {children}

      {/* hover darken overlay */}
      {card.showHoverOverlay !== false && (
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-200 pointer-events-none" />
      )}

      <div
        className="absolute bottom-0 left-0 w-full flex flex-col"
        style={{ padding: 16, gap: 4, background: card.gradient }}
      >
        <span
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
          style={{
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
          style={{
            fontFamily: "var(--font-primary)",
            fontWeight: "var(--weight-regular)",
            fontSize: "var(--text-md)",
            color: descriptionColor,
            lineHeight: "var(--leading-body)",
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
  eyebrow: "Design for America · 2026",
  title: "Spur",
  description:
    "Creative inspiration is often saved impulsively, quickly forgotten, and turns into digital clutter. Won DFA Best Research-Driven Impact Award.",
  href: "/work/spur",
  cursor: "view-case-study",
  bg: "var(--primitive-black)",
  gradient: DARK_GRADIENT,
  aspectRatio: "1 / 1",
  textClearancePx: 190,
  order: 1,
  showHoverOverlay: true,
};

const DUBCOIN_CARD: FeaturedCard = {
  eyebrow: "DubHacks · 2026",
  title: "DubCoin Reward System",
  description:
    "Redesigning the DubCoin experience and DubCoin distribution system.",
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
  "Stardew Valley": ["stardew-valley.png"],
  "coloring books": [
    "farmers-market-coloring-book.jpg",
  ],
  Minato: ["minato.jpg"],
  "Paint the Town": ["paint-the-town.gif"],
  "live theatre": ["anything-goes.jpg", "pnb-curtain.jpg"],
  "candid photos": [
    "jonny-xian.jpg",
    "meiyao-ballet-candid.jpg",
    "the-cut-candid.JPG",
  ],
  photography: [
    "anjelina-scarf-yellow.jpeg",
    "anjelina-telephone-booth.jpeg",
    "lauren-grad.JPG",
  ],
  "physical computing": ["hello-world-venmo-arduino.gif"],
};

const LOVE_PHOTO_DIMENSIONS: Record<string, [number, number]> = {
  "stardew-valley.png": [1500, 844],
  "blanket-coloring-book.jpg": [2268, 4032],
  "farmers-market-coloring-book.jpg": [2268, 2979],
  "minato.jpg": [2268, 4032],
  "paint-the-town.gif": [400, 711],
  "anything-goes.jpg": [2268, 4032],
  "pnb-curtain.jpg": [3072, 3599],
  "jonny-xian.jpg": [4032, 3024],
  "meiyao-ballet-candid.jpg": [3648, 2736],
  "the-cut-candid.JPG": [3872, 2592],
  "anjelina-scarf-yellow.jpeg": [806, 1208],
  "anjelina-telephone-booth.jpeg": [806, 538],
  "lauren-grad.JPG": [3648, 2736],
  "hello-world-venmo-arduino.gif": [400, 711],
};

const LOVE_PHOTO_LAYOUT: Record<string, { left: number; top: number; width: number; rotate: number }> = {
  "stardew-valley.png": { left: 57, top: 4, width: 27, rotate: 1 },
  "farmers-market-coloring-book.jpg": { left: 80, top: 20, width: 17, rotate: -2 },
  "minato.jpg": { left: 69, top: 40, width: 17, rotate: 2 },
  "paint-the-town.gif": { left: 37, top: 66, width: 13, rotate: 1 },
  "anything-goes.jpg": { left: 8, top: 50, width: 17, rotate: -1 },
  "pnb-curtain.jpg": { left: 34, top: 48, width: 18, rotate: 1 },
  "jonny-xian.jpg": { left: 17, top: 17, width: 27, rotate: -2 },
  "meiyao-ballet-candid.jpg": { left: 45, top: 26, width: 29, rotate: 1 },
  "the-cut-candid.JPG": { left: 52, top: 58, width: 25, rotate: -1 },
  "anjelina-scarf-yellow.jpeg": { left: 79, top: 52, width: 15, rotate: 2 },
  "anjelina-telephone-booth.jpeg": { left: 3, top: 31, width: 17, rotate: 1 },
  "lauren-grad.JPG": { left: 63, top: 76, width: 25, rotate: -2 },
  "hello-world-venmo-arduino.gif": { left: 21, top: 66, width: 13, rotate: -1 },
};

/* ─── page ──────────────────────────────────────────────────────── */

export default function Home() {
  const [photoOffsets, setPhotoOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const [draggingPhoto, setDraggingPhoto] = useState<string | null>(null);
  const photoDrag = useRef<{ file: string; x: number; y: number; offsetX: number; offsetY: number } | null>(null);

  return (
    <>
      <IntroOverlay />

      <div className="bg-white flex flex-col items-center min-h-screen">
        {/* ══ HEADER ════════════════════════════════════════════════ */}
        <SiteHeader />

        {/* ══ MAIN ══════════════════════════════════════════════════ */}
        <main
          className="flex flex-col items-center w-full"
          style={{ gap: "var(--space-0)" }}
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
            style={{ padding: 16 }}
          >
            <div
              className="flex flex-col w-full md:w-1/2"
              style={{
                maxWidth: "var(--max-width-content)",
                gap: 24,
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
            style={{ paddingInline: 16, paddingTop: 16 }}
          >
            <div
              className="flex flex-col flex-1 min-w-0"
              style={{
                gap: 16,
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <div
                className="grid grid-cols-1 md:grid-cols-2 w-full"
                style={{ gap: 16 }}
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
                      style={{ height: "90%" }}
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
            className="flex flex-col items-start w-full pb-4 md:pb-16"
            style={{ padding: 128 }}
          >
            <div
              className="flex flex-col md:flex-row items-start w-full"
              style={{
                gap: 16,
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              {/* text */}
              <div
                className="flex flex-col flex-1 min-w-0 self-stretch"
                style={{ gap: 16 }}
              >
                <h2
                  data-cursor="text-large"
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontWeight: "var(--weight-bold)",
                    fontSize: "var(--text-2xl)",
                    color: "#000",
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
                    fontSize: "var(--text-md)",
                    color: "#000",
                    lineHeight: "normal",
                    whiteSpace: "pre-wrap",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <p style={{ margin: 0 }}>
                    Hi. I'm an Informatics student at the 
                    University of Washington who believes play is 
                    fundamental to how we learn, build, and connect at 
                    every age. 

                    My friends know me for being a deep advocate for kids' books and 
                    shows like Bluey. I've always loved these pieces of media because 
                    they prove play isn’t just for early childhood. 
                    It’s the most intuitive way for adults to explore complex ideas, 
                    test boundaries, and learn without fear of breaking things.
                    
                    (<em>they are CRAZY good at hiding deep emotional and real-world 
                    truths inside simple, joyful play</em>)
                  </p>
                  <p style={{ margin: 0 }}>
                    Because of this, I always strive to design by
                  </p>
                  <img 
                    src="strive-to-design-post-its.svg" 
                    alt="post-it notes with making mistakes early 
                        sweating the tiny details
                        poking at constraints" 
                  />
                  <p style={{ margin: 0 }}>
                    that make software feel 
                    quietly delightful.
                  </p>
                  <p style={{ margin: 0 }}>
                    That mindset drives everything I build: from 
                    designing playful experiences for DubHacks (the Pacific 
                    Northwest’s largest hackathon) and leading Figma at UW, to 
                    prototyping AI-powered learning tools targeted towards ADHD college students at Maximal 
                    Learning and wiring up physical computing hardware. 
                    Above all, I love bringing an educator’s clarity, 
                    a founder’s systems thinking, and a commitment to 
                    inclusive, women- and minority- centered tech to every team I join.
                  </p>
                </div>
              </div>

              {/* 1/3 spacer */}
              <div className="hidden md:flex-1" />

              {/* 2/3 content */}
              <div className="flex flex-col gap-4 flex-1">

                <div
                  className="relative overflow-hidden rounded-sm"
                  style={{ aspectRatio: "3 / 2" }}
                >
                  <Image
                    src="/images/ariana-in-davis-pointing-at-cows.jpg"
                    alt="Ariana Cao in Davis pointing at cows!"
                    fill
                    className="object-cover"
                  />
                </div>

                <div
                  className="relative overflow-hidden rounded-sm"
                  style={{ aspectRatio: "1 / 2" }}
                >
                  <Image
                    src="/chinese-char-stacked.svg"
                    alt="Chinese characters on apple sticker"
                    fill
                    className="object-contain"
                  />
                </div>

              </div>
            </div>
          </section>

          {/* ── APPLE & CATERPILLAR ──────────────────────────────── */}
          <section
            aria-labelledby="apple-caterpillar-title"
            className="relative flex items-center justify-center w-full overflow-hidden"
            style={{ minHeight: 460, padding: "64px 16px" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about-behind-apple-caterpillar.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 w-[min(58vw,520px)] -translate-y-1/2"
            />
            <div
              className="relative z-10 w-full max-w-[590px] border-[12px] border-white p-6 md:p-8 md:-translate-x-16"
              style={{ background: "#ffdf8b" }}
            >
              <h2
                id="apple-caterpillar-title"
                data-cursor="text-large"
                style={{
                  fontFamily: "var(--font-primary)",
                  fontWeight: "var(--weight-bold)",
                  fontSize: "var(--text-xl)",
                  color: "#000",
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
                  gap: 12,
                  fontFamily: "var(--font-primary)",
                  fontWeight: "var(--weight-regular)",
                  fontSize: "var(--text-md)",
                  color: "#000",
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
          </section>
          
          {/* ── LOGO STRIP ───────────────────────────────────────── */}
          <section
            className="flex flex-col items-start w-full overflow-hidden"
            style={{ padding: 128 }}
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
                    style={{ gap: 64, paddingRight: 64 }}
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
          </section>

          {/* ── SKILLS / LOVES ───────────────────────────────────── */}
          <section className="flex flex-col items-start w-full gap-16" style={{ padding: 128 }}>
            {/* ── SKILLS ───────────────────────────────────────────── */}
            <div
              className="flex flex-col items-start w-full"
              style={{
                maxWidth: "var(--max-width-content)",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <div
                className="flex flex-col md:flex-row flex-1 min-w-0 w-full"
                style={{ gap: 32 }}
              >
                {/* practices / toolkit grid */}
                <div
                  data-cursor="text-regular"
                  className="w-full md:w-[299px] shrink-0"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    columnGap: 32,
                    rowGap: 16,
                  }}
                >
                  {/* headers */}
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xxs)",
                      color: "rgba(0,0,0,0.5)",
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
                      color: "rgba(0,0,0,0.5)",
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
                          color: "#000",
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
                          color: "#000",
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
              </div>
            </div>
            {/* ── LOVES ───────────────────────────────────────────── */}
            <section
              className="flex flex-col items-start w-full"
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

                        return (
                          <div
                            key={`${love}-${file}`}
                            className={`absolute select-none ${draggingPhoto === file ? "cursor-grabbing" : "cursor-grab"}`}
                            style={{
                              left: `${layout.left}%`,
                              top: `${layout.top}%`,
                              width: `${layout.width}%`,
                              zIndex: draggingPhoto === file ? 50 : i + 1,
                              transform: `translate(${offset.x}px, ${offset.y}px) rotate(${layout.rotate}deg)`,
                              touchAction: "none",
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
                              alt={file.replace(/[-.].*/, "").replaceAll("-", " ")}
                              width={LOVE_PHOTO_DIMENSIONS[file][0]}
                              height={LOVE_PHOTO_DIMENSIONS[file][1]}
                              draggable={false}
                              className="block h-auto w-full pointer-events-none shadow-lg"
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
                  style={{ gap: 32 }}
                >

                  {/* loves */}
                  <div
                    data-cursor="text-regular"
                    className="flex flex-col w-full md:w-[145px] shrink-0"
                    style={{ gap: 16 }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--text-xxs)",
                        color: "rgba(0,0,0,0.5)",
                        textTransform: "uppercase",
                        letterSpacing: "var(--tracking-wider)",
                        lineHeight: "var(--leading-snug)",
                      }}
                    >
                      Loves
                    </span>
                    <div
                      className="flex flex-col gap-1"
                      style={{
                        fontFamily: "var(--font-primary)",
                        fontWeight: "var(--weight-regular)",
                        fontSize: "var(--text-md)",
                        color: "#000",
                        lineHeight: "var(--leading-snug)",
                      }}
                    >
                      {LOVES.map((item) => (
                        <span
                          key={item}
                          tabIndex={0}
                          className="cursor-pointer hover:text-lime-600 focus:text-lime-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </section>
          </section>
        </main>

        {/* ══ FOOTER ════════════════════════════════════════════════ */}
        <Footer />
      </div>
    </>
  );
}
