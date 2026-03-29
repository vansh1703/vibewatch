"use client";

import { OCCASIONS } from "@/data/occasions";
import { cn } from "@/lib/utils";

interface OccasionPickerProps {
  selected: string | null;
  onChange: (id: string | null) => void;
}

export default function OccasionPicker({ selected, onChange }: OccasionPickerProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {OCCASIONS.map((occ) => {
        const isSelected = selected === occ.id;
        return (
          <button
            key={occ.id}
            onClick={() => onChange(isSelected ? null : occ.id)}
            className={cn(
              "relative flex flex-col items-start gap-1.5 p-4 rounded-2xl text-left transition-all duration-200",
              "border hover:-translate-y-0.5"
            )}
            style={{
              background: isSelected ? "rgba(167,139,250,0.1)" : "var(--panel)",
              borderColor: isSelected ? "rgba(167,139,250,0.5)" : "var(--border)",
              boxShadow: isSelected ? "0 0 16px rgba(167,139,250,0.15)" : "none",
            }}
          >
            <span className="text-2xl">{occ.emoji}</span>
            <span className="text-sm font-semibold" style={{ color: isSelected ? "var(--white)" : "var(--bright)" }}>
              {occ.label}
            </span>
            <span className="text-xs leading-snug" style={{ color: "var(--ghost)" }}>
              {occ.description}
            </span>
            {isSelected && (
              <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full"
                style={{ background: "var(--glow)" }} />
            )}
          </button>
        );
      })}
    </div>
  );
}