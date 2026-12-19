"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const MorphingArtifactCanvas = dynamic(
  () =>
    import("./MorphingArtifactCanvas").then(
      (mod) => mod.MorphingArtifactCanvas
    ),
  { ssr: false }
);

export function MorphingArtifactLoader() {
  const [load3D, setLoad3D] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const checkAndLoad = () => {
      if (window.scrollY > window.innerHeight * 0.35 || window.location.hash) {
        setLoad3D(true);
        window.removeEventListener("scroll", checkAndLoad);
        window.removeEventListener("hashchange", checkAndLoad);
      }
    };

    checkAndLoad();
    window.addEventListener("scroll", checkAndLoad, { passive: true });
    window.addEventListener("hashchange", checkAndLoad, { passive: true });

    return () => {
      window.removeEventListener("scroll", checkAndLoad);
      window.removeEventListener("hashchange", checkAndLoad);
    };
  }, []);

  if (!load3D) return null;
  return <MorphingArtifactCanvas />;
}
