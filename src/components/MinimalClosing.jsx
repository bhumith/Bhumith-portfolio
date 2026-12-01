import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export default function MinimalClosing() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO.links.email
  )}`;

  return (
    <section id="contact" className="chapter closing-chapter">
      <div
        className="chapter-bg-media"
        style={{
          backgroundImage: 'url(/images/hero-scenery.jpg)',
          opacity: 0.34,
          filter: 'saturate(0.75) brightness(0.65)',
        }}
        aria-hidden="true"
      />
      <div
        className="chapter-bg-scrim"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,10,0.92) 0%, rgba(8,8,10,0.55) 45%, rgba(8,8,10,0.92) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="chapter-inner">
        <div className="chapter-top">
          <span className="chapter-code">06 // CONTACT</span>
          <span className="chapter-code">OPEN TO WORK &amp; STUDIO INQUIRIES</span>
        </div>

        <h2 className="closing-headline">Let’s talk.</h2>

        <div className="closing-links">
          <div className="closing-link-group">
            <a
              href={PORTFOLIO.studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-link"
            >
              <span>{PORTFOLIO.studio.displayUrl}</span>
              <ArrowUpRight size={14} />
            </a>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-link"
            >
              <span>{PORTFOLIO.links.email}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="closing-link-group">
            {[
              { label: 'GitHub', href: PORTFOLIO.links.github },
              { label: 'LinkedIn', href: PORTFOLIO.links.linkedin },
              { label: 'X', href: PORTFOLIO.links.x },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-link"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>

        <footer className="footer-bar">
          <span>
            {PORTFOLIO.name} — 2nd Year ECE · Backend · Co-Founder, KiksStudios LLP · DevOps
          </span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </section>
  );
}
