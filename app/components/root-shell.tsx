import type { Content } from "../data/content";
import {
  absoluteUrl,
  certifications,
  contentUpdatedAt,
  profile,
  publication,
  skills,
} from "../data/shared";
import { fontClassName } from "../lib/fonts";

/**
 * Google's "Profile page" structured data: a ProfilePage whose mainEntity is
 * the Person. Each language version is its own ProfilePage sharing one Person.
 */
function JsonLd({ content }: { content: Content }) {
  const person = {
    "@type": "Person",
    "@id": `${profile.url}/#person`,
    name: profile.name,
    alternateName: profile.nameEn,
    jobTitle: content.role,
    description: content.metaDescription,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    url: profile.url,
    image: absoluteUrl(profile.portrait),
    sameAs: [profile.socials.github, profile.socials.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.city,
      addressCountry: profile.countryCode,
    },
    knowsAbout: skills.flatMap((group) => group.items),
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "FPT School of Business & Technology (FSB)" },
      { "@type": "CollegeOrUniversity", name: "FPT University" },
    ],
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: cert.issuer },
    })),
    worksFor: { "@type": "Organization", name: profile.employer },
  };

  const paper = {
    "@type": "ScholarlyArticle",
    name: publication.title,
    author: [{ "@id": `${profile.url}/#person` }, { "@type": "Person", name: "V.-T.-D. Huynh" }],
    datePublished: "2026",
    ...(publication.url ? { url: publication.url } : {}),
    isPartOf: {
      "@type": "Event",
      name: "FPT International Conference on Intelligent Systems & Advanced Technologies (FISAT 2026)",
      location: { "@type": "Place", name: "Ho Chi Minh City, Vietnam" },
    },
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${absoluteUrl(content.path)}#profile`,
    url: absoluteUrl(content.path),
    inLanguage: content.htmlLang,
    dateModified: contentUpdatedAt,
    mainEntity: person,
    hasPart: paper,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * Shared <html>/<body> shell. Each language has its own root layout so that the
 * `lang` attribute is correct in the statically rendered HTML.
 */
export function RootShell({
  content,
  children,
}: Readonly<{ content: Content; children: React.ReactNode }>) {
  return (
    <html
      lang={content.htmlLang}
      className={fontClassName}
      suppressHydrationWarning
    >
      {/*
        Browser extensions write into <head> and <body> before React hydrates (ColorZilla adds
        cz-shortcut-listen to <body>, others inject their own <script> into <head>), so <body>
        ignores attribute differences and the page's own script sits in <body>, where an
        injected <head> script cannot be mistaken for it.
      */}
      <body suppressHydrationWarning>
        {/* Hide the hero's parts until motion.tsx starts their intro (never longer than 2.5 s). */}
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion-pending');setTimeout(function(){d.classList.remove('motion-pending')},2500)}",
          }}
        />
        {children}
        <JsonLd content={content} />
      </body>
    </html>
  );
}
