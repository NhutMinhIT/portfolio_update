import type { LogoKey } from "./logos";
import type { StaticImageData } from "next/image";
import { contentEn } from "./content.en";
import { contentVi } from "./content.vi";

export const languages = ["en", "vi"] as const;
export type Lang = (typeof languages)[number];

/** One fact in a list: a name, an optional line under it and an optional value beside it. */
export type Fact = {
  name: string;
  detail?: string;
  value?: string;
  href?: string;
};

/** A number that counts up when it scrolls into view. */
export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

/** A company: what was built there, how it was optimized, and what it brought. */
export type Job = {
  company: string;
  role: string;
  period: string;
  context: string;
  /** Tool names; each is drawn as a chip with its mark from shared.ts `toolIcons`. */
  stack: string[];
  built: string[];
  optimized: string[];
  results: string[];
};

/** A photograph in the moments gallery. */
export type Moment = {
  photo: StaticImageData;
  alt: string;
  /** The event, shown on the tile and in the viewer. */
  title: string;
  link?: { href: string; label: string };
};

export type Content = {
  lang: Lang;
  /** BCP 47 tag for the <html lang> attribute. */
  htmlLang: string;
  /** Path of this language's home page. */
  path: string;
  role: string;
  /** The roles line in the hero. */
  headline: string;
  metaDescription: string;
  nav: {
    about: string;
    experience: string;
    research: string;
    moments: string;
    education: string;
    menu: string;
    close: string;
    /** The link to the other language, written in that language. */
    switchLanguage: string;
    switchLanguageShort: string;
    backToTop: string;
  };
  /** The one main action, worded the same in the nav, the hero and the footer. */
  primaryAction: string;
  downloadCv: string;
  hero: {
    greeting: string;
    /** The two lines after the greeting; the orange disc sits behind the end of the first. */
    lines: [string, string];
    lead: string;
    findMe: string;
    scroll: string;
    orgsLabel: string;
    /** The strip of logos under the hero: the logo file and the name read out in its place. */
    orgs: { logo: LogoKey; name: string }[];
    portraitAlt: string;
    /** One line on the social card (og-image). */
    statusDetail: string;
    badges: { value: string; label: string; icon: "users" | "paper" | "cap" }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    stats: Stat[];
    facts: Fact[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: { built: string; optimized: string; results: string; stack: string };
    jobs: Job[];
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  research: {
    eyebrow: string;
    title: string;
    kind: string;
    summary: string;
    facts: Fact[];
    citationLabel: string;
    copy: string;
    copied: string;
    readPaper: string;
    photoAlt: string;
  };
  moments: {
    eyebrow: string;
    title: string;
    intro: string;
    photosLabel: string;
    items: Moment[];
    open: string;
    close: string;
    previous: string;
    next: string;
  };
  education: {
    eyebrow: string;
    title: string;
    degreesLabel: string;
    awardsLabel: string;
    degrees: Fact[];
    awards: Fact[];
  };
  contact: {
    eyebrow: string;
    title: string;
    line: string;
    footerLede: string;
    columns: { profile: string; work: string; contact: string; online: string };
    links: {
      about: string;
      skills: string;
      education: string;
      experience: string;
      research: string;
      moments: string;
      email: string;
      phone: string;
      cv: string;
    };
    trademarks: string;
  };
};

export const content: Record<Lang, Content> = {
  en: contentEn,
  vi: contentVi,
};

/** The language a switcher on `lang`'s page should point at. */
export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "vi" : "en";
}
