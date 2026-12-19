"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CornerDownLeft, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { films } from "@/data/films";
import { achievements } from "@/data/achievements";

interface AnswerPayload {
  text: string;
  actionLabel?: string;
  actionHref?: string;
  download?: boolean;
}

const SUGGESTIONS = [
  "What projects have you built?",
  "Tell me about your AI films",
  "What is your tech stack?",
  "How can I contact you?",
];

function resolveAnswer(rawQuery: string): AnswerPayload {
  const q = rawQuery.toLowerCase().trim();

  if (q.includes("film") || q.includes("cinema") || q.includes("video") || q.includes("movie")) {
    return {
      text: `Adarsh is producing ${films.length} AI cinema pieces (${films
        .map((f) => f.title)
        .join(", ")}). You can watch all teaser cuts inside the built-in cinema modal.`,
      actionLabel: "Open AI Films",
      actionHref: "#films",
    };
  }

  if (q.includes("reel") || q.includes("influencer") || q.includes("short") || q.includes("instagram")) {
    return {
      text: "AI Influencer Reels combine consistent virtual personas with short-form pacing for Instagram Reels and YouTube Shorts.",
      actionLabel: "View Reels",
      actionHref: "#reels",
    };
  }

  if (q.includes("project") || q.includes("github") || q.includes("repo") || q.includes("build") || q.includes("code")) {
    return {
      text: `Featured builds include ${projects
        .slice(0, 3)
        .map((p) => p.title)
        .join(", ")}. Tap any project row below to expand its architecture and GitHub link.`,
      actionLabel: "Jump to Projects",
      actionHref: "#projects",
    };
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("know")) {
    return {
      text: `Core stack: ${profile.skills.map((s) => s.name).join(" · ")}.`,
      actionLabel: "Inspect Skills",
      actionHref: "#about",
    };
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("pdf") || q.includes("hire")) {
    return {
      text: `${profile.availability}. You can download Adarsh Rath's resume PDF directly below.`,
      actionLabel: "Download Resume PDF",
      actionHref: profile.resumeUrl,
      download: true,
    };
  }

  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("social")) {
    return {
      text: `Reach Adarsh directly at ${profile.email} or connect on GitHub, LinkedIn, YouTube, Instagram, and X.`,
      actionLabel: "Open Contact",
      actionHref: "#contact",
    };
  }

  if (q.includes("achieve") || q.includes("timeline") || q.includes("cricket") || q.includes("gym") || q.includes("edu")) {
    return {
      text: `Latest milestone: "${achievements[0]?.title}". Explore the full timeline, education, and certifications below.`,
      actionLabel: "View Timeline",
      actionHref: "#achievements",
    };
  }

  return {
    text: `${profile.name} is a ${profile.role}. Ask about projects, AI films, reels, tech stack, resume, or contact info.`,
    actionLabel: "Explore About",
    actionHref: "#about",
  };
}

export function AskAdarshPrompt() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<AnswerPayload | null>(null);

  const runQuery = (text: string) => {
    if (!text.trim()) return;
    setQuery(text);
    setAnswer(resolveAnswer(text));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runQuery(query);
  };

  return (
    <div className="mt-7 max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="group flex min-h-[52px] items-center gap-2 rounded-xl border border-amber-500/30 bg-[#1c120b]/80 px-4 py-2 backdrop-blur-md transition-colors focus-within:border-amber-400/75"
      >
        <span className="shrink-0 font-mono text-xs font-semibold text-amber-400 sm:text-sm">
          adarsh.dev ~ $
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ask me anything..."
          aria-label="Ask a question about Adarsh Rath's portfolio"
          className="min-w-0 flex-1 bg-transparent font-mono text-xs text-text-primary placeholder:text-text-muted focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          aria-label="Submit question"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-amber-500/15 hover:text-amber-300"
        >
          <CornerDownLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      {/* Clickable starter prompts for instant 1-tap exploration */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        {SUGGESTIONS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => runQuery(item)}
            className="min-h-[34px] rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-text-muted transition-colors hover:border-amber-400/45 hover:text-amber-200"
          >
            {item}
          </button>
        ))}
      </div>

      {answer && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 rounded-xl border border-amber-500/25 bg-[#19100a]/90 px-4 py-3.5 text-sm text-text-secondary backdrop-blur-md"
        >
          <div className="flex items-start gap-2.5">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="leading-relaxed text-text-primary">{answer.text}</p>
              {answer.actionHref && answer.actionLabel && (
                <a
                  href={answer.actionHref}
                  download={answer.download ? "Adarsh-Rath-Resume.pdf" : undefined}
                  className="mt-2 inline-flex min-h-[36px] items-center gap-1 font-mono text-xs font-semibold text-amber-300 hover:underline"
                >
                  <span>{answer.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
