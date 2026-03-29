"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { VIBE_TAGS } from "@/data/vibeTags";
import { getFeatured } from "@/lib/matching";
import { OCCASIONS } from "@/data/occasions";
import Navbar from "@/components/layout/Navbar";
import ResultsGrid from "@/components/discovery/ResultsGrid";
import VibeSearchBar from "@/components/ui/VibeSearchBar";
import CinematicBackground from "@/components/ui/CinematicBackground";

const HERO_VIBES = [
  "dark","rainy","mind-bending","neon","cozy",
  "slow-burn","euphoric","eerie","magical","spy",
  "royal","dark-academia","vintage","heist","revenge",
];

export default function HomePage() {
  const featured = getFeatured(12).map((m) => ({ movie: m, score: 0, matchedTags: [] }));
  const heroTags = VIBE_TAGS.filter((t) => HERO_VIBES.includes(t.id));

  // Scroll reveal
  const sectionsRef = useRef<NodeListOf<Element> | null>(null);
  useEffect(() => {
    sectionsRef.current = document.querySelectorAll(".reveal-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    sectionsRef.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: "var(--void)" }}>

      {/* ── 3D CINEMATIC BACKGROUND ──────────────────────── */}
      <CinematicBackground />

      {/* ── GRAIN + FILM TEXTURE ─────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <div className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "160px",
            opacity: 0.025,
          }} />
      </div>

      {/* ── ALL CONTENT sits above bg ─────────────────────── */}
      <div className="relative" style={{ zIndex: 2 }}>
        <Navbar />

        {/* ── HERO ────────────────────────────────────────── */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center">

          {/* Strong center vignette so text pops */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(3,3,10,0.75) 0%, transparent 100%)",
            }} />

          <div className="relative z-10 max-w-4xl mx-auto w-full">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium mb-10"
              style={{
                background: "rgba(167,139,250,0.08)",
                border: "1px solid rgba(167,139,250,0.2)",
                color: "var(--glow)",
                backdropFilter: "blur(8px)",
              }}>
              <Sparkles size={14} />
              The mood-first movie discovery engine
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold leading-[1.05] mb-6"
              style={{ fontSize: "clamp(3.2rem, 9vw, 7.5rem)", letterSpacing: "-0.02em" }}>
              <span style={{ color: "var(--white)" }}>What&apos;s the</span>
              <br />
              <span className="gradient-text italic">vibe</span>
              <span style={{ color: "var(--white)" }}> tonight?</span>
            </h1>

            <p className="text-lg sm:text-xl mb-12 leading-relaxed mx-auto"
              style={{ color: "var(--ghost)", maxWidth: "500px" }}>
              Skip the endless scrolling. Describe a feeling —
              we find the perfect watch.
            </p>

            {/* Search bar */}
            <div className="w-full max-w-2xl mx-auto mb-12">
              <VibeSearchBar />
            </div>

            {/* Quick vibe chips */}
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
              {heroTags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/discover?vibes=${tag.id}`}
                  className="vibe-chip"
                  style={{ borderColor: tag.color + "40", background: tag.color + "10", backdropFilter: "blur(8px)" }}
                >
                  <span style={{ fontSize: "0.85rem" }}>{tag.emoji}</span>
                  <span>{tag.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 flex flex-col items-center gap-3">
            <div className="w-px h-14"
              style={{ background: "linear-gradient(to bottom, rgba(167,139,250,0.5), transparent)" }} />
            <span className="section-label" style={{ color: "var(--dim)" }}>scroll</span>
          </div>
        </section>

        {/* ── OCCASIONS ──────────────────────────────────── */}
        <section className="reveal-section px-4 sm:px-6 py-24 max-w-6xl mx-auto">
          {/* Section bg to separate from 3D bg */}
          <div className="absolute left-0 right-0"
            style={{
              top: 0, bottom: 0,
              background: "linear-gradient(to bottom, transparent, rgba(3,3,10,0.6) 15%, rgba(3,3,10,0.6) 85%, transparent)",
              pointerEvents: "none",
            }} />

          <div className="relative flex items-end justify-between mb-12">
            <div>
              <div className="section-label mb-3">quick start</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold" style={{ color: "var(--white)" }}>
                What&apos;s the occasion?
              </h2>
            </div>
            <Link href="/discover"
              className="hidden sm:flex items-center gap-1.5 text-sm transition-colors"
              style={{ color: "var(--glow)" }}>
              See all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-4 stagger">
            {OCCASIONS.map((occ) => (
              <Link key={occ.id} href={`/discover?occasion=${occ.id}`}
                className="group flex flex-col p-6 rounded-2xl overflow-hidden transition-all duration-300 glow-border"
                style={{ background: "rgba(10,10,22,0.7)", backdropFilter: "blur(20px)" }}>
                <span className="text-4xl mb-4">{occ.emoji}</span>
                <span className="font-semibold text-base mb-1.5" style={{ color: "var(--white)" }}>{occ.label}</span>
                <span className="text-sm leading-snug" style={{ color: "var(--ghost)" }}>{occ.description}</span>
                <div className="mt-4 flex items-center gap-1 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ color: "var(--glow)" }}>
                  Explore <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── FEATURED ────────────────────────────────────── */}
        <section className="reveal-section px-4 sm:px-6 py-24 max-w-7xl mx-auto">
          <div className="relative flex items-end justify-between mb-12">
            <div>
              <div className="section-label mb-3">top rated</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold" style={{ color: "var(--white)" }}>
                Critically acclaimed
              </h2>
            </div>
            <Link href="/discover"
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                color: "white",
                boxShadow: "0 0 24px rgba(124,58,237,0.3)",
              }}>
              Explore all <ArrowRight size={14} />
            </Link>
          </div>

          {/* Frosted glass bg for the grid */}
          <div className="relative rounded-3xl p-6"
            style={{ background: "rgba(7,7,15,0.6)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.04)" }}>
            <ResultsGrid results={featured} />
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────── */}
        <section className="reveal-section px-4 sm:px-6 py-24 max-w-4xl mx-auto text-center">
          <div className="section-label mb-4">the idea</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-16" style={{ color: "var(--white)" }}>
            Google for movie moods
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 stagger">
            {[
              { emoji: "🎭", title: "Pick a vibe", desc: "Choose from 45+ mood, aesthetic, and setting tags — or drag the mood sliders." },
              { emoji: "⚡", title: "Instant match", desc: "Our engine scores every movie by how closely its tags overlap with your feeling." },
              { emoji: "🎯", title: "Perfect watch", desc: "Get ranked results with match scores. No algorithm, no sponsored noise." },
            ].map((step) => (
              <div key={step.title}
                className="flex flex-col items-center p-8 rounded-2xl glow-border"
                style={{ background: "rgba(10,10,22,0.7)", backdropFilter: "blur(20px)" }}>
                <div className="text-5xl mb-5">{step.emoji}</div>
                <h3 className="font-display font-semibold text-lg mb-3" style={{ color: "var(--white)" }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ghost)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FOOTER ────────────────────────────────────── */}
        <footer className="relative px-6 py-12"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="absolute inset-0" style={{ background: "rgba(3,3,10,0.8)", backdropFilter: "blur(20px)" }} />
          <div className="relative max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #7c3aed, #f43f5e)" }}>🎬</div>
              <span className="font-display font-bold gradient-text text-lg">VibeWatch</span>
            </div>
            <p className="text-sm text-center" style={{ color: "var(--dim)" }}>
              Find movies by feeling, not genre.
            </p>
            <Link href="/discover" className="text-sm transition-colors" style={{ color: "var(--ghost)" }}>
              Start discovering →
            </Link>
          </div>
        </footer>
      </div>

      <style>{`
        .reveal-section {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
        }
        .reveal-section.revealed {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}