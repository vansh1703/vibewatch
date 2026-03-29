"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Film, Compass } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full glass"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ background: "linear-gradient(135deg, #7c3aed, #f43f5e)", boxShadow: "0 0 16px rgba(124,58,237,0.4)" }}>
            <Film size={15} color="white" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight gradient-text">VibeWatch</span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {[
            { href: "/", label: "Home" },
            { href: "/discover", label: "Discover" },
          ].map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  color: active ? "var(--white)" : "var(--ghost)",
                  background: active ? "var(--muted)" : "transparent",
                }}>
                {label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link href="/discover" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
            color: "white",
            boxShadow: "0 0 20px rgba(124,58,237,0.3)",
          }}>
          <Compass size={14} />
          Find Your Vibe
        </Link>
      </div>
    </header>
  );
}