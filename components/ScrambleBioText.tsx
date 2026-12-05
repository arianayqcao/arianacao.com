"use client";

import { useRef } from "react";
import { gsap, useGSAP, INTRO_REVEAL_DELAY } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const bioDetails = [
  {
    logo: "/logos/hero-bio-subtitle/figma-dark.svg",
    label: "Campus Leader @Figma",
    alt: "Figma",
  },
  {
    logo: "/logos/hero-bio-subtitle/uw-logo.png",
    label: "Informatics @UW",
    alt: "University of Washington",
  },
  {
    logo: "/logos/hero-bio-subtitle/dh-logo.svg",
    label: "Design Lead @DubHacks",
    alt: "DubHacks",
  },
  {
    logo: "/logos/hero-bio-subtitle/max-logo.svg",
    label: "Prev. Product Design @Maximal",
    alt: "Maximal",
  },
];

/** Logo-caption bio details with the existing character scramble treatment. */
export default function ScrambleBioText() {
  const detailsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const details = detailsRef.current;
      if (!details) return;

      const captions = Array.from(details.querySelectorAll<HTMLElement>("[data-scramble-caption]"));
      let timeline: gsap.core.Timeline | null = null;

      gsap.set(details, { y: 40, autoAlpha: 0 });

      const trigger = ScrollTrigger.create({
        trigger: details,
        start: "top 85%",
        once: true,
        onEnter: () => {
          timeline = gsap.timeline({
            delay: INTRO_REVEAL_DELAY,
          });

          timeline.to(details, {
            y: 0,
            autoAlpha: 1,
            duration: 0.3,
            ease: "circ.out",
          });

          timeline.addLabel("scramble", ">");
          captions.forEach((caption) => {
            timeline?.to(
              caption,
              {
                duration: 1.5,
                scrambleText: {
                  text: caption.textContent ?? "",
                  chars: "upperAndLowerCase",
                  revealDelay: 0.2,
                  speed: 1,
                  delimiter: "",
                },
                ease: "none",
              },
              "scramble"
            );
          });
        },
      });

      return () => {
        timeline?.kill();
        trigger.kill();
      };
    },
    { scope: detailsRef }
  );

  return (
    <div
      ref={detailsRef}
      aria-label="Design experience"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "flex-start",
        columnGap: "var(--space-6)",
        rowGap: "var(--space-1)",
        width: "100%",
      }}
    >
      {bioDetails.map(({ logo, label, alt }) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", flexShrink: 0 }}
        >
          <img src={logo} alt={alt} width={16} height={16} />
          <p
            data-scramble-caption
            data-cursor="text-regular"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-md)",
              color: "var(--color-text-dimmed)",
              lineHeight: "normal",
              letterSpacing: "0",
              margin: 0,
              fontStyle: "normal",
              whiteSpace: "nowrap",
              wordSpacing: "-0.1em",
            }}
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
