"use client";

import { useEffect, useRef, useState } from "react";
import type { FilmSource, PhotoTone } from "./types";

interface FilmLabels {
  playLabel: string;
  pauseLabel: string;
}

interface ProductFilmProps extends FilmLabels {
  film: FilmSource;
  tone: PhotoTone;
}

interface FilmPlayerProps extends FilmLabels {
  fileName: string;
  description: string;
  width: number;
  height: number;
  className: string;
}

const TONE_CLASSES: Record<PhotoTone, string> = {
  blossom: "bg-blossom",
  subtle: "bg-subtle",
  "first-bell": "bg-first-bell",
  veripage: "bg-veripage",
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** A recording of the real product. Phones get their own film so the words stay readable. */
export function ProductFilm({ film, tone, ...labels }: ProductFilmProps) {
  return (
    <div
      className={
        "relative flex h-full items-center justify-center rounded-frame px-4 py-12 " +
        `md:px-10 md:py-14 ${TONE_CLASSES[tone]}`
      }
    >
      <div className="contents md:hidden">
        <FilmPlayer
          {...labels}
          fileName={`${film.name}-phone`}
          description={film.description}
          width={780}
          height={film.phoneHeight}
          className="w-[74%] max-w-80 rounded-2xl"
        />
      </div>

      <div className="hidden md:contents">
        <FilmPlayer
          {...labels}
          fileName={film.name}
          description={film.description}
          width={1600}
          height={900}
          className="w-full rounded-control"
        />
      </div>
    </div>
  );
}

/** Plays only while on screen. A hidden player never starts or downloads its film. */
function FilmPlayer({
  fileName,
  description,
  width,
  height,
  className,
  playLabel,
  pauseLabel,
}: FilmPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPausedByVisitorRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    isPausedByVisitorRef.current = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isPausedByVisitorRef.current) {
          // Some browsers refuse to start a film by themselves. The button still works.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  function togglePlaying() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    isPausedByVisitorRef.current = !video.paused;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        poster={`/films/${fileName}.jpg`}
        width={width}
        height={height}
        loop
        muted
        playsInline
        preload="none"
        aria-label={description}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className={`h-auto bg-canvas ${className}`}
      >
        <source src={`/films/${fileName}.mp4`} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={togglePlaying}
        aria-label={isPlaying ? pauseLabel : playLabel}
        className={
          "absolute right-1.5 bottom-1.5 flex size-11 cursor-pointer items-center " +
          "justify-center text-inverse opacity-70 transition-opacity hover:opacity-100"
        }
      >
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3.5 fill-current">
          <path d={isPlaying ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2.5 1v10l8-5z"} />
        </svg>
      </button>
    </>
  );
}
