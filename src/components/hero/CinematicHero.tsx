"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronRight } from "lucide-react";

interface NavExtended extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

interface OverlayBeat {
  id: string;
  start: number;
  end: number;
  title: string;
  subtitle?: string;
  isHeroTitle?: boolean;
}

const OVERLAY_BEATS: OverlayBeat[] = [
  {
    id: "beat-1",
    start: 0.0,
    end: 0.24,
    title: "ADARSH RATH",
    subtitle: "Scroll to enter",
    isHeroTitle: true,
  },
  {
    id: "beat-2",
    start: 0.23,
    end: 0.49,
    title: "Where passion meets the game",
  },
  {
    id: "beat-3",
    start: 0.48,
    end: 0.75,
    title: "Discipline builds the story",
  },
  {
    id: "beat-4",
    start: 0.74,
    end: 1.0,
    title: "AI Filmmaker. Creator. Developer.",
  },
];

function computeBeatOpacity(progress: number, start: number, end: number) {
  if (progress < start || progress > end) return 0;
  const span = end - start;
  const fade = Math.min(0.06, span * 0.24);
  if (start === 0 && progress <= end - fade) return 1;
  if (end === 1 && progress >= start + fade) return 1;
  if (progress < start + fade) return (progress - start) / fade;
  if (progress > end - fade) return (end - progress) / fade;
  return 1;
}

function shouldUseStaticPoster(): { staticOnly: boolean; isMobile: boolean } {
  if (typeof window === "undefined") {
    return { staticOnly: false, isMobile: false };
  }
  const isMobile = window.innerWidth < 768;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const nav = navigator as NavExtended;
  const saveData = Boolean(nav.connection?.saveData);
  const eff = nav.connection?.effectiveType;
  const slowNet = eff === "2g" || eff === "slow-2g" || eff === "3g";
  const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
  const lowCpu =
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency <= 2;

  return {
    staticOnly: reducedMotion || saveData || slowNet || lowMem || lowCpu,
    isMobile,
  };
}

