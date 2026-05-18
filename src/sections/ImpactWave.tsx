import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ImpactWave() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.8;
    };
    resize();
    window.addEventListener('resize', resize);

    const waveCount = 5;
    const waveHeight = 80;
    const waveLength = 0.01;
    const phaseSpeed = 0.03;
    let phase = 0;

    const colors = ['#3B82F6', '#2563EB', '#22D3EE'];

    let animationId: number;
    let isActive = true;

    const drawWave = () => {
      if (!isActive) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      phase += phaseSpeed;

      for (let i = 0; i < waveCount; i++) {
        const yOffset = (i + 1) * 80;
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 5) {
          const y =
            Math.sin(x * waveLength + phase + i) * waveHeight + yOffset;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = colors[i % colors.length];
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.4;
        ctx.stroke();
      }

      animationId = requestAnimationFrame(drawWave);
    };

    drawWave();

    return () => {
      isActive = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !canvasRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        canvasRef.current,
        { x: '-50%' },
        {
          x: '0%',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="wave"
      ref={sectionRef}
      className="section-shell w-full relative overflow-hidden"
      style={{ height: '80vh', background: '#0A192F' }}
    >
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.06) 0%, transparent 70%)',
        }}
      />

      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />

      <div
        className="relative flex items-center h-full"
        style={{ zIndex: 10, paddingLeft: '10vw' }}
      >
        <div className="max-w-[480px]">
          <h2
            className="font-semibold text-[#E0E6F1]"
            style={{
              fontSize: '40px',
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              marginBottom: '20px',
              textShadow: '0 0 30px rgba(2,11,30,0.8)',
            }}
          >
            Technology With Purpose
          </h2>
          <p
            className="text-[#7B8EB8]"
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              textShadow: '0 0 30px rgba(2,11,30,0.8)',
            }}
          >
            Every solution we engineer is designed to drive measurable
            outcomes — from operational efficiency to market expansion and
            community impact.
          </p>
        </div>
      </div>
    </section>
  );
}
