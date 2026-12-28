"use client";

import { useEffect, useRef, useState } from "react";

type ClipProps = {
  src: string;
  poster?: string;
  /** Describes what happens in the clip. */
  label: string;
  width: number;
  height: number;
  frame?: "fit" | "fill" | "tall";
};

/**
 * Silent looping clip. Downloads and plays only while on screen, waits for a
 * click when the visitor prefers reduced motion, and can always be paused.
 */
export default function Clip({ src, poster, label, width, height, frame }: ClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausedByVisitor.current = true;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!pausedByVisitor.current) video.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <span className={`case-study-frame ${frame ? `case-study-frame--${frame}` : ""}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        width={width}
        height={height}
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="case-study-clip-toggle"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} clip: ${label}`}
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
      </button>
    </span>
  );
}
