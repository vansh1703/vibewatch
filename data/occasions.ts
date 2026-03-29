import { Occasion } from "@/types";

export const OCCASIONS: Occasion[] = [
  {
    id: "weekend",
    label: "Weekend Chill",
    emoji: "🍿",
    description: "Relaxed, no pressure viewing",
    vibeTagIds: ["cozy", "hopeful", "nostalgic", "binge-worthy", "weekend"],
  },
  {
    id: "date-night",
    label: "Date Night",
    emoji: "❤️",
    description: "Something to watch together",
    vibeTagIds: ["romance", "europe", "lush", "slow-burn", "date-night", "hopeful"],
  },
  {
    id: "solo-deep",
    label: "Alone & Thinking",
    emoji: "🌙",
    description: "Introspective solo experience",
    vibeTagIds: ["contemplative", "melancholic", "mind-bending", "slow-burn", "solo", "identity"],
  },
  {
    id: "background",
    label: "Background Watch",
    emoji: "💤",
    description: "Something comforting in the background",
    vibeTagIds: ["cozy", "nostalgic", "minimalist", "background", "weekend"],
  },
  {
    id: "group",
    label: "Group Watch",
    emoji: "👥",
    description: "Fun with friends or family",
    vibeTagIds: ["fast-paced", "chaotic", "euphoric", "heist", "group", "binge-worthy"],
  },
  {
    id: "late-night",
    label: "Late Night",
    emoji: "🌑",
    description: "Dark, immersive, after midnight",
    vibeTagIds: ["dark", "eerie", "tense", "neon", "conspiracy", "solo"],
  },
];