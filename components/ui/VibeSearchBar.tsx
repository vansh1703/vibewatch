"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import { MOVIES } from "@/data/movies";
import { VIBE_TAGS } from "@/data/vibeTags";

// Maps natural language keywords → vibe tag IDs
const KEYWORD_MAP: Record<string, string[]> = {
  // Mood words
  "dark": ["dark", "eerie"],
  "scary": ["eerie", "tense", "dark"],
  "horror": ["eerie", "dark", "tense"],
  "happy": ["hopeful", "euphoric", "cozy"],
  "sad": ["melancholic", "slow-burn", "contemplative"],
  "intense": ["tense", "fast-paced", "chaotic"],
  "chill": ["cozy", "slow-burn", "nostalgic"],
  "relax": ["cozy", "background", "nostalgic"],
  "slow": ["slow-burn", "contemplative", "melancholic"],
  "fast": ["fast-paced", "chaotic", "euphoric"],
  "funny": ["chaotic", "euphoric"],
  "emotional": ["melancholic", "hopeful", "identity"],
  "thriller": ["tense", "conspiracy", "fast-paced"],
  "mystery": ["conspiracy", "tense", "slow-burn"],
  "action": ["fast-paced", "chaotic", "survival"],
  "romantic": ["romance", "slow-burn", "europe"],
  "love": ["romance", "melancholic", "date-night"],
  "philosophical": ["contemplative", "mind-bending", "identity"],
  "weird": ["mind-bending", "chaotic", "eerie"],
  "trippy": ["mind-bending", "eerie", "neon"],
  "nostalgic": ["nostalgic", "vintage", "cozy"],
  "rainy": ["rainy", "melancholic", "cozy"],
  "cozy": ["cozy", "nostalgic", "slow-burn"],
  "suspense": ["tense", "conspiracy", "slow-burn"],
  "psychological": ["mind-bending", "tense", "identity"],
  "crime": ["conspiracy", "tense", "urban"],
  "fantasy": ["magical", "lush", "royal"],
  "magical": ["magical", "lush", "dark-academia"],
  "wizard": ["magical", "dark-academia", "royal"],
  "magic": ["magical", "dark-academia", "lush"],
  "spy": ["spy", "conspiracy", "fast-paced"],
  "heist": ["heist", "chaotic", "conspiracy"],
  "royal": ["royal", "europe", "period"],
  "historical": ["period", "royal", "europe"],
  "war": ["survival", "dark", "period"],
  "apocalyptic": ["survival", "dark", "chaotic"],
  "survival": ["survival", "wilderness", "tense"],
  "nature": ["wilderness", "lush", "contemplative"],
  "space": ["future", "contemplative", "mind-bending"],
  "futuristic": ["future", "neon", "mind-bending"],
  "cyberpunk": ["neon", "future", "dark"],
  "europe": ["europe", "rainy", "dark-academia"],
  "british": ["europe", "royal", "dark-academia"],
  "korean": ["dark", "tense", "contemplative"],
  "anime": ["magical", "lush", "euphoric"],
  "documentary": ["contemplative", "minimalist"],
  "binge": ["binge-worthy", "fast-paced", "chaotic"],
  "gripping": ["binge-worthy", "tense", "slow-burn"],
  "mind": ["mind-bending", "contemplative", "identity"],
  "twist": ["mind-bending", "conspiracy", "tense"],
  "revenge": ["revenge", "dark", "tense"],
  "friendship": ["friendship", "hopeful", "cozy"],
  "family": ["friendship", "hopeful", "cozy"],
  "lonely": ["solo", "melancholic", "contemplative"],
  "alone": ["solo", "melancholic", "contemplative"],
  "night": ["dark", "neon", "solo"],
  "dark academia": ["dark-academia", "europe", "period"],
  "academia": ["dark-academia", "europe", "contemplative"],
};

// Finds vibe tags from free text
function textToVibes(text: string): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();

  // Check multi-word phrases first
  for (const [kw, vibes] of Object.entries(KEYWORD_MAP)) {
    if (lower.includes(kw)) vibes.forEach((v) => found.add(v));
  }

  // Also check if it matches a vibe tag label directly
  VIBE_TAGS.forEach((t) => {
    if (lower.includes(t.label.toLowerCase()) || lower.includes(t.id)) {
      found.add(t.id);
    }
  });

  return [...found].slice(0, 8);
}

// Finds movies by title for "similar to" suggestions
function findMovieSuggestions(text: string) {
  const q = text.toLowerCase().trim();
  if (q.length < 2) return [];
  return MOVIES.filter((m) => m.title.toLowerCase().includes(q)).slice(0, 4);
}

