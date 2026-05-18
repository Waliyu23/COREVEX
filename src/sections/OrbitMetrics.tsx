import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function OrbitMetrics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setCounter((prev) => prev + Math.floor(Math.random() * 9) + 1);
    }, 120);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const speed = 1 + Math.abs(self.getVelocity() / 1000) * 0.5;
          document.querySelectorAll<HTMLElement>('.orbit-number').forEach((el) => {
            el.style.animationDuration = 12 / speed + 's';
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const orbitNumbers = [
    { num: '7', delay: '-2s' },
    { num: '3', delay: '-4s' },
    { num: '1', delay: '-6s' },
    { num: '9', delay: '-8s' },
    { num: '5', delay: '-10s' },
    { num: '2', delay: '-12s' },
  ];

  return (
    <section
      id="orbit"
      ref={sectionRef}
      className="section-shell w-full flex items-center justify-center relative overflow-hidden"
      style={{
        minHeight: '100vh',
        background: '#020B1E',
      }}
    >
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative flex items-center justify-center" style={{ width: 340, height: 240 }}>
        {/* SVG ellipse path */}
        <svg
          width="300"
          height="160"
          viewBox="0 0 300 160"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <ellipse
            cx="150"
            cy="80"
            rx="150"
            ry="80"
            fill="none"
            stroke="rgba(59,130,246,0.1)"
            strokeWidth="1"
          />
        </svg>

        {/* Orbiting numbers */}
        {orbitNumbers.map((item, i) => (
          <div
            key={i}
            className="orbit-number absolute top-0 left-0 font-bold text-[20px] text-[#3B82F6]"
            style={{
              textShadow: '0 0 12px rgba(59,130,246,0.6)',
              animationDelay: item.delay,
            }}
          >
            {item.num}
          </div>
        ))}

        {/* Central card */}
        <div
          ref={cardRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center"
          style={{
            width: '320px',
            height: '200px',
            background: 'rgba(10,25,47,0.6)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(59,130,246,0.2)',
            borderRadius: '20px',
            boxShadow:
              '0 0 40px rgba(59,130,246,0.15), inset 0 0 20px rgba(59,130,246,0.05)',
            opacity: 0,
          }}
        >
          <div
            className="font-bold text-[#E0E6F1]"
            style={{
              fontSize: '56px',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
            aria-hidden="true"
          >
            {counter.toString().padStart(4, '0')}
          </div>
          <span className="sr-only">Over {counter} solutions delivered</span>
          <div
            className="font-medium text-[#7B8EB8] uppercase mt-2"
            style={{
              fontSize: '14px',
              letterSpacing: '0.08em',
            }}
          >
            Solutions Delivered
          </div>
        </div>
      </div>
    </section>
  );
}
