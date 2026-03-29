"use client";

import { useEffect, useRef, useState } from "react";

// All real TMDB poster URLs from our dataset
const POSTERS = [
  { url: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg", title: "Blade Runner 2049" },
  { url: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", title: "Parasite" },
  { url: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg", title: "Harry Potter" },
  { url: "https://image.tmdb.org/t/p/w500/bdN3gXuIZYaJP4pOsAqHgTaLfGS.jpg", title: "The Prestige" },
  { url: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg", title: "Inception" },
  { url: "https://image.tmdb.org/t/p/w500/nagl9b81FB4luyy7a6mCXzFMlrg.jpg", title: "Call Me By Your Name" },
  { url: "https://image.tmdb.org/t/p/w500/pWDtjs568ZfOTMbURQBYuT4Qxka.jpg", title: "Oldboy" },
  { url: "https://image.tmdb.org/t/p/w500/pThyQovXQrws2hmkal2BALC3rPn.jpg", title: "Knives Out" },
  { url: "https://image.tmdb.org/t/p/w500/602vevIURmpjn9rzWEAQXPezxLs.jpg", title: "Drive" },
  { url: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg", title: "Everything Everywhere" },
  { url: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg", title: "Spirited Away" },
  { url: "https://image.tmdb.org/t/p/w500/2liYr7t3ztfKoVN6a1uDkiEfEmP.jpg", title: "Gone Girl" },
  { url: "https://image.tmdb.org/t/p/w500/9RpMgNFKiMjFbFQvgKUINHtnEGy.jpg", title: "Grand Budapest Hotel" },
  { url: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", title: "Interstellar" },
  { url: "https://image.tmdb.org/t/p/w500/3nGmWuCfUYP3ZFjNYa3KOQM8UXt.jpg", title: "The Lighthouse" },
  { url: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg", title: "La La Land" },
  { url: "https://image.tmdb.org/t/p/w500/bj1v6YKkKMBFsoL8E3mMcZNsFhw.jpg", title: "No Country For Old Men" },
  { url: "https://image.tmdb.org/t/p/w500/p2bqKAYuFz9jQVL5zMM3KGQBXEP.jpg", title: "Hereditary" },
  { url: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg", title: "Whiplash" },
  { url: "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg", title: "Eternal Sunshine" },
  { url: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg", title: "Mad Max Fury Road" },
  { url: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLegHQDbe3Fs.jpg", title: "The Godfather" },
  { url: "https://image.tmdb.org/t/p/w500/apbrbWs5M9mRTa3XmkBKDePOl0j.jpg", title: "Dark" },
  { url: "https://image.tmdb.org/t/p/w500/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg", title: "Chernobyl" },
  { url: "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg", title: "Breaking Bad" },
  { url: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg", title: "Squid Game" },
  { url: "https://image.tmdb.org/t/p/w500/3Q0hd3heuWwDWpwcHP8l3BDRRBR.jpg", title: "Euphoria" },
  { url: "https://image.tmdb.org/t/p/w500/HnL06HRDeFYPLHiF0LVq3e7mV2E.jpg", title: "Severance" },
  { url: "https://image.tmdb.org/t/p/w500/e2X8zCjOLnbKvfOmrAVzBjCHAcL.jpg", title: "Succession" },
  { url: "https://image.tmdb.org/t/p/w500/cg6C32JBiHGrSPIo7IiqXHxCbJB.jpg", title: "True Detective" },
  { url: "https://image.tmdb.org/t/p/w500/7PRddO7z7mcPi21nZTCMGShAyy1.jpg", title: "Black Mirror" },
  { url: "https://image.tmdb.org/t/p/w500/mwZ1oFkBzCjrBUGYi5pGW3vqTPq.jpg", title: "Ozark" },
  { url: "https://image.tmdb.org/t/p/w500/kkcX4nFxMcBvDhfJJFAlm2BrBQO.jpg", title: "The Crown" },
  { url: "https://image.tmdb.org/t/p/w500/3DVRD1ZwUq1A8dmSfLGevdoXHnR.jpg", title: "Westworld" },
  { url: "https://image.tmdb.org/t/p/w500/m0VjI6bKX2XEjEMmhiM7lEUbOud.jpg", title: "Mindhunter" },
];

interface Card {
  id: number;
  poster: typeof POSTERS[0];
  x: number;       // % from left
  y: number;       // % from top
  z: number;       // depth layer 0-3
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  opacity: number;
  drift: number;   // drift speed multiplier
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeCards(): Card[] {
  const shuffled = shuffle(POSTERS);
  return Array.from({ length: 18 }, (_, i) => ({
    id: i,
    poster: shuffled[i % shuffled.length],
    x: 2 + (i % 6) * 16.5 + Math.random() * 5,
    y: 5 + Math.floor(i / 6) * 34 + Math.random() * 10,
    z: Math.floor(Math.random() * 4),        // 0=farthest, 3=closest
    rotateX: (Math.random() - 0.5) * 22,
    rotateY: (Math.random() - 0.5) * 28,
    rotateZ: (Math.random() - 0.5) * 8,
    scale: 0.55 + Math.floor(Math.random() * 4) * 0.1,
    opacity: 0.12 + Math.floor(Math.random() * 4) * 0.07,
    drift: 0.4 + Math.random() * 1.2,
  }));
}

export default function CinematicBackground() {
  const [cards, setCards] = useState<Card[]>([]);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const tickRef = useRef(0);
  const frameRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Init cards
  useEffect(() => {
    setCards(makeCards());
  }, []);

  // Cycle posters every 3s for random cards
  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        // Replace 3 random cards with new posters each cycle
        const toReplace = shuffle([...Array(next.length).keys()]).slice(0, 3);
        toReplace.forEach((idx) => {
          next[idx] = {
            ...next[idx],
            poster: shuffle(POSTERS)[0],
            rotateX: (Math.random() - 0.5) * 22,
            rotateY: (Math.random() - 0.5) * 28,
            rotateZ: (Math.random() - 0.5) * 8,
          };
        });
        return next;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Mouse parallax
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMouseX((e.clientX / window.innerWidth - 0.5) * 2);
      setMouseY((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // Scroll parallax
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Slow ambient float animation
  useEffect(() => {
    let t = 0;
    const animate = () => {
      t += 0.002;
      tickRef.current = t;
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const depthConfig = [
    { zDist: -800, parallaxFactor: 0.02, scaleMod: 0.7, opacityMod: 0.5 },
    { zDist: -500, parallaxFactor: 0.05, scaleMod: 0.85, opacityMod: 0.7 },
    { zDist: -250, parallaxFactor: 0.1, scaleMod: 1.0, opacityMod: 0.85 },
    { zDist: -80,  parallaxFactor: 0.18, scaleMod: 1.15, opacityMod: 1.0 },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0, perspective: "1200px", perspectiveOrigin: "50% 50%" }}
    >
      {/* Deep space gradient base */}
      <div className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 120% 80% at 50% 0%, rgba(124,58,237,0.06) 0%, transparent 60%), var(--void)"
        }} />

      {/* 3D card field */}
      <div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        {cards.map((card) => {
          const depth = depthConfig[card.z];
          // Parallax offset from mouse
          const px = mouseX * depth.parallaxFactor * 60;
          const py = mouseY * depth.parallaxFactor * 60;
          // Slow vertical drift tied to time (different speed per card)
          const driftY = Math.sin(tickRef.current * card.drift) * 18;
          const driftX = Math.cos(tickRef.current * card.drift * 0.7) * 8;
          // Scroll-based depth shift
          const scrollShift = scrollY * depth.parallaxFactor * 0.4;

          const finalScale = card.scale * depth.scaleMod;
          const finalOpacity = card.opacity * depth.opacityMod;

          return (
            <div
              key={card.id}
              className="absolute"
              style={{
                left: `${card.x}%`,
                top: `${card.y}%`,
                width: "140px",
                transform: `
                  translate3d(${px + driftX}px, ${py + driftY - scrollShift}px, ${depth.zDist}px)
                  rotateX(${card.rotateX + mouseY * depth.parallaxFactor * 15}deg)
                  rotateY(${card.rotateY + mouseX * depth.parallaxFactor * 20}deg)
                  rotateZ(${card.rotateZ}deg)
                  scale(${finalScale})
                `,
                opacity: finalOpacity,
                transition: "opacity 0.8s ease",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Card with real poster */}
              <div
                className="relative rounded-xl overflow-hidden"
                style={{
                  aspectRatio: "2/3",
                  boxShadow: `0 ${8 + card.z * 6}px ${20 + card.z * 15}px rgba(0,0,0,${0.4 + card.z * 0.1}), 0 0 0 1px rgba(255,255,255,0.05)`,
                  transform: "translateZ(0)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.poster.url}
                  alt={card.poster.title}
                  className="w-full h-full object-cover"
                  style={{
                    transition: "opacity 0.6s ease",
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                {/* Subtle inner border glow */}
                <div className="absolute inset-0 rounded-xl"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }} />
              </div>

              {/* Reflection / ground shadow */}
              <div
                className="absolute left-2 right-2"
                style={{
                  bottom: "-20px",
                  height: "20px",
                  background: "linear-gradient(to bottom, rgba(0,0,0,0.15), transparent)",
                  filter: "blur(6px)",
                  transform: "scaleY(-0.3) scaleX(0.9)",
                  transformOrigin: "top center",
                  opacity: 0.4,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Vignette overlay — darkens edges so text stays readable */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(3,3,10,0.5) 70%, rgba(3,3,10,0.85) 100%),
            linear-gradient(to bottom, rgba(3,3,10,0.3) 0%, transparent 20%, transparent 70%, rgba(3,3,10,0.6) 100%)
          `,
        }}
      />

      {/* Scanline texture for cinematic feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.015) 3px, rgba(0,0,0,0.015) 4px)",
          opacity: 0.8,
        }}
      />
    </div>
  );
}