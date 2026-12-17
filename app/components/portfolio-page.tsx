import type { Content } from "../data/content";
import { About } from "./about";
import { Education } from "./education";
import { Experience } from "./experience";
import { Hero } from "./hero";
import { Moments } from "./moments";
import { Motion } from "./motion";
import { Research } from "./research";
import { ScrollRail } from "./scroll-rail";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";
import { Skills } from "./skills";

export function PortfolioPage({ content }: { content: Content }) {
  return (
    <>
      <SiteNav content={content} />
      <main id="top">
        <Hero content={content} />
        <Education content={content} />
        <Research content={content} />
        <About content={content} />
        <Experience content={content} />
        <Skills content={content} />
        <Moments content={content} />
      </main>
      <SiteFooter content={content} />
      <ScrollRail label={content.hero.scroll} backToTop={content.nav.backToTop} />
      <Motion />
    </>
  );
}
