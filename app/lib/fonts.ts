import { Inter } from "next/font/google";

/** Inter for headings and text; shared by the language root layouts and the global 404. */
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const fontClassName = inter.variable;
