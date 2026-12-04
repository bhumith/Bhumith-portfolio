import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO } from '../data/portfolio';

const CHAPTERS = [
  { num: '00', title: 'Intro', target: '#top' },
  { num: '01', title: 'Backend', target: '#backend' },
  { num: '02', title: 'KiksStudios LLP', target: '#studio' },
  { num: '03', title: 'Recyklo', target: '#recyklo' },
  { num: '04', title: 'Practice', target: '#disciplines' },
  { num: '05', title: 'Works & Experience', target: '#works' },
  { num: '06', title: 'Contact', target: '#contact' },
];

export default function MinimalNav() {
  const [open, setOpen] = useState(false);
  const [pct, setPct] = useState('00');
  const fillRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      setPct(String(Math.round(ratio * 100)).padStart(2, '0'));
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${ratio})`;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock background scroll on phones while the fullscreen chapter Index overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const jumpTo = (selector) => {
    setOpen(false);
    if (selector === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="progress-rail" aria-hidden="true">
        <div ref={fillRef} className="progress-fill" />
      </div>

      <header className="corner-nav">
        <a
          href="#top"
          className="wordmark"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('#top');
          }}
        >
          {PORTFOLIO.name}
        </a>

        <div className="corner-right">
          <span className="scroll-readout">{pct}%</span>
          <button
            type="button"
            className={`menu-trigger ${open ? 'open' : ''}`}
            aria-expanded={open}
            aria-controls="index-overlay"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? 'Close' : 'Index'}</span>
            <span className="menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <nav
        id="index-overlay"
        className={`index-overlay ${open ? 'open' : ''}`}
        aria-label="Chapters"
        aria-hidden={!open}
      >
        <ul className="index-list">
          {CHAPTERS.map((c) => (
            <li key={c.num} className="index-item">
              <button
                type="button"
                className="index-link"
                onClick={() => jumpTo(c.target)}
              >
                <span className="index-title">{c.title}</span>
                <span className="index-num">{c.num}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="index-footer">
          <span>2ND YEAR EC · BACKEND ENGINEER · DEVOPS</span>
          <a href={PORTFOLIO.studio.url} target="_blank" rel="noopener noreferrer">
            {PORTFOLIO.studio.displayUrl} ↗
          </a>
        </div>
      </nav>
    </>
  );
}
