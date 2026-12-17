import "./globals.css";
import type { Metadata } from "next";
import { profile } from "./data/shared";
import { fontClassName } from "./lib/fonts";

export const metadata: Metadata = {
  title: "404: page not found",
  description: "This page does not exist.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClassName}>
      <body>
        <main className="container" style={{ minHeight: "100svh", display: "grid", alignContent: "center", gap: 24 }}>
            <p className="eyebrow">404</p>
            <h1>This page does not exist</h1>
            <p className="lead" style={{ maxWidth: "48ch" }}>The link may be broken or the page may have moved.</p>
            <div className="cta__actions">
              {/* Plain anchors: this page renders outside the router tree, so there
                  is no router context for next/link to hook into. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="btn btn--primary" href="/">
                Go to {profile.nameEn}&apos;s home page
              </a>
              <a className="lang-link" href="/vi" hrefLang="vi" lang="vi" style={{ height: 56 }}>
                Về trang tiếng Việt
              </a>
            </div>
        </main>
      </body>
    </html>
  );
}
