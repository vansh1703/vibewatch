"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Movie } from "@/types";
import { VIBE_BY_ID } from "@/data/vibeTags";
import { findSimilar } from "@/lib/matching";
import { formatRuntime, getRatingColor } from "@/lib/utils";
import { X, Star, Clock, Tv, Play } from "lucide-react";
import MovieCard from "./MovieCard";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
  onMovieClick?: (movie: Movie) => void;
}

export default function MovieModal({ movie, onClose, onMovieClick }: MovieModalProps) {
  const [mounted, setMounted] = useState(false);
  const similar = findSimilar(movie.id, 4);
  const ratingColor = getRatingColor(movie.rating);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: "rgba(4,4,8,0.85)", backdropFilter: "blur(12px)" }}
      onClick={onClose}
    >
      <div
        className={`relative w-full sm:max-w-3xl max-h-[95vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl transition-all duration-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full transition-colors"
          style={{ background: "rgba(4,4,8,0.7)", color: "var(--silver)" }}
        >
          <X size={18} />
        </button>

        {/* Backdrop / Poster hero */}
        <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-3xl sm:rounded-t-3xl">
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            className="object-cover scale-110"
            style={{ filter: "brightness(0.4) blur(2px)" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 30%, var(--surface))" }} />

          {/* Poster + info overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex gap-5 items-end">
            <div className="relative w-24 h-36 rounded-xl overflow-hidden flex-shrink-0 shadow-2xl"
              style={{ border: "2px solid var(--border)" }}>
              <Image src={movie.poster} alt={movie.title} fill className="object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono px-2 py-1 rounded-md"
                  style={{ background: "var(--muted)", color: "var(--ghost)" }}>
                  {movie.type === "series" ? <Tv size={10} className="inline mr-1" /> : "🎬 "}
                  {movie.type}
                </span>
                <span className="text-xs font-mono"
                  style={{ color: "var(--ghost)" }}>{movie.year}</span>
              </div>
              <h2 className="font-display text-2xl font-bold leading-tight mb-2"
                style={{ color: "var(--white)" }}>
                {movie.title}
              </h2>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 font-mono"
                  style={{ color: ratingColor }}>
                  <Star size={12} fill={ratingColor} />
                  {movie.rating.toFixed(1)}
                </span>
                {movie.runtime && (
                  <span className="flex items-center gap-1"
                    style={{ color: "var(--ghost)" }}>
                    <Clock size={12} />
                    {formatRuntime(movie.runtime, movie.type)}
                  </span>
                )}
                {movie.language && (
                  <span style={{ color: "var(--ghost)" }}>{movie.language}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Synopsis */}
          <div>
            <p className="leading-relaxed" style={{ color: "var(--silver)" }}>
              {movie.synopsis}
            </p>
          </div>

          {/* Director / Cast */}
          {(movie.director || movie.cast.length > 0) && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              {movie.director && (
                <div>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--dim)" }}>Director</div>
                  <div style={{ color: "var(--bright)" }}>{movie.director}</div>
                </div>
              )}
              {movie.cast.length > 0 && (
                <div>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--dim)" }}>Cast</div>
                  <div style={{ color: "var(--bright)" }}>{movie.cast.slice(0, 3).join(", ")}</div>
                </div>
              )}
            </div>
          )}

          {/* Vibe Tags */}
          <div>
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--dim)" }}>Vibes</div>
            <div className="flex flex-wrap gap-2">
              {movie.vibeTags.map((tagId) => {
                const tag = VIBE_BY_ID[tagId];
                if (!tag) return null;
                return (
                  <span key={tagId} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm"
                    style={{
                      background: tag.color + "18",
                      color: tag.color,
                      border: `1px solid ${tag.color}40`,
                    }}>
                    {tag.emoji} {tag.label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Streaming */}
          {movie.streamingOn && movie.streamingOn.length > 0 && (
            <div>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--dim)" }}>Available on</div>
              <div className="flex flex-wrap gap-2">
                {movie.streamingOn.map((platform) => (
                  <span key={platform}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium"
                    style={{ background: "var(--panel)", color: "var(--bright)", border: "1px solid var(--border)" }}>
                    <Play size={12} />
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Similar */}
          {similar.length > 0 && (
            <div>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--dim)" }}>Similar Vibes</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {similar.map((r) => (
                  <MovieCard
                    key={r.movie.id}
                    result={r}
                    onClick={() => onMovieClick?.(r.movie)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}