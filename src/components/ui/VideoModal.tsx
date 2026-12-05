"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import type { FilmItem } from "@/data/types";

interface VideoModalProps {
  film: FilmItem | null;
  onClose: () => void;
}

export function VideoModal({ film, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!film) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [film, onClose]);

  if (!film) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="theme-card relative w-full max-w-4xl overflow-hidden border border-border-strong p-4 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              {film.genre} · {film.duration}
            </p>
            <h3
              id="video-modal-title"
              className="mt-1 font-display text-fluid-h3 font-bold text-text-primary"
            >
              {film.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-theme bg-bg-secondary text-text-primary hover:border-accent-primary hover:text-accent-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border-theme bg-black">
          {film.videoSrc ? (
            <video
              key={film.videoSrc}
              src={encodeURI(film.videoSrc)}
              poster="/hero-frames/poster.webp"
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-text-secondary">
              No local preview video attached yet. Add a{" "}
              <code className="mx-1 font-mono text-accent-primary">videoSrc</code>{" "}
              in <code className="ml-1 font-mono">src/data/films.ts</code>.
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-secondary">{film.logline}</p>

          {film.watchUrl && (
            <a
              href={film.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-button-primary inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold"
            >
              <span>Open Full Link</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
