// ─── Vibe Tag ─────────────────────────────────────────────────────────────────
export type VibeCategory =
  | "mood"
  | "aesthetic"
  | "setting"
  | "theme"
  | "pacing"
  | "occasion";

export interface VibeTag {
  id: string;
  label: string;
  emoji: string;
  category: VibeCategory;
  color: string; // tailwind color class or hex
  description?: string;
}

// ─── Movie / Series ───────────────────────────────────────────────────────────
export type ContentType = "movie" | "series";

export interface Movie {
  id: string;
  title: string;
  year: number;
  type: ContentType;
  poster: string;       // URL or local path
  backdrop?: string;
  rating: number;       // 1–10
  runtime?: number;     // minutes (movie) or episodes (series)
  synopsis: string;
  director?: string;
  cast: string[];
  vibeTags: string[];   // array of VibeTag ids
  streamingOn?: string[];
  language: string;
  hidden?: boolean;     // hidden gem flag
  trailerUrl?: string;
}

// ─── Matching ─────────────────────────────────────────────────────────────────
export interface MatchResult {
  movie: Movie;
  score: number;        // 0–100
  matchedTags: string[];
}

// ─── Occasion ─────────────────────────────────────────────────────────────────
export interface Occasion {
  id: string;
  label: string;
  emoji: string;
  description: string;
  vibeTagIds: string[];
}

// ─── UI State ─────────────────────────────────────────────────────────────────
export interface DiscoveryState {
  selectedVibes: string[];
  selectedOccasion: string | null;
  referenceTitle: string;
  results: MatchResult[];
  isLoading: boolean;
  view: "discovery" | "results";
}

// ─── Mood Sliders ─────────────────────────────────────────────────────────────
export interface MoodSlider {
  id: string;
  leftLabel: string;
  rightLabel: string;
  leftVibes: string[];  // vibe tag ids leaning left
  rightVibes: string[]; // vibe tag ids leaning right
  value: number;        // 0–100, 50 = neutral
}