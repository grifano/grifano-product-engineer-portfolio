import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Google's subsets leave out "→", so that single glyph is self-hosted.
const spaceGroteskArrow = localFont({
  src: "./fonts/space-grotesk-arrow.woff2",
  variable: "--font-space-grotesk-arrow",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+2192" }],
});

const jetBrainsMonoArrow = localFont({
  src: "./fonts/jetbrains-mono-arrow.woff2",
  variable: "--font-jetbrains-mono-arrow",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+2192" }],
});

const fontVariables = [
  spaceGrotesk,
  jetBrainsMono,
  spaceGroteskArrow,
  jetBrainsMonoArrow,
]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "Serhii Orlenko · Product Design Engineer",
  description:
    "I design mobile and web apps and use AI to turn them into working prototypes fast.",
};

export const viewport: Viewport = {
  themeColor: "#0d0e10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
