import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VibeWatch — Find Movies by Mood",
  description: "Discover films by feeling, not genre. The vibe-based movie discovery platform.",
  keywords: ["movies", "vibe", "mood", "recommendation", "film discovery"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}