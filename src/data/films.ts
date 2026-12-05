import type { FilmItem } from "./types";

/**
 * AI FILMS DATA
 * Clicking any film card opens the built-in Video Modal using `videoSrc`.
 * Set status to "released" and add `watchUrl` once published externally.
 */
export const films: FilmItem[] = [
  {
    id: "last-over-under-lights",
    title: "Last Over Under Lights",
    genre: "Sports Drama",
    duration: "00:08 (Teaser)",
    year: "2026",
    status: "coming-soon",
    logline:
      "[Teaser Cut] Entering the rain-soaked night stadium toward a crimson cricket ball lit by twin floodlights.",
    tools: ["Veo", "Kling AI", "Sound Design", "DaVinci Resolve"],
    videoSrc: "/videos/Cricket_ball_on_wet_pitch_dc401d01_1080p.mp4",
    thumbnailAlt: "Cricket stadium floodlight AI film teaser frame",
  },
  {
    id: "iron-before-dawn",
    title: "Stadium to Cinema",
    genre: "Visual Morph",
    duration: "00:07 (Teaser)",
    year: "2026",
    status: "coming-soon",
    logline:
      "[Teaser Cut] A wet leather cricket ball morphs seamlessly into a golden twin-reel vintage cinema camera.",
    tools: ["Veo", "Runway Gen-3", "Color Grading", "Premiere Pro"],
    videoSrc:
      "/videos/Cricket_ball_transforming_into_f…_91591d48_t0-6.9_1080p.mp4",
    thumbnailAlt: "Cricket ball transforming into film camera frame",
  },
  {
    id: "frames-in-the-rain",
    title: "Discipline Builds the Story",
    genre: "Cinematic Short",
    duration: "00:08 (Teaser)",
    year: "2026",
    status: "coming-soon",
    logline:
      "[Teaser Cut] Camera glide through the night pitch connecting cricket, gym iron, and the glowing film lens.",
    tools: ["Veo", "ComfyUI", "ElevenLabs", "After Effects"],
    videoSrc:
      "/videos/Camera_gliding_through_cricket_s…_7cd9c351_1080p.mp4",
    thumbnailAlt: "Night stadium camera glide through dumbbells and cinema lens",
  },
];
