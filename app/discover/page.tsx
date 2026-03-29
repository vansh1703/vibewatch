"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Sparkles, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import VibeSelector from "@/components/discovery/VibeSelector";
import OccasionPicker from "@/components/discovery/OccasionPicker";
import MoodSliders, { slidersToVibes, SliderState } from "@/components/discovery/MoodSliders";
import ResultsGrid from "@/components/discovery/ResultsGrid";
import SearchBar from "@/components/ui/SearchBar";
import { matchMovies, findSimilar } from "@/lib/matching";
import { MatchResult, Movie } from "@/types";
import { OCCASIONS } from "@/data/occasions";
import { MOVIES } from "@/data/movies";

type Tab = "vibes" | "sliders" | "occasion" | "reference";

function DiscoverContent() {
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<Tab>("vibes");
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [sliderVibes, setSliderVibes] = useState<string[]>([]);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
  const [referenceMovie, setReferenceMovie] = useState<Movie | null>(null);
  const [results, setResults] = useState<MatchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [contentType, setContentType] = useState<"all" | "movie" | "series">("all");
  const [hiddenGems, setHiddenGems] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  useEffect(() => {
    const vibeParam = searchParams.get("vibes");
    const refParam = searchParams.get("ref");
    const occasionParam = searchParams.get("occasion");
    if (vibeParam) { setSelectedVibes(vibeParam.split(",")); setActiveTab("vibes"); }
    if (refParam) { const m = MOVIES.find(x => x.id === refParam); if (m) { setReferenceMovie(m); setActiveTab("reference"); } }
    if (occasionParam) {
      setSelectedOccasion(occasionParam);
      setActiveTab("occasion");
      const occ = OCCASIONS.find((o) => o.id === occasionParam);
      if (occ) setSelectedVibes(occ.vibeTagIds);
    }
  }, [searchParams]);

  // Auto-search on any change
  useEffect(() => {
    const activeVibes = activeTab === "sliders" ? sliderVibes : selectedVibes;
    if (activeVibes.length > 0 || referenceMovie) runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVibes, sliderVibes, referenceMovie, contentType, hiddenGems, activeTab]);

  const runSearch = () => {
    let vibes = activeTab === "sliders" ? sliderVibes : selectedVibes;
    if (vibes.length === 0 && selectedOccasion) {
      const occ = OCCASIONS.find((o) => o.id === selectedOccasion);
      vibes = occ?.vibeTagIds ?? [];
    }
    if (referenceMovie) {
      setResults(findSimilar(referenceMovie.id, 20));
    } else if (vibes.length > 0) {
      setResults(matchMovies(vibes, { limit: 30, minScore: 10, contentType, hiddenGemsOnly: hiddenGems }));
    } else {
      setResults([]);
    }
    setHasSearched(true);
  };

  const handleOccasionChange = (id: string | null) => {
    setSelectedOccasion(id);
    if (id) {
      const occ = OCCASIONS.find((o) => o.id === id);
      if (occ) setSelectedVibes(occ.vibeTagIds);
    }
  };

  const handleReset = () => {
    setSelectedVibes([]);
    setSliderVibes([]);
    setSelectedOccasion(null);
    setReferenceMovie(null);
    setResults([]);
    setHasSearched(false);
  };

  const TABS: { id: Tab; label: string; emoji: string }[] = [
    { id: "vibes", label: "Vibes", emoji: "🎭" },
    { id: "sliders", label: "Sliders", emoji: "🎚" },
    { id: "occasion", label: "Occasion", emoji: "🌙" },
    { id: "reference", label: "Similar To", emoji: "🎬" },
  ];

  const activeVibeCount = activeTab === "sliders" ? sliderVibes.length : selectedVibes.length;

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2" style={{ color: "var(--white)" }}>
            Discover by <span className="gradient-text italic">Vibe</span>
          </h1>
          <p style={{ color: "var(--ghost)" }}>Pick how you&apos;re feeling and we&apos;ll find the perfect watch.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start">

          {/* ── Left Panel ── */}
          <div className="rounded-2xl overflow-hidden sticky top-20"
            style={{ border: "1px solid var(--border)", background: "var(--surface)" }}>

            <div className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid var(--border)" }}>
              <span className="font-semibold text-sm flex items-center gap-2" style={{ color: "var(--white)" }}>
                Filters
                {activeVibeCount > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-mono"
                    style={{ background: "rgba(167,139,250,0.15)", color: "var(--glow)", border: "1px solid rgba(167,139,250,0.3)" }}>
                    {activeVibeCount} vibes
                  </span>
                )}
              </span>
              <button onClick={() => setPanelOpen((v) => !v)} style={{ color: "var(--dim)" }}>
                {panelOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            {panelOpen && (
              <div className="p-5 space-y-5">
                {/* Tabs */}
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl" style={{ background: "var(--panel)" }}>
                  {TABS.map((tab) => (
                    <button key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className="flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-lg text-xs font-medium transition-all"
                      style={{
                        background: activeTab === tab.id ? "var(--muted)" : "transparent",
                        color: activeTab === tab.id ? "var(--white)" : "var(--ghost)",
                      }}>
                      <span style={{ fontSize: "1rem" }}>{tab.emoji}</span>
                      <span className="hidden sm:block" style={{ fontSize: "0.65rem" }}>{tab.label}</span>
                    </button>
                  ))}
                </div>

                {/* Tab content */}
                {activeTab === "vibes" && (
                  <VibeSelector selected={selectedVibes} onChange={setSelectedVibes} />
                )}

                {activeTab === "sliders" && (
                  <div className="space-y-3">
                    <p className="text-xs" style={{ color: "var(--ghost)" }}>
                      Drag sliders to describe the experience you want — we&apos;ll translate it to vibes automatically.
                    </p>
                    <MoodSliders onChange={setSliderVibes} />
                    {sliderVibes.length > 0 && (
                      <div className="p-3 rounded-xl text-xs" style={{ background: "rgba(167,139,250,0.06)", border: "1px solid rgba(167,139,250,0.15)" }}>
                        <div className="mb-1.5" style={{ color: "var(--dim)" }}>Mapped vibes:</div>
                        <div className="flex flex-wrap gap-1.5">
                          {sliderVibes.map((v) => (
                            <span key={v} className="px-2 py-0.5 rounded-full"
                              style={{ background: "var(--muted)", color: "var(--silver)" }}>
                              {v}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "occasion" && (
                  <OccasionPicker selected={selectedOccasion} onChange={handleOccasionChange} />
                )}

                {activeTab === "reference" && (
                  <div className="space-y-3">
                    <p className="text-xs" style={{ color: "var(--ghost)" }}>
                      Type a movie or series you love — we&apos;ll find similar vibes.
                    </p>
                    <SearchBar onSelect={(m) => setReferenceMovie(m)} placeholder="e.g. Blade Runner, Dark..." />
                    {referenceMovie && (
                      <div className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)" }}>
                        <span className="text-xl">🎬</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate" style={{ color: "var(--white)" }}>{referenceMovie.title}</div>
                          <div className="text-xs" style={{ color: "var(--ghost)" }}>Finding similar vibes…</div>
                        </div>
                        <button style={{ color: "var(--dim)", flexShrink: 0 }} onClick={() => setReferenceMovie(null)}>✕</button>
                      </div>
                    )}
                  </div>
                )}

                {/* Content type filter */}
                <div>
                  <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--dim)" }}>Type</div>
                  <div className="flex gap-2">
                    {(["all", "movie", "series"] as const).map((type) => (
                      <button key={type} onClick={() => setContentType(type)}
                        className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all capitalize"
                        style={{
                          background: contentType === type ? "var(--muted)" : "var(--panel)",
                          color: contentType === type ? "var(--white)" : "var(--ghost)",
                          border: `1px solid ${contentType === type ? "var(--subtle)" : "var(--border)"}`,
                        }}>
                        {type === "all" ? "All" : type === "movie" ? "🎬" : "📺"}
                        <span className="ml-1 hidden sm:inline">{type}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hidden gems toggle */}
                <div className="flex items-center justify-between py-3 px-4 rounded-xl"
                  style={{ background: "var(--panel)", border: "1px solid var(--border)" }}>
                  <div>
                    <div className="text-sm font-medium" style={{ color: "var(--bright)" }}>💎 Hidden Gems only</div>
                    <div className="text-xs" style={{ color: "var(--ghost)" }}>Underrated & obscure</div>
                  </div>
                  <button onClick={() => setHiddenGems((v) => !v)}
                    className="relative w-10 h-6 rounded-full transition-all"
                    style={{ background: hiddenGems ? "var(--glow-soft)" : "var(--muted)" }}>
                    <div className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                      style={{ left: hiddenGems ? "calc(100% - 20px)" : "4px" }} />
                  </button>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button onClick={runSearch}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02]"
                    style={{ background: "linear-gradient(135deg, var(--glow-soft), #4f46e5)", color: "white", boxShadow: "0 0 20px rgba(124,58,237,0.3)" }}>
                    <Sparkles size={15} />
                    Find Vibes
                  </button>
                  {hasSearched && (
                    <button onClick={handleReset}
                      className="p-3 rounded-xl transition-colors"
                      style={{ background: "var(--panel)", border: "1px solid var(--border)", color: "var(--ghost)" }}
                      title="Reset">
                      <RefreshCw size={15} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ── Right: Results ── */}
          <div>
            {!hasSearched ? (
              <div className="flex flex-col items-center justify-center py-28 text-center">
                <div className="text-7xl mb-6" style={{ animation: "float 4s ease-in-out infinite" }}>🎬</div>
                <h3 className="font-display text-2xl font-semibold mb-3" style={{ color: "var(--white)" }}>Set your vibe</h3>
                <p className="max-w-sm leading-relaxed" style={{ color: "var(--ghost)" }}>
                  Pick moods from the left panel, drag the sliders, choose an occasion, or search for a reference title.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {["dark", "rainy", "mind-bending", "cozy", "spy"].map((v) => (
                    <button key={v}
                      className="vibe-chip text-sm"
                      onClick={() => { setSelectedVibes([v]); setActiveTab("vibes"); }}>
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ResultsGrid
                results={results}
                title={results.length > 0 ? `🎯 ${results.length} matches` : "😶 No matches"}
                emptyMessage="No matches — try different vibes or reset the sliders!"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense>
      <DiscoverContent />
    </Suspense>
  );
}