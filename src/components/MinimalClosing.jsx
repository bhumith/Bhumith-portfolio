import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export default function MinimalClosing() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [beamBoost, setBeamBoost] = useState(false);
  const [flashPulse, setFlashPulse] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO.links.email
  )}`;

  const handleCopyEmail = async (e) => {
    if (e) e.preventDefault();
    try {
      await navigator.clipboard.writeText(PORTFOLIO.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Silky spring-lerped Cursor Spotlight Photo Reveal + gentle idle drift on touch/mobile
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const state = {
      x: 50,
      y: 48,
      tx: 50,
      ty: 48,
      active: false,
    };
    let rafId = 0;

    const updateFromClientXY = (clientX, clientY) => {
      const rect = section.getBoundingClientRect();
      const px = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const py = ((clientY - rect.top) / Math.max(1, rect.height)) * 100;
      state.tx = Math.max(0, Math.min(100, px));
      state.ty = Math.max(0, Math.min(100, py));
      state.active = true;

      if (headlineRef.current && window.innerWidth >= 768) {
        const nx = (state.tx / 100 - 0.5) * 2;
        const ny = (state.ty / 100 - 0.5) * 2;
        headlineRef.current.style.transform = `translate3d(${(nx * 9).toFixed(2)}px, ${(ny * 5).toFixed(2)}px, 0)`;
      }
    };

    const onPointerMove = (e) => updateFromClientXY(e.clientX, e.clientY);

    let touchIdleTimer = 0;
    const onTouch = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      updateFromClientXY(touch.clientX, touch.clientY);
      clearTimeout(touchIdleTimer);
      touchIdleTimer = window.setTimeout(() => {
        state.active = false;
      }, 2600);
    };

    const onPointerLeave = () => {
      state.active = false;
      if (headlineRef.current) {
        headlineRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    };

    const onClick = () => {
      setFlashPulse(true);
      setTimeout(() => setFlashPulse(false), 480);
    };

    section.addEventListener('pointermove', onPointerMove);
    section.addEventListener('pointerleave', onPointerLeave);
    section.addEventListener('touchstart', onTouch, { passive: true });
    section.addEventListener('touchmove', onTouch, { passive: true });
    section.addEventListener('click', onClick);

    const tick = (now) => {
      // Gentle autonomous studio lamp drift when cursor/finger isn't touching
      if (!state.active) {
        const t = now * 0.00038;
        state.tx = 50 + Math.sin(t) * 22;
        state.ty = 46 + Math.cos(t * 0.75) * 14;
      }

      state.x += (state.tx - state.x) * 0.1;
      state.y += (state.ty - state.y) * 0.1;

      section.style.setProperty('--spot-x', `${state.x.toFixed(2)}%`);
      section.style.setProperty('--spot-y', `${state.y.toFixed(2)}%`);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearTimeout(touchIdleTimer);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('touchstart', onTouch);
      section.removeEventListener('touchmove', onTouch);
      section.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`chapter closing-chapter ${beamBoost ? 'beam-boost' : ''} ${flashPulse ? 'beam-flash' : ''}`}
    >
      {/* Subtle ghost silhouette visible in obsidian darkness */}
      <div
        className="closing-photo-ghost"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/contact-nocturne.jpg), url(${import.meta.env.BASE_URL}images/backend-arch.jpg)`,
        }}
        aria-hidden="true"
      />

      {/* Cursor-masked high-contrast monochrome architectural scenery reveal */}
      <div
        className="closing-photo-reveal"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/contact-nocturne.jpg), url(${import.meta.env.BASE_URL}images/backend-arch.jpg)`,
        }}
        aria-hidden="true"
      />

      {/* Warm studio lamp rim halation following cursor */}
      <div className="closing-lamp-glow" aria-hidden="true" />

      {/* Soft top/bottom vignette so typography stays razor-sharp */}
      <div className="closing-vignette" aria-hidden="true" />

      <div className="chapter-inner">
        <div className="chapter-top">
          <span className="chapter-code">06 // CONTACT</span>
          <span className="chapter-code">
            {copied ? 'EMAIL COPIED TO CLIPBOARD ✓' : 'OPEN TO WORK & STUDIO INQUIRIES'}
          </span>
        </div>

        <button
          type="button"
          ref={headlineRef}
          className="closing-headline closing-headline-btn"
          onClick={handleCopyEmail}
          onMouseEnter={() => setBeamBoost(true)}
          onMouseLeave={() => setBeamBoost(false)}
          title="Click to copy bhumith@kiksstudios.com"
        >
          Let’s talk.
        </button>

        <div
          className="closing-links"
          onMouseEnter={() => setBeamBoost(true)}
          onMouseLeave={() => setBeamBoost(false)}
        >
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

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`arch-link closing-inline-copy ${copied ? 'copied' : ''}`}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy Mail'}</span>
            </button>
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
