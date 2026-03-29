"use client";

import { useState } from "react";
import { VIBE_TAGS, VIBES_BY_CATEGORY } from "@/data/vibeTags";
import VibeChip from "@/components/ui/VibeChip";
import { VibeCategory } from "@/types";
import { ChevronDown } from "lucide-react";

const CATEGORY_LABELS: Record<VibeCategory, { label: string; emoji: string }> = {
  mood: { label: "Mood", emoji: "🎭" },
  aesthetic: { label: "Aesthetic", emoji: "🎨" },
  setting: { label: "Setting", emoji: "🗺" },
  theme: { label: "Theme", emoji: "📖" },
  pacing: { label: "Pacing", emoji: "⏱" },
  occasion: { label: "Occasion", emoji: "🌙" },
};

const CATEGORIES: VibeCategory[] = ["mood", "aesthetic", "setting", "theme", "pacing", "occasion"];

interface VibeSelectorProps {
  selected: string[];
  onChange: (selected: string[]) => void;
  maxSelections?: number;
}

export default function VibeSelector({ selected, onChange, maxSelections = 8 }: VibeSelectorProps) {
  const [expandedCats, setExpandedCats] = useState<Set<VibeCategory>>(
    new Set(["mood", "aesthetic"])
  );

  const toggle = (tagId: string) => {
    if (selected.includes(tagId)) {
      onChange(selected.filter((id) => id !== tagId));
    } else if (selected.length < maxSelections) {
      onChange([...selected, tagId]);
    }
  };

  const toggleCategory = (cat: VibeCategory) => {
    setExpandedCats((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {/* Selection counter */}
      {selected.length > 0 && (
        <div className="flex items-center justify-between">
          <span className="text-sm" style={{ color: "var(--ghost)" }}>
            {selected.length} vibe{selected.length !== 1 ? "s" : ""} selected
          </span>
          <button
            onClick={() => onChange([])}
            className="text-xs px-3 py-1 rounded-lg transition-colors"
            style={{ color: "var(--dim)", background: "var(--panel)", border: "1px solid var(--border)" }}
          >
            Clear all
          </button>
        </div>
      )}

      {/* Selected vibes preview */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2 p-3 rounded-xl"
          style={{ background: "rgba(167,139,250,0.05)", border: "1px solid rgba(167,139,250,0.15)" }}>
          {selected.map((id) => {
            const tag = VIBE_TAGS.find((t) => t.id === id);
            if (!tag) return null;
            return (
              <VibeChip
                key={id}
                tag={tag}
                selected
                onClick={() => toggle(id)}
                size="sm"
              />
            );
          })}
        </div>
      )}

      {/* Category sections */}
      {CATEGORIES.map((cat) => {
        const tags = VIBES_BY_CATEGORY[cat] || [];
        const info = CATEGORY_LABELS[cat];
        const isOpen = expandedCats.has(cat);

        return (
          <div key={cat} className="rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border)", background: "var(--panel)" }}>
            {/* Category header */}
            <button
              className="w-full flex items-center justify-between px-4 py-3 transition-colors"
              style={{ color: "var(--bright)" }}
              onClick={() => toggleCategory(cat)}
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <span>{info.emoji}</span>
                <span>{info.label}</span>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "var(--muted)", color: "var(--ghost)" }}>
                  {tags.filter((t) => selected.includes(t.id)).length}/{tags.length}
                </span>
              </span>
              <ChevronDown
                size={16}
                className="transition-transform duration-300"
                style={{
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  color: "var(--dim)",
                }}
              />
            </button>

            {/* Tags */}
            {isOpen && (
              <div className="px-4 pb-4 flex flex-wrap gap-2 border-t"
                style={{ borderColor: "var(--border)" }}>
                <div className="h-3" />
                {tags.map((tag) => (
                  <VibeChip
                    key={tag.id}
                    tag={tag}
                    selected={selected.includes(tag.id)}
                    onClick={() => toggle(tag.id)}
                    size="md"
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}