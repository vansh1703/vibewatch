"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Movie } from "@/types";
import { searchByTitle } from "@/lib/matching";

interface SearchBarProps {
  onSelect: (movie: Movie) => void;
  placeholder?: string;
}

export default function SearchBar({
  onSelect,
  placeholder = "Search a movie you love...",
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }
    const found = searchByTitle(query);
    setResults(found);
    setOpen(found.length > 0);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (movie: Movie) => {
    setQuery(movie.title);
    setOpen(false);
    onSelect(movie);
  };

  return (
    <div ref={ref} className="relative w-full">
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: "var(--dim)" }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="input-glow w-full pl-11 pr-10 py-3.5 rounded-2xl text-sm transition-all duration-300"
          style={{
            background: "var(--panel)",
            border: "1px solid var(--border)",
            color: "var(--white)",
            outline: "none",
          }}
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); setOpen(false); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
            style={{ color: "var(--dim)" }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute top-full mt-2 w-full rounded-2xl overflow-hidden z-50 shadow-2xl"
          style={{ background: "var(--panel)", border: "1px solid var(--border)" }}
        >
          {results.map((movie, i) => (
            <button
              key={movie.id}
              className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted"
              style={{
                borderTop: i > 0 ? "1px solid var(--border)" : "none",
                color: "var(--bright)",
              }}
              onClick={() => handleSelect(movie)}
            >
              <span className="text-lg">{movie.type === "series" ? "📺" : "🎬"}</span>
              <div>
                <div className="text-sm font-medium">{movie.title}</div>
                <div className="text-xs" style={{ color: "var(--ghost)" }}>
                  {movie.year} · {movie.type}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}