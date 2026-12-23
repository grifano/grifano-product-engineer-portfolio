import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";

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

/** Classes that set the font variables. They go on <html>, in the site and in Storybook. */
export const fontVariables = [
  spaceGrotesk,
  jetBrainsMono,
  spaceGroteskArrow,
  jetBrainsMonoArrow,
]
  .map((font) => font.variable)
  .join(" ");
