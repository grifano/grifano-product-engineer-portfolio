import { Manrope } from "next/font/google";

/*
 * Лише для Storybook, на сайт не потрапляє. У Space Grotesk немає кирилиці,
 * тому українські пояснення в Storybook малює Manrope, а латиницю — далі шрифт сайту.
 */
export const storybookCyrillic = Manrope({
  subsets: ["cyrillic"],
  weight: ["400", "600"],
  variable: "--font-storybook-cyrillic",
});
