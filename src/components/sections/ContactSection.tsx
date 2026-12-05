"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Send } from "lucide-react";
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
      // Clipboard API may be unavailable on insecure contexts; mailto button remains primary
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-10 sm:py-14"
    >
      <SectionHeader
        headingId="contact-heading"
        eyebrow="09 · Send a Signal"
        eyebrowKey="contactEyebrow"
        title="Contact & Socials"
        subtitle="Open for software collaborations, AI film projects, and creative engineering roles."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Contact Box */}
        <RevealOnScroll className="lg:col-span-5">
          <div className="theme-card flex h-full flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-accent-primary">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
                Direct Inbox
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Have a project idea, freelance opportunity, or AI filmmaking
              collaboration in mind? Reach out directly via email.
            </p>

            <div className="mt-5 rounded-lg border border-border-theme bg-bg-secondary/70 p-3.5">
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
              className="theme-button-secondary inline-flex flex-1 items-center justify-center gap-2 px-4 py-3 text-sm font-semibold transition-colors hover:border-accent-primary active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent-primary" aria-hidden="true" />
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

        {/* Social Links Grid */}
        <RevealOnScroll delay={0.08} className="lg:col-span-7">
          <div className="theme-card h-full p-6 sm:p-8">
          <h3 className="font-display text-fluid-h3 font-bold text-text-primary">
            Social Channels
          </h3>
          <p className="mt-2 text-sm text-text-secondary">
            Follow builds, code repositories, AI films, and virtual creator
            reels across platforms.
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {profile.socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center justify-between gap-3 rounded-lg border border-border-theme bg-bg-secondary/60 px-4 py-3 transition-colors hover:border-accent-primary hover:bg-bg-surface-alt"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-theme bg-bg-surface text-accent-primary">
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
                  <ExternalLink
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
  );
}
