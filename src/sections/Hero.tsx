import { useRef, useEffect } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let isActive = true;
    let lastFrame = 0;
    const fpsInterval = 1000 / 24;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;

    const resize = () => {
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      canvas.width = Math.floor(viewportWidth * pixelRatio);
      canvas.height = Math.floor(viewportHeight * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const fontSize = 14;
    let columns = Math.floor(viewportWidth / fontSize);
    let drops: number[] = new Array(columns).fill(1);

    const chars = '0123456789ABCDEF<>/\\{}[]|;:.';
    const colors = ['#0A192F', '#112240', '#1D4ED8', '#3B82F6', '#60A5FA'];

    const draw = (timestamp: number) => {
      if (!isActive) return;
      if (document.visibilityState !== 'visible') {
        animationId = requestAnimationFrame(draw);
        return;
      }
      if (timestamp - lastFrame < fpsInterval) {
        animationId = requestAnimationFrame(draw);
        return;
      }
      lastFrame = timestamp;

      // Update columns on resize
      if (Math.floor(viewportWidth / fontSize) !== columns) {
        columns = Math.floor(viewportWidth / fontSize);
        const newDrops = new Array(columns).fill(1);
        for (let i = 0; i < Math.min(drops.length, columns); i++) {
          newDrops[i] = drops[i];
        }
        drops = newDrops;
      }

      ctx.fillStyle = 'rgba(2, 11, 30, 0.07)';
      ctx.fillRect(0, 0, viewportWidth, viewportHeight);

      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < columns; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        for (let colorIndex = 0; colorIndex < 5; colorIndex++) {
          ctx.fillStyle = colors[colorIndex];
          ctx.fillText(text, x, y - colorIndex * fontSize);
        }

        if (drops[i] * fontSize > viewportHeight && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      isActive = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full flex items-center justify-center"
      style={{ minHeight: '100vh', background: '#020B1E' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />

      <div
        className="relative text-center px-6 max-w-[900px]"
        style={{ zIndex: 10 }}
      >
        <h1
          className="kinetic-text font-black uppercase text-[#E0E6F1] text-shadow-hero"
          style={{
            fontSize: 'clamp(48px, 12vw, 140px)',
            letterSpacing: '0.04em',
            lineHeight: 1.1,
            marginBottom: '24px',
          }}
        >
          INNOVATE
        </h1>

        <h2
          className="font-bold text-[#E0E6F1] text-shadow-hero"
          style={{
            fontSize: 'clamp(28px, 4vw, 56px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: '24px',
          }}
        >
          Technology That Transforms<br />Your Business
        </h2>

        <p
          className="text-[#7B8EB8] mx-auto"
          style={{
            fontSize: '16px',
            lineHeight: 1.6,
            maxWidth: '600px',
            marginBottom: '40px',
            textShadow: '0 0 30px rgba(2,11,30,0.8)',
          }}
        >
          Corevex Tech Solutions delivers cutting-edge software, AI integration, and digital strategies that help modern enterprises scale with confidence.
        </p>

        <a
          href="#services"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-block font-medium text-white rounded-full transition-all duration-300"
          style={{
            background: '#3B82F6',
            padding: '16px 40px',
            fontSize: '16px',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.background = '#22D3EE';
            (e.target as HTMLElement).style.color = '#020B1E';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.background = '#3B82F6';
            (e.target as HTMLElement).style.color = '#FFFFFF';
          }}
        >
          Explore Our Solutions
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        style={{ zIndex: 10 }}
      >
        <div
          className="w-px h-[60px] relative"
          style={{ background: 'rgba(59,130,246,0.4)' }}
        >
          <div
            className="scroll-indicator-dot absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3B82F6]"
            style={{ top: 0 }}
          />
        </div>
      </div>
    </section>
  );
}
