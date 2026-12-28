"use client";

import { useEffect, useRef, useState } from "react";

type SectionNavProps = { sections: readonly (readonly [id: string, label: string])[] };

/** Sidebar on desktop, scrolling row on phones. Marks the section being read. */
export default function SectionNav({ sections }: SectionNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.35;
        const read = sections.filter(([id]) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= line;
        });
        setCurrent(read.at(-1)?.[0] ?? null);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const link = nav.querySelector<HTMLElement>("[aria-current]");
    nav.scrollTo({ left: link ? link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 : 0 });
  }, [current]);

  return (
    <aside className="case-study-sidebar">
      <nav ref={navRef} aria-label="Case study sections">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <a className="case-study-backTop" href="#top">
        <span aria-hidden="true">↑</span> Back to top
      </a>
    </aside>
  );
}
