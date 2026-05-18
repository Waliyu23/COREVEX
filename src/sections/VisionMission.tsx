import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VisionMission() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 40%',
              scrub: true,
            },
          }
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 40%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="section-shell w-full"
      style={{ background: '#0A192F', padding: '120px 0' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px]">
          {/* Mission */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <div
              className="font-medium uppercase text-[#3B82F6] mb-4"
              style={{ fontSize: '14px', letterSpacing: '0.08em' }}
            >
              OUR MISSION
            </div>
            <h3
              className="font-semibold text-[#E0E6F1] mb-4"
              style={{
                fontSize: '32px',
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              Empowering Businesses Through Innovation
            </h3>
            <p
              className="text-[#7B8EB8]"
              style={{ fontSize: '16px', lineHeight: 1.6 }}
            >
              To provide innovative, reliable, and result-driven technology
              solutions that empower businesses to grow, improve efficiency, and
              succeed in the digital era while creating impactful software
              products that solve real-world problems.
            </p>
          </div>

          {/* Vision */}
          <div ref={rightRef} style={{ opacity: 0 }}>
            <div
              className="font-medium uppercase text-[#3B82F6] mb-4"
              style={{ fontSize: '14px', letterSpacing: '0.08em' }}
            >
              OUR VISION
            </div>
            <h3
              className="font-semibold text-[#E0E6F1] mb-4"
              style={{
                fontSize: '32px',
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              A Leading Ghana Technology Force
            </h3>
            <p
              className="text-[#7B8EB8]"
              style={{ fontSize: '16px', lineHeight: 1.6 }}
            >
              To become a leading Ghana technology company recognised for
              delivering innovative digital services and building impactful
              software solutions that transform businesses and communities
              globally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
