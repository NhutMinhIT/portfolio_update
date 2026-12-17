import type { Content } from "../data/content";
import { profile } from "../data/shared";
import { ArrowRight, Download } from "./icons";
import { Logo } from "./logo";

export function SiteFooter({ content }: { content: Content }) {
  const { contact } = content;
  const mailto = `mailto:${profile.email}`;
  const tel = `tel:${profile.phone}`;
  const columns = [
    {
      title: contact.columns.profile,
      links: [
        { href: "#about", label: contact.links.about },
        { href: "#skills", label: contact.links.skills },
        { href: "#education", label: contact.links.education },
      ],
    },
    {
      title: contact.columns.work,
      links: [
        { href: "#experience", label: contact.links.experience },
        { href: "#research", label: contact.links.research },
        { href: "#moments", label: contact.links.moments },
      ],
    },
    {
      title: contact.columns.contact,
      links: [
        { href: mailto, label: contact.links.email },
        { href: tel, label: profile.phoneDisplay },
      ],
    },
    {
      title: contact.columns.online,
      links: [
        { href: profile.socials.linkedin, label: "LinkedIn", external: true },
        { href: profile.socials.github, label: "GitHub", external: true },
        { href: profile.cv, label: contact.links.cv, download: true },
      ],
    },
  ];

  return (
    <footer className="footer" id="contact" aria-labelledby="contact-h">
      <span className="cta__orb" aria-hidden="true" data-float />
      <div className="container cta">
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2 id="contact-h" className="cta__title" data-split>
          {contact.title}
        </h2>
        <p className="cta__line" data-reveal>
          {contact.line} <a href={tel}>{profile.phoneDisplay}</a>
        </p>
        <div className="cta__actions" data-reveal>
          <a className="btn btn--yellow" href={mailto} data-magnetic>
            {content.primaryAction}
            <ArrowRight />
          </a>
          <a className="btn btn--ghost" href={profile.cv} download>
            <Download size={18} />
            {content.downloadCv}
          </a>
        </div>
      </div>

      <div className="name-marquee" aria-hidden="true">
        <div className="name-marquee__track" data-name-marquee>
          {[0, 1, 2, 3].map((n) => (
            <span className="name-marquee__item" key={n}>
              {profile.name}
              <span className="star">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p className="footer__lede">{contact.footerLede}</p>
          </div>
          {columns.map((column) => (
            <div className="footer__col" key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...("download" in link && link.download ? { download: true } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__legal">
          <span>© 2026 {profile.name}</span>
          <span>{contact.trademarks}</span>
        </div>
      </div>
    </footer>
  );
}
