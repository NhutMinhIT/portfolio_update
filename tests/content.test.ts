import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { content, languages, otherLang, type Content } from "../app/data/content";
import { logos } from "../app/data/logos";
import { goldenKeyArticle, profile, publication, toolIcons } from "../app/data/shared";

const { en, vi } = content;

/** Path of a file the page links to, such as /avatar.png, inside public/. */
const inPublic = (href: string) => join(process.cwd(), "public", href.replace(/^\//, ""));

/** Every string in a content object, with its path, e.g. "experience.jobs.0.built.1". */
function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => strings(item, `${path}.${i}`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => strings(item, path ? `${path}.${key}` : key));
  }
  return [];
}

/** Every link in a content object (Fact.href and Moment.link.href). */
const links = (c: Content) =>
  strings(c)
    .filter(([path]) => path.endsWith(".href"))
    .map(([, href]) => href);

describe("languages", () => {
  it("each content file declares its own language", () => {
    for (const lang of languages) expect(content[lang].lang).toBe(lang);
    expect(otherLang("en")).toBe("vi");
    expect(otherLang("vi")).toBe("en");
  });

  it("leaves no text empty", () => {
    for (const lang of languages) {
      const empty = strings(content[lang])
        .filter(([, text]) => text.trim() === "")
        .map(([path]) => path);
      expect(empty, `${lang}: empty text`).toEqual([]);
    }
  });
});

describe("English and Vietnamese match", () => {
  it("list the same companies, tools and number of points per column", () => {
    const shape = (c: Content) =>
      c.experience.jobs.map((job) => ({
        company: job.company,
        stack: job.stack,
        points: [job.built.length, job.optimized.length, job.results.length],
      }));
    expect(shape(vi)).toEqual(shape(en));
  });

  it("show the same photos in the same order", () => {
    expect(vi.moments.items.map((m) => m.photo)).toEqual(en.moments.items.map((m) => m.photo));
  });

  it("show the same logos, badges and numbers in the hero and About", () => {
    expect(vi.hero.orgs.map((o) => o.logo)).toEqual(en.hero.orgs.map((o) => o.logo));
    expect(vi.hero.badges.map((b) => b.icon)).toEqual(en.hero.badges.map((b) => b.icon));
    expect(vi.about.stats.map((s) => s.value)).toEqual(en.about.stats.map((s) => s.value));
  });

  it("list the same degrees and awards", () => {
    expect(vi.education.degrees).toHaveLength(en.education.degrees.length);
    expect(vi.education.awards.map((a) => a.value)).toEqual(en.education.awards.map((a) => a.value));
  });
});

describe("experience", () => {
  it("gives every company at least one point in each column", () => {
    for (const lang of languages) {
      for (const job of content[lang].experience.jobs) {
        expect(job.built.length, `${lang} ${job.company}: built`).toBeGreaterThan(0);
        expect(job.optimized.length, `${lang} ${job.company}: optimized`).toBeGreaterThan(0);
        expect(job.results.length, `${lang} ${job.company}: results`).toBeGreaterThan(0);
      }
    }
  });
});

describe("files and links", () => {
  it("has a logo file for every company in the hero strip", () => {
    for (const org of en.hero.orgs) expect(logos[org.logo], org.logo).toBeTruthy();
  });

  it("finds the CV, the portrait, the avatar and every tool icon in public/", () => {
    const files = [
      profile.cv,
      profile.portrait,
      "/avatar.png",
      "/icons/linkedin.svg",
      "/icons/github.svg",
      ...Object.values(toolIcons).map((icon) => `/icons/${icon.file}.svg`),
    ];
    expect(files.filter((file) => !existsSync(inPublic(file)))).toEqual([]);
  });

  it("links out over https only", () => {
    const external = [...links(en), ...links(vi), goldenKeyArticle, ...Object.values(profile.socials)];
    expect(external.filter((href) => !href.startsWith("https://"))).toEqual([]);
  });

  it("keeps the paper link empty or https", () => {
    const url: string = publication.url;
    expect(url === "" || url.startsWith("https://")).toBe(true);
    expect(publication.citation).toContain("FISAT 2026");
  });
});
