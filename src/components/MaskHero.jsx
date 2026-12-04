import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function MaskHero() {
  const stageRef = useRef(null);
  const innerSceneryRef = useRef(null);
  const revealRef = useRef(null);
  const cueRef = useRef(null);
  const signalCanvasRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const stateRef = useRef({ progress: 0 });
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const [revealInteractive, setRevealInteractive] = useState(false);

  // Combined 60fps canvas loop: background harmonic signal lines + glitch-free scenic BHUMITH cutout
  useEffect(() => {
    const sigCanvas = signalCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!sigCanvas || !maskCanvas) return;

    const sigCtx = sigCanvas.getContext('2d');
    const maskCtx = maskCanvas.getContext('2d');

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const img = new Image();
    let imgReady = false;
    img.onload = () => {
      imgReady = true;
    };
    img.src = `${import.meta.env.BASE_URL}images/hero-scenery.jpg`;

    // Trigger re-measure once webfont is ready
    document.fonts?.ready?.then(() => {
      // Next RAF frame automatically uses loaded Barlow Condensed
    });

    const resize = () => {
      const rect = sigCanvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      sigCanvas.width = Math.max(1, Math.floor(w * dpr));
      sigCanvas.height = Math.max(1, Math.floor(h * dpr));
      sigCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      maskCanvas.width = Math.max(1, Math.floor(w * dpr));
      maskCanvas.height = Math.max(1, Math.floor(h * dpr));
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    let smoothX = 0.5;
    let smoothY = 0.5;

    const drawCoverImage = (ctx, image, cw, ch) => {
      const iw = image.naturalWidth || 1600;
      const ih = image.naturalHeight || 900;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.drawImage(image, dx, dy, dw, dh);
    };

    const draw = () => {
      t += 0.0075;
      const p = pointerRef.current;
      smoothX += (p.x - smoothX) * 0.05;
      smoothY += (p.y - smoothY) * 0.05;
      const scrollP = stateRef.current.progress;

      // ------------------------------------------------------------------
      // 1. Background harmonic signal waves (visible inside BHUMITH & after zoom)
      // ------------------------------------------------------------------
      sigCtx.clearRect(0, 0, w, h);

      const lx = w * (0.35 + smoothX * 0.3);
      const ly = h * (0.35 + smoothY * 0.25);
      const glow = sigCtx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(w, h) * 0.55);
      glow.addColorStop(0, 'rgba(243, 241, 236, 0.11)');
      glow.addColorStop(1, 'rgba(8, 8, 10, 0)');
      sigCtx.fillStyle = glow;
      sigCtx.fillRect(0, 0, w, h);

      const lines = 14;
      const spacing = h / (lines + 3);
      for (let i = 0; i < lines; i++) {
        const baseY = spacing * (i + 2) + (scrollP - 0.5) * -32 * ((i % 3) + 1) * 0.25;
        sigCtx.beginPath();
        const segs = 68;
        for (let s = 0; s <= segs; s++) {
          const nx = s / segs;
          const x = nx * w;
          const distCursor = Math.hypot(nx - smoothX, baseY / Math.max(1, h) - smoothY);
          const influence = Math.exp(-distCursor * distCursor * 14);
          const amp = (5 + i * 0.55) * (1 - scrollP * 0.35) + influence * 22;
          const y =
            baseY +
            Math.sin(nx * 5.0 + t * 1.35 + i * 0.44) * amp +
            Math.cos(nx * 9.8 - t * 0.85 + i * 0.2) * (amp * 0.28);
          if (s === 0) sigCtx.moveTo(x, y);
          else sigCtx.lineTo(x, y);
        }
        const alpha = 0.05 + (i / lines) * 0.11;
        sigCtx.strokeStyle = `rgba(243, 241, 236, ${alpha.toFixed(3)})`;
        sigCtx.lineWidth = i % 4 === 0 ? 1.0 : 0.6;
        sigCtx.stroke();
      }

      // ------------------------------------------------------------------
      // 2. Glitch-free Canvas Scenic Curtain + BHUMITH cutout zoom
      // ------------------------------------------------------------------
      maskCtx.clearRect(0, 0, w, h);

      const zoomPhase = Math.min(1, Math.max(0, scrollP / 0.62));
      const curtainAlpha =
        scrollP < 0.44 ? 1 : Math.max(0, 1 - (scrollP - 0.44) / 0.17);

      if (curtainAlpha > 0.002) {
        const isMobile = w < 640;
        const zoomScale = 1 + Math.pow(zoomPhase, 2.35) * (isMobile ? 22 : 18);
        const fontSize = isMobile
          ? Math.min(w * 0.275, h * 0.34, 180)
          : Math.min(w * 0.23, h * 0.38, 360);

        maskCtx.save();
        maskCtx.globalAlpha = curtainAlpha;
        maskCtx.translate(w * 0.5, h * 0.52);
        maskCtx.scale(zoomScale, zoomScale);
        maskCtx.translate(-w * 0.5, -h * 0.52);

        // Draw full-bleed scenic twilight photograph (fallback dark slate while loading)
        if (imgReady) {
          drawCoverImage(maskCtx, img, w, h);
        } else {
          maskCtx.fillStyle = '#181c26';
          maskCtx.fillRect(0, 0, w, h);
        }

        // Subtle atmospheric film grade over the scenery
        const grade = maskCtx.createLinearGradient(0, 0, 0, h);
        grade.addColorStop(0, 'rgba(10, 12, 18, 0.26)');
        grade.addColorStop(0.55, 'rgba(10, 12, 18, 0.08)');
        grade.addColorStop(1, 'rgba(8, 8, 10, 0.46)');
        maskCtx.fillStyle = grade;
        maskCtx.fillRect(0, 0, w, h);

        // Carve monumental BHUMITH transparently out of the scenery
        maskCtx.font = `800 ${fontSize}px "Barlow Condensed", "Arial Narrow", sans-serif`;
        maskCtx.textAlign = 'center';
        maskCtx.textBaseline = 'middle';

        maskCtx.globalCompositeOperation = 'destination-out';
        maskCtx.fillStyle = '#000';
        maskCtx.fillText('BHUMITH', w * 0.5, h * 0.52);

        // Crisp hairline rim around the carved typography
        maskCtx.globalCompositeOperation = 'source-over';
        maskCtx.strokeStyle = 'rgba(243, 241, 236, 0.34)';
        maskCtx.lineWidth = Math.max(0.6, 1.3 / Math.sqrt(zoomScale));
        maskCtx.strokeText('BHUMITH', w * 0.5, h * 0.52);

        maskCtx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // GSAP ScrollTrigger pinned choreography driving smooth scrubbed progress
  useEffect(() => {
    const isSmall = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: isSmall ? '+=135%' : '+=190%',
          pin: true,
          scrub: isSmall ? 0.65 : 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setRevealInteractive(self.progress > 0.55);
          },
        },
      });

      // Scrub the canvas zoom state smoothly with GSAP's scrub lag
      tl.to(stateRef.current, { progress: 1, duration: 1, ease: 'none' }, 0);

      tl.to(cueRef.current, { opacity: 0, y: 12, duration: 0.16, ease: 'none' }, 0);

      tl.fromTo(
        innerSceneryRef.current,
        { scale: 1.14, opacity: 0.15 },
        { scale: 1.02, opacity: 0.42, duration: 0.85, ease: 'none' },
        0.15
      );

      tl.to(
        revealRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          ease: 'power2.out',
        },
        0.54
      );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = (e.clientX - rect.left) / Math.max(1, rect.width);
    pointerRef.current.y = (e.clientY - rect.top) / Math.max(1, rect.height);
  };

  const handleTouchMove = (e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = (touch.clientX - rect.left) / Math.max(1, rect.width);
    pointerRef.current.y = (touch.clientY - rect.top) / Math.max(1, rect.height);
  };

  return (
    <section
      id="top"
      ref={stageRef}
      className="hero-pin-stage"
      onPointerMove={handlePointerMove}
      onTouchMove={handleTouchMove}
    >
      <div
        ref={innerSceneryRef}
        className="hero-inner-scenery"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-scenery.jpg)` }}
        aria-hidden="true"
      />

      <canvas ref={signalCanvasRef} className="hero-signal-canvas" aria-hidden="true" />

      {/* Viewport-sized Canvas Scenic Mask Curtain (zero Chromium GPU tile glitches) */}
      <canvas ref={maskCanvasRef} className="hero-mask-canvas" aria-hidden="true" />

      <div ref={cueRef} className="scroll-cue">
        <span>Scroll</span>
        <span className="scroll-cue-bar" />
      </div>

      <div
        ref={revealRef}
        className={`hero-reveal-layer ${revealInteractive ? 'interactive' : ''}`}
      >
        <p className="hero-kicker">00 // {PORTFOLIO.subtitle}</p>
        <h1 className="hero-statement">
          Second-year <strong>Electronics &amp; Communication Engineering</strong> student. I engineer{' '}
          <strong>backends</strong> that stay fast under pressure, co-founded{' '}
          <strong>{PORTFOLIO.studio.name}</strong>, learn <strong>DevOps</strong>, and build{' '}
          <strong>{PORTFOLIO.stealth.name}</strong> quietly.
        </h1>

        <div className="hero-meta-row">
          <span>SCROLL TO EXPLORE CHAPTERS</span>
          <a
            href={PORTFOLIO.studio.url}
            target="_blank"
            rel="noopener noreferrer"
            className="arch-link"
          >
            <span>{PORTFOLIO.studio.displayUrl}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
