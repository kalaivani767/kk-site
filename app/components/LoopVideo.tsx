"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "./LanguageProvider";

/** Silent looping video that only downloads and plays while it is on screen. */
export default function LoopVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const t = useT();
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || paused) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks it; the poster stays visible.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [paused]);

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={`${t(paused ? "Play video" : "Pause video")}: ${label}`}
        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#151a2d]/70 text-white transition hover:bg-[#151a2d]"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d={paused ? "M8 5v14l11-7z" : "M7 5h4v14H7zM13 5h4v14h-4z"} />
        </svg>
      </button>
    </>
  );
}
