"use client";

import { useState } from "react";
import { MatchResult, Movie } from "@/types";
import MovieCard from "@/components/ui/MovieCard";
import MovieModal from "@/components/ui/MovieModal";
import { MOVIE_BY_ID } from "@/data/movies";

interface ResultsGridProps {
  results: MatchResult[];
  title?: string;
  emptyMessage?: string;
}

export default function ResultsGrid({ results, title, emptyMessage }: ResultsGridProps) {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  if (results.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🔮</div>
        <p className="text-lg font-display italic" style={{ color: "var(--ghost)" }}>
          {emptyMessage ?? "No vibes matched. Try different combinations."}
        </p>
      </div>
    );
  }

  return (
    <>
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-semibold" style={{ color: "var(--white)" }}>
            {title}
          </h2>
          <span className="text-sm font-mono" style={{ color: "var(--ghost)" }}>
            {results.length} found
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 stagger-children">
        {results.map((result) => (
          <MovieCard
            key={result.movie.id}
            result={result}
            onClick={() => setSelectedMovie(result.movie)}
          />
        ))}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onMovieClick={(m) => setSelectedMovie(m)}
        />
      )}
    </>
  );
}