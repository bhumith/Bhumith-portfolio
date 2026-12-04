import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;
const REEL_IMAGES = [
  `${BASE}images/hero-scenery.jpg`,
  `${BASE}images/backend-arch.jpg`,
  `${BASE}images/recyclo-monolith.jpg`,
];

export default function EditorialChapters() {
  const rootRef = useRef(null);
  const backendBgRef = useRef(null);
  const pulseCanvasRef = useRef(null);
  const pulsesRef = useRef([]);

  const studioFrameRef = useRef(null);
  const studioPhotoRef = useRef(null);

  const stealthRef = useRef(null);
  const stealthBgRef = useRef(null);

  const reelSectionRef = useRef(null);
  const reelTrackRef = useRef(null);
  const reelProgressRef = useRef(null);

  const [activeEpId, setActiveEpId] = useState(PORTFOLIO.endpoints[0].id);
  const [reelIndex, setReelIndex] = useState('01');
  const [weTab, setWeTab] = useState('all');
  const [openWorkId, setOpenWorkId] = useState(PORTFOLIO.works[0].id);

  const activeEp =
    PORTFOLIO.endpoints.find((e) => e.id === activeEpId) || PORTFOLIO.endpoints[0];

  // Live crisp architectural signal-pulse canvas behind Backend chapter
  useEffect(() => {
    const canvas = pulseCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const tracks = [0.22, 0.38, 0.54, 0.72, 0.86];

    // Gentle ambient heartbeat pulse
    const ambientTimer = setInterval(() => {
      if (pulsesRef.current.length < 6) {
        pulsesRef.current.push({
          lane: Math.floor(Math.random() * tracks.length),
          x: -0.1,
          speed: 0.005 + Math.random() * 0.004,
          len: 0.14 + Math.random() * 0.08,
          bright: 0.38,
        });
      }
    }, 1800);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Hairline horizontal architectural signal buses
      ctx.lineWidth = 0.75;
      tracks.forEach((ry) => {
        const y = ry * h;
        ctx.strokeStyle = 'rgba(243, 241, 236, 0.06)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      });

      // Vertical tick intersections
      [0.2, 0.5, 0.8].forEach((rx) => {
        const x = rx * w;
        ctx.strokeStyle = 'rgba(243, 241, 236, 0.045)';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      });

      // Active crisp white signal packets racing along lanes
      for (let i = pulsesRef.current.length - 1; i >= 0; i--) {
        const p = pulsesRef.current[i];
        p.x += p.speed;
        if (p.x - p.len > 1.05) {
          pulsesRef.current.splice(i, 1);
          continue;
        }
        const y = tracks[p.lane] * h;
        const headX = p.x * w;
        const tailX = (p.x - p.len) * w;
        const grad = ctx.createLinearGradient(tailX, y, headX, y);
        grad.addColorStop(0, 'rgba(243, 241, 236, 0)');
        grad.addColorStop(0.75, `rgba(243, 241, 236, ${p.bright * 0.55})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${p.bright})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tailX, y);
        ctx.lineTo(headX, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${p.bright})`;
        ctx.fillRect(headX - 2, y - 2, 4, 4);
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(ambientTimer);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const triggerEndpoint = (epId, idx) => {
    setActiveEpId(epId);
    // Dispatch two sharp architectural signal pulses on click
    pulsesRef.current.push(
      { lane: idx % 5, x: 0, speed: 0.016, len: 0.22, bright: 0.92 },
      { lane: (idx + 2) % 5, x: -0.08, speed: 0.012, len: 0.16, bright: 0.6 }
    );
  };

  // GSAP ScrollTrigger Choreography across all chapters
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Monumental heading clip-path wipes
      gsap.utils.toArray('.js-wipe').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)', y: 36, opacity: 0.2 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Parallax depth on Backend brutalist plate
      if (backendBgRef.current) {
        gsap.fromTo(
          backendBgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: '#backend',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // Rockstar VI scroll-scrubbed architectural frame wipe for Kiks Studios
      if (studioFrameRef.current && studioPhotoRef.current) {
        gsap.fromTo(
          studioFrameRef.current,
          { clipPath: 'inset(11% 7% 11% 7%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: studioFrameRef.current,
              start: 'top 92%',
              end: 'top 20%',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          studioPhotoRef.current,
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1.02,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: studioFrameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // Subtle slow zoom on Recyclo monolith backdrop
      if (stealthBgRef.current) {
        gsap.fromTo(
          stealthBgRef.current,
          { scale: 1.14, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: '#recyklo',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }

      // Pinned horizontal-scroll editorial reel (Disciplines — exact flush math on desktop & mobile!)
      if (reelSectionRef.current && reelTrackRef.current) {
        const getScrollDistance = () => {
          const pad = parseFloat(window.getComputedStyle(reelTrackRef.current).paddingLeft) || 20;
          return Math.max(0, reelTrackRef.current.scrollWidth - window.innerWidth + pad);
        };

        gsap.to(reelTrackRef.current, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: reelSectionRef.current,
            start: 'top top',
            end: () => `+=${Math.max(window.innerWidth < 768 ? 640 : 900, getScrollDistance() * 1.1)}`,
            pin: true,
            scrub: window.innerWidth < 768 ? 0.65 : 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (reelProgressRef.current) {
                reelProgressRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                PORTFOLIO.disciplines.length,
                Math.max(1, Math.round(self.progress * (PORTFOLIO.disciplines.length - 1)) + 1)
              );
              setReelIndex(String(idx).padStart(2, '0'));
            },
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleStealthMove = (e) => {
    const el = stealthRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  };

  const handleStealthLeave = () => {
    const el = stealthRef.current;
    if (!el) return;
    el.style.setProperty('--sx', '-400px');
    el.style.setProperty('--sy', '-400px');
  };

  return (
    <div ref={rootRef}>
      {/* ================================================================
          CHAPTER 01 — BACKEND ARCHITECTURE (Brutalist Plate + Signal Pulse)
         ================================================================ */}
      <section id="backend" className="chapter backend-chapter">
        <div
          ref={backendBgRef}
          className="chapter-bg-media"
          style={{ backgroundImage: `url(${BASE}images/backend-arch.jpg)` }}
          aria-hidden="true"
        />
        <div
          className="chapter-bg-scrim"
          style={{
            background:
              'linear-gradient(110deg, rgba(8,8,10,0.86) 0%, rgba(8,8,10,0.62) 52%, rgba(8,8,10,0.82) 100%)',
          }}
          aria-hidden="true"
        />
        <canvas ref={pulseCanvasRef} className="signal-pulse-canvas" aria-hidden="true" />

        <div className="chapter-inner">
          <div className="chapter-top">
            <span className="chapter-code">01 // ARCHITECTURE</span>
            <span className="chapter-code">CORE SPECIALTY</span>
          </div>

          <h2 className="chapter-heading js-wipe" style={{ marginBottom: 'clamp(36px, 5vh, 64px)' }}>
            Backend.
          </h2>

          <div className="backend-grid">
            <div style={{ display: 'grid', gap: 22 }}>
              <p className="editorial-copy">
                I specialize in <strong>backend engineering</strong> — the architecture people
                never see until it breaks. Clean API contracts, intentional schemas, predictable
                auth, and servers built to hold under pressure.
              </p>
              <p className="editorial-copy" style={{ fontSize: '0.94rem' }}>
                Click any route to dispatch a live signal across the architecture and inspect the response.
              </p>
            </div>

            <div className="backend-console">
              <div className="endpoint-list" role="tablist" aria-label="Backend endpoints">
                {PORTFOLIO.endpoints.map((ep, idx) => {
                  const active = ep.id === activeEpId;
                  return (
                    <div key={ep.id} className="endpoint-row">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`endpoint-btn ${active ? 'active' : ''}`}
                        onClick={() => triggerEndpoint(ep.id, idx)}
                      >
                        <span className="endpoint-method">{ep.method}</span>
                        <span>{ep.path}</span>
                        <span style={{ fontSize: '0.72rem', opacity: active ? 1 : 0.45 }}>
                          {ep.latency}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="endpoint-drawer">
                <div className="endpoint-drawer-head">
                  <span>
                    {activeEp.method} {activeEp.path}
                  </span>
                  <span>
                    {activeEp.status} · {activeEp.latency}
                  </span>
                </div>
                <pre className="endpoint-pre">
                  {JSON.stringify(activeEp.payload, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 02 — KIKS STUDIOS (Daylight Travertine Polarity Flip)
         ================================================================ */}
      <section id="studio" className="chapter studio-chapter">
        <div className="chapter-inner">
          <div className="chapter-top">
            <span className="chapter-code">02 // COMPANY</span>
            <span className="chapter-code">{PORTFOLIO.studio.displayUrl}</span>
          </div>

          <div ref={studioFrameRef} className="studio-frame">
            <div
              ref={studioPhotoRef}
              className="studio-photo"
              style={{ backgroundImage: `url(${BASE}images/kiks-studio.jpg)` }}
              aria-hidden="true"
            />
            <div className="studio-scrim" aria-hidden="true" />

            <div className="studio-top-meta">
              <span className="studio-pill-tag">CO-FOUNDER · STUDIO</span>
              <span className="studio-pill-tag">{PORTFOLIO.studio.displayUrl}</span>
            </div>

            <div className="studio-content">
              <div className="studio-header-row">
                <h2 className="chapter-heading js-wipe">{PORTFOLIO.studio.name}</h2>

                <a
                  href={PORTFOLIO.studio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arch-link"
                >
                  <span>Visit {PORTFOLIO.studio.displayUrl}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <p className="editorial-copy" style={{ maxWidth: '48ch' }}>
                {PORTFOLIO.studio.statement}
              </p>

              <div className="studio-facts">
                {PORTFOLIO.studio.facts.map((f) => (
                  <div key={f.label} className="studio-fact">
                    <span className="studio-fact-label">{f.label}</span>
                    <span className="studio-fact-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 03 — RECYCLO (Shrouded Monolith + Fluted Optical Glass)
         ================================================================ */}
      <section
        id="recyklo"
        ref={stealthRef}
        className="chapter stealth-chapter"
        onPointerMove={handleStealthMove}
        onPointerLeave={handleStealthLeave}
      >
        <div
          ref={stealthBgRef}
          className="chapter-bg-media"
          style={{ backgroundImage: `url(${BASE}images/recyclo-monolith.jpg)` }}
          aria-hidden="true"
        />

        {/* Fluted ribbed optical glass veil */}
        <div className="fluted-glass-veil" aria-hidden="true" />

        {/* Subtle circular refraction lens following cursor */}
        <div
          className="stealth-lens"
          style={{ backgroundImage: `url(${BASE}images/recyclo-monolith.jpg)` }}
          aria-hidden="true"
        />

        <div className="chapter-inner">
          <div className="chapter-top">
            <span className="chapter-code">03 // STEALTH</span>
            <span className="chapter-code">{PORTFOLIO.stealth.status}</span>
          </div>

          <div className="stealth-stage">
            <div className="stealth-foreground">
              <div>
                <h2 className="chapter-heading js-wipe">{PORTFOLIO.stealth.name}</h2>
                <p className="editorial-copy" style={{ marginTop: 22 }}>
                  {PORTFOLIO.stealth.line}
                </p>
              </div>

              <div className="stealth-redacted">{PORTFOLIO.stealth.coords}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 04 — PINNED HORIZONTAL EDITORIAL REEL (Disciplines)
         ================================================================ */}
      <section id="disciplines" ref={reelSectionRef} className="reel-section">
        <div className="reel-header">
          <span className="chapter-code">04 // PRACTICE — SCROLL TO GLIDE</span>
          <span className="chapter-code">
            {reelIndex} / 0{PORTFOLIO.disciplines.length}
          </span>
        </div>

        <div className="reel-viewport">
          <div ref={reelTrackRef} className="reel-track">
            {PORTFOLIO.disciplines.map((d, idx) => (
              <article key={d.num} className="reel-plate">
                <div
                  className="reel-plate-bg"
                  style={{ backgroundImage: `url(${REEL_IMAGES[idx % REEL_IMAGES.length]})` }}
                  aria-hidden="true"
                />
                <div className="reel-plate-scrim" aria-hidden="true" />

                <div className="reel-plate-top">
                  <span className="reel-big-num">{d.num}</span>
                  <span className="chapter-code">{d.tag}</span>
                </div>

                <div className="reel-plate-bottom">
                  <h3 className="reel-plate-title">{d.title}</h3>
                  <p className="reel-plate-desc">{d.summary}</p>
                  {d.href ? (
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arch-link"
                    >
                      <span>{d.meta}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="chapter-code">{d.meta}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="reel-footer-bar">
          <span className="chapter-code">ELECTRONICS &amp; COMMUNICATION · BACKEND · DEVOPS</span>
          <div className="reel-progress-track">
            <div ref={reelProgressRef} className="reel-progress-fill" />
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 05 — WORKS & EXPERIENCE (Editorial Ledger)
         ================================================================ */}
      <section id="works" className="chapter we-chapter">
        <div className="chapter-inner">
          <div className="chapter-top">
            <span className="chapter-code">05 // TRACK RECORD</span>
            <span className="chapter-code">SELECTED WORKS &amp; EXPERIENCE</span>
          </div>

          <div className="we-header-row">
            <h2 className="chapter-heading js-wipe">Works &amp; Experience.</h2>

            <div className="we-tabs" role="tablist" aria-label="Filter works and experience">
              {[
                { id: 'all', label: 'All' },
                { id: 'works', label: 'Works' },
                { id: 'experience', label: 'Experience' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={weTab === tab.id}
                  className={`we-tab ${weTab === tab.id ? 'active' : ''}`}
                  onClick={() => setWeTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="we-layout">
            {(weTab === 'all' || weTab === 'works') && (
              <div>
                <div className="we-block-head">
                  <span className="chapter-code">SELECTED WORKS</span>
                  <span className="chapter-code">0{PORTFOLIO.works.length} ENTRIES</span>
                </div>

                <div className="we-list">
                  {PORTFOLIO.works.map((w) => {
                    const isOpen = openWorkId === w.id;
                    return (
                      <div key={w.id} className={`we-row ${isOpen ? 'open' : ''}`}>
                        <button
                          type="button"
                          className="we-work-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenWorkId(isOpen ? '' : w.id)}
                        >
                          <span className="chapter-code">{w.num}</span>
                          <span className="we-work-title">{w.title}</span>
                          <span className="chapter-code we-work-type-col">{w.type}</span>
                          <span className="chapter-code">{w.year}</span>
                        </button>

                        <div className="we-work-body">
                          <div className="we-work-body-inner">
                            <div className="we-work-detail">
                              <p>{w.summary}</p>
                              {w.href ? (
                                <a
                                  href={w.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="arch-link"
                                >
                                  <span>{w.linkLabel}</span>
                                  <ArrowUpRight size={14} />
                                </a>
                              ) : (
                                <span className="chapter-code">{w.stack}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {(weTab === 'all' || weTab === 'experience') && (
              <div>
                <div className="we-block-head">
                  <span className="chapter-code">EXPERIENCE &amp; TIMELINE</span>
                  <span className="chapter-code">0{PORTFOLIO.experience.length} ROLES</span>
                </div>

                <div className="we-list">
                  {PORTFOLIO.experience.map((item) => (
                    <div key={`${item.role}-${item.org}`} className="exp-row">
                      <span className="chapter-code">{item.period}</span>

                      <div>
                        <h3 className="exp-role">{item.role}</h3>
                        <div className="exp-org">
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                            >
                              <span>{item.org}</span>
                              <ArrowUpRight size={12} />
                            </a>
                          ) : (
                            item.org
                          )}
                        </div>
                      </div>

                      <p className="exp-detail">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
