import { Movie, MatchResult } from "@/types";
import { MOVIES } from "@/data/movies";

/**
 * Score a single movie against a set of selected vibe tag IDs.
 * Returns a score 0–100.
 */
export function scoreMovie(movie: Movie, selectedVibes: string[]): number {
  if (selectedVibes.length === 0) return 0;

  const matchedCount = selectedVibes.filter((v) =>
    movie.vibeTags.includes(v)
  ).length;

  // base score: overlap ratio
  const overlapRatio = matchedCount / selectedVibes.length;

  // coverage bonus: how much of the movie's own tags are covered
  const coverageRatio = matchedCount / movie.vibeTags.length;

  // weighted final score
  const raw = overlapRatio * 70 + coverageRatio * 30;

  return Math.round(raw);
}

/**
 * Get matched tags for a movie
 */
export function getMatchedTags(movie: Movie, selectedVibes: string[]): string[] {
  return selectedVibes.filter((v) => movie.vibeTags.includes(v));
}

/**
 * Main matching function — returns ranked results
 */
export function matchMovies(
  selectedVibes: string[],
  options?: {
    limit?: number;
    minScore?: number;
    contentType?: "movie" | "series" | "all";
    hiddenGemsOnly?: boolean;
  }
): MatchResult[] {
  const { limit = 20, minScore = 15, contentType = "all", hiddenGemsOnly = false } = options ?? {};

  let pool = MOVIES;

  if (contentType !== "all") {
    pool = pool.filter((m) => m.type === contentType);
  }

  if (hiddenGemsOnly) {
    pool = pool.filter((m) => m.hidden === true);
  }

  const results: MatchResult[] = pool
    .map((movie) => ({
      movie,
      score: scoreMovie(movie, selectedVibes),
      matchedTags: getMatchedTags(movie, selectedVibes),
    }))
    .filter((r) => r.score >= minScore)
    .sort((a, b) => {
      // primary: score
      if (b.score !== a.score) return b.score - a.score;
      // secondary: rating
      return b.movie.rating - a.movie.rating;
    })
    .slice(0, limit);

  return results;
}

/**
 * Find similar content based on a reference movie's vibe tags
 */
export function findSimilar(referenceId: string, limit = 8): MatchResult[] {
  const reference = MOVIES.find((m) => m.id === referenceId);
  if (!reference) return [];

  return matchMovies(reference.vibeTags, { limit: limit + 1, minScore: 10 })
    .filter((r) => r.movie.id !== referenceId)
    .slice(0, limit);
}

/**
 * Search movies by title (fuzzy prefix match)
 */
export function searchByTitle(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  return MOVIES.filter((m) => m.title.toLowerCase().includes(q)).slice(0, 8);
}

/**
 * Get all movies for a given vibe
 */
export function getMoviesByVibe(vibeId: string): Movie[] {
  return MOVIES.filter((m) => m.vibeTags.includes(vibeId));
}

/**
 * Get random featured movies (non-hidden, high rating)
 */
export function getFeatured(count = 6): Movie[] {
  return MOVIES
    .filter((m) => m.rating >= 8.0)
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
}