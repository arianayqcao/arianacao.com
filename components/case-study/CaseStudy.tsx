import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import CaseStudyScrollFade from "@/components/CaseStudyScrollFade";
import SectionNav from "./SectionNav";

type Children = { children: React.ReactNode };
type ImageSource = { src: string; alt: string; width: number; height: number };

export function Eyebrow({ children }: Children) {
  return <p className="text-case-study-eyebrow">{children}</p>;
}

export function CaseStudyLayout({
  sections,
  cover,
  next,
  children,
}: Children & {
  sections: readonly (readonly [id: string, label: string])[];
  cover: { src: string; alt: string };
  next: { href: string; title: string; description: string; src: string; alt: string };
}) {
  return (
    <>
      <SiteHeader />
      <div className="case-study-page case-study-layout">
        <CaseStudyScrollFade />
        <SectionNav sections={sections} />
        <main className="case-study-main" id="top">
          <div className="case-study-cover">
            <Image {...cover} alt={cover.alt} fill preload sizes="(max-width: 760px) 100vw, calc(100vw - 200px)" />
          </div>
          <article className="case-study-article">
            {children}
            <Link className="case-study-nextProject" href={next.href}>
              <div className="case-study-nextProject-copy">
                <Eyebrow>Next case study</Eyebrow>
                <h2>{next.title}</h2>
                <p>{next.description}</p>
                <span className="text-case-study-eyebrow">
                  Read it <span aria-hidden="true">→</span>
                </span>
              </div>
              <div className="case-study-nextProject-image">
                <Image src={next.src} alt={next.alt} fill sizes="(max-width: 760px) 100vw, 480px" />
              </div>
            </Link>
            <nav className="case-study-endnav" aria-label="End of case study">
              <Link href="/work">← Back to work</Link>
              <a href="#top">Back to top ↑</a>
            </nav>
          </article>
        </main>
      </div>
      <Footer />
    </>
  );
}

export function Intro({
  title,
  dek,
  meta,
}: {
  title: string;
  dek: string;
  meta: { label: string; value: React.ReactNode }[];
}) {
  return (
    <header className="case-study-intro">
      <h1 className="text-case-study-page-title">{title}</h1>
      <p className="case-study-dek">{dek}</p>
      <a className="case-study-jump" href="#final-solution">
        Jump to the final design
      </a>
      <dl className="case-study-meta">
        {meta.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-case-study-eyebrow">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export function Section({
  id,
  label,
  title,
  children,
}: Children & { id: string; label: string; title: string }) {
  return (
    <section className="case-study-section" id={id} aria-labelledby={`${id}-title`}>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="text-case-study-section-title" id={`${id}-title`}>
        {title}
      </h2>
      <div className="case-study-prose text-case-study-body">{children}</div>
    </section>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className={`case-study-stats ${items.length === 4 ? "case-study-stats--four" : ""}`}>
      {items.map(({ value, label }) => (
        <div key={value}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Media({ caption, children }: Children & { caption?: string }) {
  return (
    <figure className="case-study-media">
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Picture({ frame, alt, ...image }: ImageSource & { frame?: "fit" | "fill" }) {
  return (
    <span className={`case-study-frame ${frame ? `case-study-frame--${frame}` : ""}`}>
      <Image {...image} alt={alt} sizes="(max-width: 760px) 100vw, 960px" />
    </span>
  );
}

type Side = ImageSource & { label: string; note: string };

/** Earlier design on the left (grey), chosen design on the right (pink). */
export function Compare({ early, chosen, wide }: { early: Side; chosen: Side; wide?: boolean }) {
  return (
    <div className={`case-study-compare ${wide ? "case-study-compare--wide" : ""}`}>
      {[early, chosen].map(({ label, note, alt, ...image }) => (
        <figure key={label}>
          <span className="case-study-frame">
            <Image
              {...image}
              alt={alt}
              sizes={wide ? "(max-width: 760px) 100vw, 480px" : "(max-width: 760px) 50vw, 480px"}
            />
          </span>
          <figcaption>
            <strong>{label}</strong> {note}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Feature({
  title,
  description,
  children,
}: Children & { title: string; description: string }) {
  return (
    <section className="case-study-feature">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="case-study-feature-media">{children}</div>
    </section>
  );
}

export function Extra({
  title,
  description,
  children,
}: Children & { title: string; description: string }) {
  return (
    <section>
      {children}
      <h4>{title}</h4>
      <p>{description}</p>
    </section>
  );
}
