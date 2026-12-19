"use client";

export function Footer() {
  return (
    <footer
      className="relative z-10 mt-auto border-t border-white/10 bg-[#150d07]/85 backdrop-blur-md"
      style={{ paddingBottom: "calc(4rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display font-bold tracking-wide text-text-primary">
            Adarsh Rath
          </p>
          <p className="font-mono text-xs text-text-muted">
            Interactive 3D Liquid Artifact · Next.js &amp; Three.js
          </p>
        </div>

        <p className="font-mono text-xs text-text-muted">
          © 2026 Adarsh Rath. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
