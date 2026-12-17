import Image from "next/image";
import type { Content } from "../data/content";
import { logos } from "../data/logos";
import { photos } from "../data/photos";
import { profile } from "../data/shared";
import { ArrowRight, Cap, Download, FileText, Phone, Users } from "./icons";

/* Two organic shapes behind the cut-out portrait (viewBox 0 0 400 400). */
const blobTeal =
  "M86.9 92.4C142.6 34.8 251.7 22.9 313.5 69.9c61.8 47 76.2 152.8 41.3 223.1-34.9 70.3-129 105-206.2 88.5C71.4 365 11.1 297.4 8.4 228.6 5.7 159.8 31.2 150 86.9 92.4Z";
const blobYellow =
  "M139 21c63-12 158 3 196 63s19 163-28 222-128 74-188 55S10 290 14 219 76 33 139 21Z";

export function Hero({ content }: { content: Content }) {
  const { hero } = content;
  const [first, second] = hero.lines;
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="container hero__grid">
        <div className="hero__copy">
          <ul className="roles" aria-label={content.role}>
            {content.headline.split("|").map((role) => (
              <li key={role} className="role" data-intro="role">
                {role.trim()}
              </li>
            ))}
          </ul>
          <h1 id="hero-h" className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner" data-intro="line">
                {hero.greeting}{" "}
              </span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner" data-intro="line">
                {first}
                <span className="hero__anchor" aria-hidden="true">
                  <span className="hero__orb" data-intro="orb" />
                </span>{" "}
              </span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner" data-intro="line">
                {second}
              </span>
            </span>
          </h1>
          <p className="hero__lead" data-intro="fade">
            {hero.lead}
          </p>
          <div className="hero__actions" data-intro="fade">
            <a className="btn btn--primary" href={`mailto:${profile.email}`} data-magnetic>
              {content.primaryAction}
              <ArrowRight />
            </a>
            <a className="round-link" href={profile.cv} download>
              <span className="round-link__icon" data-magnetic>
                <Download />
              </span>
              <span className="round-link__text">{content.downloadCv}</span>
            </a>
          </div>
          <div className="hero__social" data-intro="fade">
            <span className="hero__social-label">{hero.findMe}</span>
            <a className="social-dot" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/linkedin.svg" alt="" width={22} height={22} />
            </a>
            <a className="social-dot" href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/github.svg" alt="" width={22} height={22} />
            </a>
            <a className="social-dot" href={`tel:${profile.phone}`} aria-label={profile.phoneDisplay}>
              <Phone size={21} />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <svg className="hero__blob hero__blob--teal" viewBox="0 0 400 400" aria-hidden="true" data-intro="blob">
            <path d={blobTeal} fill="currentColor" />
          </svg>
          <svg className="hero__blob hero__blob--yellow" viewBox="0 0 400 400" aria-hidden="true" data-intro="blob">
            <path d={blobYellow} fill="currentColor" />
          </svg>
          <span className="hero__ring" aria-hidden="true" data-intro="pop" />
          <span className="hero__dot hero__dot--coral" aria-hidden="true" data-intro="pop" />
          <span className="hero__dot hero__dot--teal" aria-hidden="true" data-intro="pop" />
          <Image
            className="hero__portrait"
            src={photos.portraitCutout}
            alt={hero.portraitAlt}
            preload
            sizes="(min-width: 981px) 440px, 70vw"
            data-intro="portrait"
          />
          {hero.badges.map((badge) => (
            <div key={badge.value} className={`badge badge--${badge.icon}`} data-intro="badge">
              <span className={`badge__icon badge__icon--${badge.icon}`}>
                {badge.icon === "users" ? <Users /> : badge.icon === "paper" ? <FileText /> : <Cap />}
              </span>
              <span>
                <span className="badge__value">{badge.value}</span>
                <span className="badge__label">{badge.label}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container hero__orgs" data-intro="fade">
        <p className="hero__orgs-label">{hero.orgsLabel}</p>
        <div className="orgs">
          <ul className="orgs__track">
            {[0, 1].map((copy) =>
              hero.orgs.map((org) => {
                const logo = logos[org.logo];
                // One visual weight for every mark: a wide wordmark gets less height than a square one.
                const ratio = logo.width / logo.height;
                const height = Math.min(58, Math.round(Math.sqrt(6800 / ratio)));
                const width = Math.round(height * ratio);
                return (
                  <li key={`${org.logo}-${copy}`} className="orgs__item" aria-hidden={copy === 1 ? true : undefined}>
                    <Image
                      className="orgs__logo"
                      src={logo}
                      alt={copy === 1 ? "" : org.name}
                      title={org.name}
                      width={width}
                      height={height}
                      style={{ "--lw": `${width}px` } as React.CSSProperties}
                    />
                  </li>
                );
              }),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
