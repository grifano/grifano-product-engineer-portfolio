import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serhii Orlenko · Product Design Engineer",
  description:
    "I design mobile and web apps and use AI to turn them into working prototypes fast.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-canvas font-sans text-body text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