export function CinematicHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statusLabelRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const loadedCountRef = useRef(0);
  const totalFramesRef = useRef(150);
  const scheduleRenderRef = useRef<() => void>(() => {});

  const [mode, setMode] = useState<"loading" | "canvas" | "static">("loading");

  useEffect(() => {
    let cancelled = false;
    let streamStarted = false;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const updateStatusText = (progressRatio?: number) => {
      const el = statusLabelRef.current;
      if (!el) return;
      const total = totalFramesRef.current;
      const loaded = loadedCountRef.current;
      if (loaded < total) {
        const pct = Math.min(100, Math.round((loaded / total) * 100));
        el.textContent = `Loading Reel · ${pct}%`;
      } else {
        const p =
          progressRatio ??
          targetFrameRef.current / Math.max(1, totalFramesRef.current - 1);
        el.textContent = `Journey · ${Math.round(p * 100)}%`;
      }
    };

    const init = () => {
      const { staticOnly, isMobile } = shouldUseStaticPoster();
      if (staticOnly) {
        setMode("static");
        return;
      }

      const count = isMobile ? 80 : 150;
      const folder = isMobile ? "mobile" : "desktop";
      totalFramesRef.current = count;
      framesRef.current = new Array(count).fill(null);
      setMode("canvas");

      const loadFrame = (index: number) =>
        new Promise<void>((resolve) => {
          if (cancelled || framesRef.current[index]) {
            resolve();
            return;
          }
          const img = new window.Image();
          const num = String(index + 1).padStart(4, "0");
          img.src = `/hero-frames/${folder}/frame_${num}.webp`;
          img.decoding = "async";
          img.onload = () => {
            if (!cancelled) {
              framesRef.current[index] = img;
              loadedCountRef.current += 1;
              if (
                loadedCountRef.current === 1 ||
                loadedCountRef.current % 8 === 0 ||
                loadedCountRef.current === count
              ) {
                updateStatusText();
              }
              if (index === 0) {
                lastDrawnRef.current = -1;
                scheduleRenderRef.current();
              }
            }
            resolve();
          };
          img.onerror = () => resolve();
        });

      const streamRemaining = async () => {
        if (streamStarted || cancelled) return;
        streamStarted = true;
        window.removeEventListener("scroll", onInteract);
        window.removeEventListener("touchstart", onInteract);
        window.removeEventListener("wheel", onInteract);
        window.removeEventListener("pointerdown", onInteract);

        await Promise.all([
          loadFrame(Math.floor(count * 0.25)),
          loadFrame(Math.floor(count * 0.5)),
          loadFrame(Math.floor(count * 0.75)),
          loadFrame(count - 1),
        ]);

        const batchSize = 4;
        const remaining: number[] = [];
        for (let i = 0; i < count; i++) {
          if (!framesRef.current[i]) remaining.push(i);
        }

        for (let i = 0; i < remaining.length; i += batchSize) {
          if (cancelled) break;
          await Promise.all(remaining.slice(i, i + batchSize).map(loadFrame));
          await new Promise((r) => setTimeout(r, 24));
        }
      };

      const onInteract = () => {
        void streamRemaining();
      };

      void loadFrame(0).then(() => {
        if (cancelled) return;
        window.addEventListener("scroll", onInteract, { passive: true });
        window.addEventListener("touchstart", onInteract, { passive: true });
        window.addEventListener("wheel", onInteract, { passive: true });
        window.addEventListener("pointerdown", onInteract, { passive: true });
        idleTimer = setTimeout(() => {
          void streamRemaining();
        }, 5500);
      });
    };

    const rafInit = requestAnimationFrame(init);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafInit);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, []);

  // Demand-driven scroll + canvas scrub loop (0 CPU when idle)
  useEffect(() => {
    if (mode !== "canvas") return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let rafId = 0;

    const drawImageCover = (img: HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const findNearestLoaded = (targetIdx: number) => {
      const arr = framesRef.current;
      if (arr[targetIdx]) return arr[targetIdx];
      for (let offset = 1; offset < arr.length; offset++) {
        if (targetIdx - offset >= 0 && arr[targetIdx - offset]) {
          return arr[targetIdx - offset];
        }
        if (targetIdx + offset < arr.length && arr[targetIdx + offset]) {
          return arr[targetIdx + offset];
        }
      }
      return null;
    };

    const updateOverlays = (progress: number) => {
      OVERLAY_BEATS.forEach((beat, index) => {
        const el = overlayRefs.current[index];
        if (!el) return;
        const opacity = computeBeatOpacity(progress, beat.start, beat.end);
        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${((1 - opacity) * 14).toFixed(1)}px)`;
        el.setAttribute("aria-hidden", String(opacity < 0.05));
      });
      if (
        statusLabelRef.current &&
        loadedCountRef.current >= totalFramesRef.current
      ) {
        statusLabelRef.current.textContent = `Journey · ${Math.round(
          progress * 100
        )}%`;
      }
    };

    const renderTick = () => {
      rafId = 0;
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) < 0.08) {
        currentFrameRef.current = targetFrameRef.current;
      } else {
        currentFrameRef.current += diff * 0.2;
      }

      const total = totalFramesRef.current;
      const idx = Math.min(
        total - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      if (idx !== lastDrawnRef.current) {
        const img = findNearestLoaded(idx);
        if (img) {
          drawImageCover(img);
          lastDrawnRef.current = idx;
        }
      }

      if (Math.abs(targetFrameRef.current - currentFrameRef.current) >= 0.08) {
        rafId = requestAnimationFrame(renderTick);
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(renderTick);
      }
    };
    scheduleRenderRef.current = scheduleRender;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        lastDrawnRef.current = -1;
        scheduleRender();
      }
    };

    const updateScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetFrameRef.current = raw * (totalFramesRef.current - 1);
      updateOverlays(raw);
      scheduleRender();
    };

    resizeCanvas();
    updateScroll();

    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", updateScroll);
    };
  }, [mode]);

  const handleSkipIntro = () => {
    const el = document.getElementById("portfolio-content");
    el?.scrollIntoView({ behavior: "smooth" });
    el?.focus({ preventScroll: true });
  };

  if (mode === "static") {
    return (
      <section
        aria-label="Cinematic Stadium Poster Hero"
        className="relative flex min-h-[78dvh] w-full items-end overflow-hidden bg-[#150d07]"
      >
        <Image
          src="/hero-frames/poster.webp"
          alt="Night cricket stadium with crimson ball, dumbbells, and vintage cinema camera under floodlights"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#150d07]/50 via-[#150d07]/35 to-[#150d07]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-20 pb-12 sm:px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent-primary">
            AI Filmmaker · Creator · Developer
          </p>
          <h2 className="mt-2 font-display text-fluid-hero font-bold text-text-primary drop-shadow-lg">
            ADARSH RATH
          </h2>
          <p className="mt-3 max-w-xl text-fluid-body text-text-secondary">
            Where passion meets the game. Discipline builds the story.
          </p>
          <a
            href="#portfolio-content"
            className="theme-button-primary mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
          >
            <span>Explore Portfolio</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      aria-label="Cinematic Scroll Journey"
      className="relative w-full bg-[#150d07]"
      style={{ height: "400dvh" }}
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-[#150d07]">
        {/* Poster visible immediately on first paint before canvas frames decode */}
        <Image
          src="/hero-frames/poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />

        {/* Scroll-scrubbed WebP Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="relative z-10 block h-full w-full"
        />

        {/* Atmospheric top/bottom vignette matching final frame color (#150d07) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#150d07]/60 via-transparent to-[#150d07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-b from-transparent to-[#150d07]"
        />

        {/* 4 Scroll-Driven Text Overlays (updated via refs with 0 React re-renders) */}
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-5 text-center">
          {OVERLAY_BEATS.map((beat, index) => (
            <div
              key={beat.id}
              ref={(el) => {
                overlayRefs.current[index] = el;
              }}
              aria-hidden={index !== 0}
              className="absolute inset-x-4 mx-auto flex max-w-4xl flex-col items-center justify-center transition-opacity duration-150"
              style={{
                opacity: index === 0 ? 1 : 0,
              }}
            >
              {beat.isHeroTitle ? (
                <>
                  <p className="font-display text-fluid-hero font-bold tracking-wider text-[#fdf8f0] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
                    {beat.title}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-[#150d07]/75 px-4 py-2 font-mono text-xs uppercase tracking-[0.24em] text-amber-300 backdrop-blur-md">
                    <ArrowDown
                      className="h-3.5 w-3.5 animate-bounce"
                      aria-hidden="true"
                    />
                    <span>{beat.subtitle}</span>
                  </p>
                </>
              ) : (
                <p className="rounded-2xl border border-amber-400/20 bg-[#150d07]/50 px-6 py-4 font-display text-fluid-h2 font-bold tracking-wide text-[#fdf8f0] backdrop-blur-sm drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]">
                  {beat.title}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Bottom HUD Controls: Buffer Indicator & Skip Intro Button */}
        <div
          className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 pb-5 sm:px-6 lg:px-10"
          style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
        >
          <div
            ref={statusLabelRef}
            className="pointer-events-none rounded-full border border-amber-500/30 bg-[#150d07]/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-text-muted backdrop-blur-md"
          >
            Scroll to explore
          </div>

          <button
            type="button"
            onClick={handleSkipIntro}
            className="theme-button-secondary inline-flex items-center justify-center gap-1.5 bg-[#150d07]/90 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-accent-highlight backdrop-blur-md transition-colors hover:border-accent-primary active:scale-95"
          >
            <span>Skip intro</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
