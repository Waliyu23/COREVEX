import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const row1Images = ['/images/img-2.jpg', '/images/img-3.jpg', '/images/img-4.jpg', '/images/img-5.jpg'];
const row2Images = ['/images/img-6.jpg', '/images/img-7.jpg', '/images/img-8.jpg', '/images/img-9.jpg'];
const row3Images = ['/images/img-10.jpg', '/images/img-11.jpg', '/images/img-12.jpg', '/images/img-1.jpg'];

export default function PerspectiveShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Row 1
      if (row1Ref.current) {
        const cards = row1Ref.current.querySelectorAll('.flip-card');
        gsap.fromTo(
          cards,
          { rotateX: 35, rotateY: 45, translateZ: -400, opacity: 0.3 },
          {
            rotateX: 0,
            rotateY: 0,
            translateZ: 0,
            opacity: 1,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: row1Ref.current,
              start: 'top 85%',
              end: 'top 20%',
              scrub: true,
            },
          }
        );
      }

      // Row 2
      if (row2Ref.current) {
        const cards = row2Ref.current.querySelectorAll('.flip-card');
        gsap.fromTo(
          cards,
          { rotateX: 45, rotateY: -30, translateZ: -500, opacity: 0.3 },
          {
            rotateX: 0,
            rotateY: 0,
            translateZ: 0,
            opacity: 1,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: row2Ref.current,
              start: 'top 85%',
              end: 'top 20%',
              scrub: true,
            },
          }
        );
      }

      // Row 3
      if (row3Ref.current) {
        const cards = row3Ref.current.querySelectorAll('.flip-card');
        gsap.fromTo(
          cards,
          { rotateX: 55, rotateY: 55, translateZ: -600, opacity: 0.3 },
          {
            rotateX: 0,
            rotateY: 0,
            translateZ: 0,
            opacity: 1,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: row3Ref.current,
              start: 'top 85%',
              end: 'top 20%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderRow = (images: string[], rowRef: React.RefObject<HTMLDivElement | null>) => (
    <div
      ref={rowRef}
      className="flex gap-6 justify-center flex-nowrap"
      style={{ perspective: '1500px', perspectiveOrigin: '50% 50%' }}
    >
      {images.map((img, i) => (
        <div
          key={i}
          className="flip-card flex-shrink-0 overflow-hidden group"
          style={{
            width: '200px',
            height: '260px',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            transformStyle: 'preserve-3d',
            transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1), box-shadow 0.4s ease, border-color 0.4s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.transform = 'scale(1.05) translateZ(40px)';
            el.style.boxShadow = '0 30px 80px rgba(0,0,0,0.6)';
            el.style.borderColor = 'rgba(59,130,246,0.3)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.transform = '';
            el.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4)';
            el.style.borderColor = 'rgba(255,255,255,0.08)';
          }}
        >
          <img
            src={img}
            alt="Technology showcase"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="section-shell w-full"
      style={{
        background: '#020B1E',
        padding: '120px 0',
        perspective: '1500px',
        perspectiveOrigin: '50% 50%',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-[60px]">
          <h2
            className="font-semibold text-[#E0E6F1]"
            style={{
              fontSize: '40px',
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              marginBottom: '16px',
            }}
          >
            Transforming Industries
          </h2>
          <p
            className="text-[#7B8EB8] mx-auto"
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              maxWidth: '600px',
            }}
          >
            From real estate platforms to educational systems, our technology
            reshapes how industries operate.
          </p>
        </div>

        <div className="flex flex-col gap-6 items-center overflow-x-auto pb-4">
          {renderRow(row1Images, row1Ref)}
          {renderRow(row2Images, row2Ref)}
          {renderRow(row3Images, row3Ref)}
        </div>
      </div>
    </section>
  );
}
