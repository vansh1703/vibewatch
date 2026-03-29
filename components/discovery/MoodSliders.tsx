"use client";

import { useState } from "react";

export interface SliderState {
  darkness: number;   // 0=light, 100=dark
  pacing: number;     // 0=slow, 100=fast
  reality: number;    // 0=fantasy, 100=realistic
  social: number;     // 0=solo, 100=group
}

// Maps slider values to vibe tag IDs
export function slidersToVibes(sliders: SliderState): string[] {
  const vibes: string[] = [];

  if (sliders.darkness >= 65) vibes.push("dark", "eerie");
  else if (sliders.darkness <= 35) vibes.push("hopeful", "cozy");
  else vibes.push("melancholic");

  if (sliders.pacing >= 65) vibes.push("fast-paced", "chaotic");
  else if (sliders.pacing <= 35) vibes.push("slow-burn", "contemplative");

  if (sliders.reality >= 65) vibes.push("urban", "brutalist");
  else if (sliders.reality <= 35) vibes.push("magical", "lush");

  if (sliders.social <= 35) vibes.push("solo");
  else if (sliders.social >= 65) vibes.push("group");

  return [...new Set(vibes)];
}

const SLIDERS: {
  key: keyof SliderState;
  leftLabel: string;
  rightLabel: string;
  leftEmoji: string;
  rightEmoji: string;
  leftColor: string;
  rightColor: string;
}[] = [
  { key: "darkness", leftLabel: "Light", rightLabel: "Dark", leftEmoji: "☀️", rightEmoji: "🌑", leftColor: "#f59e0b", rightColor: "#6366f1" },
  { key: "pacing", leftLabel: "Slow", rightLabel: "Fast", leftEmoji: "🕯", rightEmoji: "⚡", leftColor: "#78350f", rightColor: "#0ea5e9" },
  { key: "reality", leftLabel: "Fantasy", rightLabel: "Realistic", leftEmoji: "🪄", rightEmoji: "🏙", leftColor: "#7c3aed", rightColor: "#059669" },
  { key: "social", leftLabel: "Solo", rightLabel: "Group", leftEmoji: "🌙", rightEmoji: "👥", leftColor: "#4f46e5", rightColor: "#d97706" },
];

interface MoodSlidersProps {
  onChange: (vibes: string[]) => void;
}

export default function MoodSliders({ onChange }: MoodSlidersProps) {
  const [sliders, setSliders] = useState<SliderState>({
    darkness: 50,
    pacing: 50,
    reality: 50,
    social: 50,
  });

  const handleChange = (key: keyof SliderState, value: number) => {
    const next = { ...sliders, [key]: value };
    setSliders(next);
    onChange(slidersToVibes(next));
  };

  return (
    <div className="space-y-5">
      {SLIDERS.map((s) => {
        const val = sliders[s.key];
        // Interpolate thumb color between left and right
        const pct = val / 100;
        const thumbColor = val < 40 ? s.leftColor : val > 60 ? s.rightColor : "#a78bfa";

        return (
          <div key={s.key}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium flex items-center gap-1.5" style={{ color: val < 50 ? s.leftColor : "var(--ghost)" }}>
                <span>{s.leftEmoji}</span>
                {s.leftLabel}
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-md" style={{ background: "var(--muted)", color: "var(--ghost)" }}>
                {val === 50 ? "balanced" : val < 50 ? `${s.leftLabel.toLowerCase()} ${Math.round((50 - val) * 2)}%` : `${s.rightLabel.toLowerCase()} ${Math.round((val - 50) * 2)}%`}
              </span>
              <span className="text-xs font-medium flex items-center gap-1.5" style={{ color: val > 50 ? s.rightColor : "var(--ghost)" }}>
                {s.rightLabel}
                <span>{s.rightEmoji}</span>
              </span>
            </div>

            {/* Custom range slider */}
            <div className="relative h-6 flex items-center">
              <div className="absolute inset-x-0 h-1.5 rounded-full" style={{ background: "var(--muted)" }} />
              {/* Filled track */}
              <div
                className="absolute h-1.5 rounded-full transition-all duration-150"
                style={{
                  left: val < 50 ? `${val}%` : "50%",
                  right: val < 50 ? "50%" : `${100 - val}%`,
                  background: thumbColor,
                  opacity: 0.6,
                }}
              />
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                onChange={(e) => handleChange(s.key, Number(e.target.value))}
                className="absolute inset-0 w-full opacity-0 cursor-pointer h-6"
                style={{ zIndex: 10 }}
              />
              {/* Thumb visual */}
              <div
                className="absolute w-5 h-5 rounded-full border-2 transition-all duration-150 pointer-events-none"
                style={{
                  left: `calc(${val}% - 10px)`,
                  background: thumbColor,
                  borderColor: "var(--void)",
                  boxShadow: `0 0 10px ${thumbColor}60`,
                }}
              />
            </div>
          </div>
        );
      })}

      <div className="flex justify-center pt-1">
        <button
          onClick={() => {
            const reset = { darkness: 50, pacing: 50, reality: 50, social: 50 };
            setSliders(reset);
            onChange([]);
          }}
          className="text-xs px-3 py-1.5 rounded-lg transition-colors"
          style={{ background: "var(--panel)", border: "1px solid var(--border)", color: "var(--dim)" }}
        >
          Reset sliders
        </button>
      </div>
    </div>
  );
}