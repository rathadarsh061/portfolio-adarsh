"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XSocialIcon,
  YouTubeIcon,
} from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import type { SocialLink } from "@/data/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SpatialObserver } from "@/components/spatial/SpatialObserver";
import { SectionHeader } from "./SectionHeader";

function SocialIcon({ platform }: { platform: SocialLink["platform"] }) {
  if (platform === "GitHub") return <GitHubIcon className="h-5 w-5" />;
  if (platform === "LinkedIn") return <LinkedInIcon className="h-5 w-5" />;
  if (platform === "YouTube") return <YouTubeIcon className="h-5 w-5" />;
  if (platform === "Instagram") return <InstagramIcon className="h-5 w-5" />;
  return <XSocialIcon className="h-5 w-5" />;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable; mailto link remains primary
    }
  };

  return (
    <SpatialObserver sectionId="contact">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-12 sm:py-16"
      >
        <SectionHeader
          headingId="contact-heading"
          command="ping adarsh"
          title="Contact & Socials"
          subtitle="Open for software engineering, AI film projects, and creative builds."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact */}
          <RevealOnScroll className="lg:col-span-5">
            <div className="theme-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-400"
                  />
                  <span>reachable · opening channel</span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-amber-300">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
                    Direct Inbox
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  Have a project idea, freelance opportunity, or AI filmmaking
                  collaboration? Reach out directly via email.
                </p>

                <div className="mt-5 rounded-lg border border-white/10 bg-[#150d07]/80 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Email Address
                  </p>
                  <p className="mt-1 break-all font-mono text-sm font-semibold text-text-primary">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="theme-button-primary inline-flex flex-1 items-center justify-center gap-2 px-4 py-3 text-sm font-semibold transition-transform active:scale-95"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="theme-button-secondary inline-flex flex-1 items-center justify-center gap-2 px-4 py-3 text-sm font-semibold transition-colors hover:border-amber-400 active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-amber-300" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </RevealOnScroll>

          {/* Social Links */}
          <RevealOnScroll delay={0.08} className="lg:col-span-7">
            <div className="theme-card h-full p-6 sm:p-8">
              <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
                Social Channels
              </h3>
              <p className="mt-2 text-sm text-text-secondary">
                Follow code repositories, AI films, and virtual creator reels.
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[56px] items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-amber-400/50 hover:bg-white/[0.05]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-500/30 bg-[#150d07] text-amber-300">
                          <SocialIcon platform={social.platform} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-text-primary">
                            {social.platform}
                          </p>
                          <p className="truncate font-mono text-xs text-text-muted">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </SpatialObserver>
  );
}