const PLACEHOLDER_EXAMPLES = [
  "something dark and rainy like Blade Runner...",
  "a cozy fantasy with magic and friendship...",
  "intense spy thriller with twists...",
  "slow burn psychological drama...",
  "something like Harry Potter but darker...",
  "mind-bending sci-fi that makes me think...",
];

export default function VibeSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState(PLACEHOLDER_EXAMPLES[0]);
  const [focused, setFocused] = useState(false);
  const [movieSuggestions, setMovieSuggestions] = useState<typeof MOVIES>([]);
  const [vibePreview, setVibePreview] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Cycle placeholders
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % PLACEHOLDER_EXAMPLES.length;
      setPlaceholder(PLACEHOLDER_EXAMPLES[i]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (query.length >= 2) {
      setMovieSuggestions(findMovieSuggestions(query));
      setVibePreview(textToVibes(query));
    } else {
      setMovieSuggestions([]);
      setVibePreview([]);
    }
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (q = query) => {
    if (!q.trim()) return;
    // Check if it's a movie title match
    const exact = MOVIES.find((m) => m.title.toLowerCase() === q.toLowerCase());
    if (exact) {
      router.push(`/discover?ref=${exact.id}`);
      return;
    }
    const vibes = textToVibes(q);
    if (vibes.length > 0) {
      router.push(`/discover?vibes=${vibes.join(",")}`);
    } else {
      router.push(`/discover`);
    }
  };

  const handleMovieSelect = (id: string) => {
    router.push(`/discover?ref=${id}`);
  };

  const showDropdown = focused && query.length >= 2 && (movieSuggestions.length > 0 || vibePreview.length > 0);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Main input */}
      <div className="relative flex items-center rounded-2xl overflow-hidden transition-all duration-300"
        style={{
          background: "var(--panel2)",
          border: `1px solid ${focused ? "rgba(167,139,250,0.5)" : "var(--border)"}`,
          boxShadow: focused ? "0 0 0 3px rgba(167,139,250,0.08), 0 20px 60px rgba(0,0,0,0.4)" : "0 8px 32px rgba(0,0,0,0.3)",
        }}>
        <div className="pl-5 pr-2 flex-shrink-0">
          <Search size={18} style={{ color: focused ? "var(--glow)" : "var(--dim)" }}
            className="transition-colors duration-200" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder={placeholder}
          className="flex-1 py-4 px-2 text-base bg-transparent outline-none transition-all"
          style={{ color: "var(--white)", caretColor: "var(--glow)" }}
        />
        <button
          onClick={() => handleSearch()}
          className="m-2 px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
            color: "white",
            boxShadow: "0 0 20px rgba(124,58,237,0.3)",
          }}>
          <Sparkles size={14} />
          <span className="hidden sm:inline">Search vibes</span>
          <ArrowRight size={14} className="sm:hidden" />
        </button>
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute top-full mt-2 w-full rounded-2xl overflow-hidden z-50"
          style={{ background: "var(--panel2)", border: "1px solid var(--border)", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>

          {/* Movie title matches */}
          {movieSuggestions.length > 0 && (
            <div>
              <div className="px-4 pt-3 pb-1.5">
                <span className="section-label">similar to</span>
              </div>
              {movieSuggestions.map((movie, i) => (
                <button key={movie.id}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted"
                  style={{ borderTop: i > 0 ? "1px solid var(--border)" : "none" }}
                  onClick={() => handleMovieSelect(movie.id)}>
                  <span className="text-xl flex-shrink-0">{movie.type === "series" ? "📺" : "🎬"}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: "var(--white)" }}>{movie.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--ghost)" }}>
                      {movie.year} · find similar vibes
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: "var(--dim)", flexShrink: 0 }} />
                </button>
              ))}
            </div>
          )}

          {/* Vibe tag preview */}
          {vibePreview.length > 0 && (
            <div className="px-4 py-3" style={{ borderTop: movieSuggestions.length > 0 ? "1px solid var(--border)" : "none" }}>
              <div className="section-label mb-2.5">detected vibes</div>
              <div className="flex flex-wrap gap-2 mb-3">
                {vibePreview.map((id) => {
                  const tag = VIBE_TAGS.find((t) => t.id === id);
                  if (!tag) return null;
                  return (
                    <span key={id} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{ background: tag.color + "18", color: tag.color, border: `1px solid ${tag.color}40` }}>
                      {tag.emoji} {tag.label}
                    </span>
                  );
                })}
              </div>
              <button
                onClick={() => handleSearch()}
                className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(79,70,229,0.3))", color: "var(--glow)", border: "1px solid rgba(167,139,250,0.2)" }}>
                Search with these vibes →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}