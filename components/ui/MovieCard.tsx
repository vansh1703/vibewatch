"use client";

import { useState } from "react";
import { MatchResult } from "@/types";
import { cn, formatRuntime, getRatingColor, truncate } from "@/lib/utils";
import { VIBE_BY_ID } from "@/data/vibeTags";
import { Star, Clock } from "lucide-react";

interface MovieCardProps {
  result: MatchResult;
  onClick?: () => void;
}

// Generates a unique gradient background per movie title
function getPosterGradient(title: string): string {
  const gradients = [
    "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    "linear-gradient(135deg, #1a0533, #3d1c5c, #6b2fa0)",
    "linear-gradient(135deg, #0d1b2a, #1b3a4b, #0e6655)",
    "linear-gradient(135deg, #2d0a0a, #6b1a1a, #c0392b)",
    "linear-gradient(135deg, #0a1628, #1a3a5c, #2e86c1)",
    "linear-gradient(135deg, #1a1a0a, #3d3d0a, #7d6608)",
    "linear-gradient(135deg, #0d2818, #1a5c3a, #0e8044)",
    "linear-gradient(135deg, #2d1b33, #6b1f6b, #a93226)",
  ];
  const index = title.charCodeAt(0) % gradients.length;
  return gradients[index];
}

function getPosterEmoji(type: string, vibeTags: string[]): string {
  if (vibeTags.includes("magical")) return "🪄";
  if (vibeTags.includes("spy")) return "🕵️";
  if (vibeTags.includes("dark")) return "🌑";
  if (vibeTags.includes("romance")) return "❤️";
  if (vibeTags.includes("heist")) return "💎";
  if (vibeTags.includes("survival")) return "🪓";
  if (vibeTags.includes("mind-bending")) return "🧠";
  if (vibeTags.includes("eerie")) return "👁";
  if (type === "series") return "📺";
  return "🎬";
}

export default function MovieCard({ result, onClick }: MovieCardProps) {
  const { movie, score, matchedTags } = result;
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const ratingColor = getRatingColor(movie.rating);
  const scoreColor = score >= 60 ? "#a78bfa" : score >= 35 ? "#34d399" : "#fbbf24";
  const posterGradient = getPosterGradient(movie.title);
  const posterEmoji = getPosterEmoji(movie.type, movie.vibeTags);

  return (
    <div
      className="card-lift glow-border relative rounded-2xl overflow-hidden cursor-pointer group"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: "var(--panel)" }}
    >
      {/* Poster area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "2/3" }}>

        {/* Always-visible gradient fallback (shows while loading or on error) */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
          style={{ background: posterGradient }}
        >
          <span style={{ fontSize: "3rem", lineHeight: 1 }}>{posterEmoji}</span>
          <span
            className="font-display font-semibold text-center px-3 leading-tight"
            style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.65rem", maxWidth: "90%" }}
          >
            {movie.title}
          </span>
        </div>

        {/* Real poster image on top — fades in when loaded */}
        {!imgError && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={movie.poster}
            alt={movie.title}
            onError={() => setImgError(true)}
            onLoad={() => setImgLoaded(true)}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            style={{
              opacity: imgLoaded ? 1 : 0,
              transition: "opacity 0.4s ease, transform 0.5s ease",
            }}
          />
        )}

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span
            className="text-xs font-mono font-medium px-2 py-1 rounded-md"
            style={{ background: "rgba(4,4,8,0.85)", color: "var(--silver)", backdropFilter: "blur(8px)" }}
          >
            {movie.type === "series" ? "📺" : "🎬"} {movie.type}
          </span>
          {score > 0 && (
            <span
              className="text-xs font-mono font-bold px-2 py-1 rounded-md"
              style={{ background: "rgba(4,4,8,0.85)", color: scoreColor, backdropFilter: "blur(8px)" }}
            >
              {score}%
            </span>
          )}
        </div>

        {/* Rating badge bottom-left */}
        <div className="absolute bottom-3 left-3 z-10">
          <span
            className="flex items-center gap-1 text-xs font-mono px-2 py-1 rounded-md"
            style={{ background: "rgba(4,4,8,0.85)", color: ratingColor, backdropFilter: "blur(8px)" }}
          >
            <Star size={10} fill={ratingColor} />
            {movie.rating.toFixed(1)}
          </span>
        </div>

        {/* Hidden gem badge */}
        {movie.hidden && (
          <div className="absolute bottom-3 right-3 z-10">
            <span
              className="text-xs px-2 py-1 rounded-md"
              style={{ background: "rgba(167,139,250,0.2)", color: "var(--glow)", backdropFilter: "blur(8px)" }}
            >
              💎
            </span>
          </div>
        )}

        {/* Hover overlay with synopsis + matched vibes */}
        <div
          className={cn("absolute inset-0 flex flex-col justify-end p-4 z-10 transition-opacity duration-300", hovered ? "opacity-100" : "opacity-0")}
          style={{ background: "linear-gradient(to top, rgba(4,4,8,0.97) 0%, rgba(4,4,8,0.7) 55%, transparent 100%)" }}
        >
          <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--silver)" }}>
            {truncate(movie.synopsis, 90)}
          </p>
          {matchedTags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {matchedTags.slice(0, 4).map((tagId) => {
                const tag = VIBE_BY_ID[tagId];
                if (!tag) return null;
                return (
                  <span
                    key={tagId}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: tag.color + "30", color: tag.color, border: `1px solid ${tag.color}50` }}
                  >
                    {tag.emoji} {tag.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Info row */}
      <div className="p-3">
        <h3
          className="font-display font-semibold text-sm leading-tight mb-1 line-clamp-2"
          style={{ color: "var(--white)" }}
        >
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 text-xs" style={{ color: "var(--ghost)" }}>
          <span>{movie.year}</span>
          {movie.runtime && (
            <>
              <span style={{ color: "var(--muted)" }}>·</span>
              <span className="flex items-center gap-1">
                <Clock size={10} />
                {formatRuntime(movie.runtime, movie.type)}
              </span>
            </>
          )}
        </div>
        {movie.streamingOn && movie.streamingOn.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {movie.streamingOn.slice(0, 2).map((p) => (
              <span key={p} className="text-xs px-1.5 py-0.5 rounded" style={{ background: "var(--muted)", color: "var(--ghost)" }}>
                {p}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}