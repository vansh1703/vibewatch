"use client";

import { VibeTag } from "@/types";
import { cn } from "@/lib/utils";

interface VibeChipProps {
  tag: VibeTag;
  selected?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  showEmoji?: boolean;
}

export default function VibeChip({
  tag,
  selected = false,
  onClick,
  size = "md",
  showEmoji = true,
}: VibeChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "vibe-chip",
        selected && "active",
        size === "sm" && "text-xs px-3 py-1",
        size === "lg" && "text-base px-5 py-2.5"
      )}
      style={
        selected
          ? {
              borderColor: tag.color + "80",
              backgroundColor: tag.color + "18",
              boxShadow: `0 0 12px ${tag.color}30`,
            }
          : {}
      }
    >
      {showEmoji && (
        <span className="text-sm leading-none">{tag.emoji}</span>
      )}
      <span>{tag.label}</span>
    </button>
  );
}