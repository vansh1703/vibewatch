import { VibeTag } from "@/types";

export const VIBE_TAGS: VibeTag[] = [
  // ── Mood ─────────────────────────────────────────────────────────────────
  { id: "dark", label: "Dark", emoji: "🌑", category: "mood", color: "#1e1e2e", description: "Gritty, heavy, unsettling" },
  { id: "hopeful", label: "Hopeful", emoji: "🌤", category: "mood", color: "#f59e0b", description: "Warm, uplifting endings" },
  { id: "melancholic", label: "Melancholic", emoji: "🌧", category: "mood", color: "#6366f1", description: "Bittersweet and emotional" },
  { id: "tense", label: "Tense", emoji: "⚡", category: "mood", color: "#ef4444", description: "Edge-of-seat suspense" },
  { id: "cozy", label: "Cozy", emoji: "☕", category: "mood", color: "#d97706", description: "Warm, comfortable, safe" },
  { id: "eerie", label: "Eerie", emoji: "👁", category: "mood", color: "#7c3aed", description: "Unsettling dread" },
  { id: "euphoric", label: "Euphoric", emoji: "✨", category: "mood", color: "#ec4899", description: "Pure joy and exhilaration" },
  { id: "contemplative", label: "Contemplative", emoji: "🧘", category: "mood", color: "#0891b2", description: "Slow and thought-provoking" },
  { id: "nostalgic", label: "Nostalgic", emoji: "📼", category: "mood", color: "#f97316", description: "Warm memory vibes" },
  { id: "chaotic", label: "Chaotic", emoji: "🌪", category: "mood", color: "#dc2626", description: "Unpredictable and wild" },

  // ── Aesthetic ─────────────────────────────────────────────────────────────
  { id: "rainy", label: "Rainy", emoji: "🌧", category: "aesthetic", color: "#3b82f6", description: "Wet streets, grey skies" },
  { id: "neon", label: "Neon Noir", emoji: "🌆", category: "aesthetic", color: "#a855f7", description: "Cyberpunk city lights" },
  { id: "vintage", label: "Vintage", emoji: "🎞", category: "aesthetic", color: "#92400e", description: "Old film grain feel" },
  { id: "minimalist", label: "Minimalist", emoji: "⬜", category: "aesthetic", color: "#6b7280", description: "Clean, stripped-down" },
  { id: "lush", label: "Lush & Vivid", emoji: "🌿", category: "aesthetic", color: "#059669", description: "Rich, saturated visuals" },
  { id: "dark-academia", label: "Dark Academia", emoji: "📚", category: "aesthetic", color: "#78350f", description: "Gothic libraries, old wood" },
  { id: "royal", label: "Royal", emoji: "🏰", category: "aesthetic", color: "#b45309", description: "Grandeur, palaces, power" },
  { id: "brutalist", label: "Brutalist", emoji: "🏗", category: "aesthetic", color: "#374151", description: "Raw concrete, cold cities" },

  // ── Setting ───────────────────────────────────────────────────────────────
  { id: "europe", label: "European", emoji: "🗼", category: "setting", color: "#2563eb", description: "Old world charm" },
  { id: "small-town", label: "Small Town", emoji: "🏘", category: "setting", color: "#65a30d", description: "Intimate community" },
  { id: "future", label: "Futuristic", emoji: "🚀", category: "setting", color: "#0e7490", description: "Tech-forward worlds" },
  { id: "period", label: "Period Piece", emoji: "🕰", category: "setting", color: "#a16207", description: "Historical eras" },
  { id: "wilderness", label: "Wilderness", emoji: "🌲", category: "setting", color: "#166534", description: "Nature, isolation" },
  { id: "ocean", label: "Oceanic", emoji: "🌊", category: "setting", color: "#0369a1", description: "Sea, islands, depth" },
  { id: "urban", label: "Urban", emoji: "🏙", category: "setting", color: "#4b5563", description: "City life and grit" },

  // ── Theme ─────────────────────────────────────────────────────────────────
  { id: "spy", label: "Spy", emoji: "🕵️", category: "theme", color: "#1e40af", description: "Secret agents, intrigue" },
  { id: "mind-bending", label: "Mind-Bending", emoji: "🧠", category: "theme", color: "#7c3aed", description: "Reality-twisting plots" },
  { id: "revenge", label: "Revenge", emoji: "🔥", category: "theme", color: "#b91c1c", description: "Justice and vengeance" },
  { id: "romance", label: "Romance", emoji: "❤️", category: "theme", color: "#e11d48", description: "Love stories" },
  { id: "survival", label: "Survival", emoji: "🪓", category: "theme", color: "#92400e", description: "Against all odds" },
  { id: "friendship", label: "Friendship", emoji: "🤝", category: "theme", color: "#d97706", description: "Bonds and loyalty" },
  { id: "identity", label: "Identity", emoji: "🪞", category: "theme", color: "#6d28d9", description: "Self-discovery" },
  { id: "conspiracy", label: "Conspiracy", emoji: "🕸", category: "theme", color: "#4b5563", description: "Hidden truths, coverups" },
  { id: "heist", label: "Heist", emoji: "💎", category: "theme", color: "#b45309", description: "The perfect crime" },
  { id: "magical", label: "Magical", emoji: "🪄", category: "theme", color: "#7c3aed", description: "Spells, wonder, fantasy" },

  // ── Pacing ────────────────────────────────────────────────────────────────
  { id: "slow-burn", label: "Slow Burn", emoji: "🕯", category: "pacing", color: "#78350f", description: "Patient, layered reveals" },
  { id: "fast-paced", label: "Fast-Paced", emoji: "💨", category: "pacing", color: "#0ea5e9", description: "Non-stop action" },
  { id: "binge-worthy", label: "Binge-Worthy", emoji: "📺", category: "pacing", color: "#16a34a", description: "Can't stop watching" },

  // ── Occasion ─────────────────────────────────────────────────────────────
  { id: "date-night", label: "Date Night", emoji: "❤️", category: "occasion", color: "#e11d48", description: "Watch with a partner" },
  { id: "solo", label: "Solo Watch", emoji: "🌙", category: "occasion", color: "#6d28d9", description: "Best experienced alone" },
  { id: "weekend", label: "Weekend Chill", emoji: "🍿", category: "occasion", color: "#059669", description: "Relaxed weekend vibes" },
  { id: "background", label: "Background Watch", emoji: "💤", category: "occasion", color: "#6b7280", description: "Comforting background noise" },
  { id: "group", label: "Group Watch", emoji: "👥", category: "occasion", color: "#0284c7", description: "Fun with friends" },
];

export const VIBE_BY_ID = Object.fromEntries(VIBE_TAGS.map((v) => [v.id, v]));

export const VIBES_BY_CATEGORY = VIBE_TAGS.reduce<Record<string, VibeTag[]>>(
  (acc, tag) => {
    if (!acc[tag.category]) acc[tag.category] = [];
    acc[tag.category].push(tag);
    return acc;
  },
  {}
);