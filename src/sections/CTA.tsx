import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="section-shell w-full text-center"
      style={{ background: '#020B1E', padding: '100px 0' }}
    >
      <div ref={contentRef} className="max-w-[700px] mx-auto px-6" style={{ opacity: 0 }}>
        <h2
          className="font-semibold text-[#E0E6F1]"
          style={{
            fontSize: '40px',
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
            marginBottom: '16px',
          }}
        >
          Ready to Transform Your Business?
        </h2>
        <p
          className="text-[#7B8EB8]"
          style={{
            fontSize: '16px',
            lineHeight: 1.6,
            marginBottom: '40px',
          }}
        >
          Let's discuss how Corevex can architect your next digital
          breakthrough.
        </p>

        <a
          href="https://wa.me/233556600270?text=Hello%20Corevex%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noreferrer"
          className="inline-block font-medium text-white rounded-full transition-all duration-300"
          style={{
            background: '#3B82F6',
            padding: '18px 48px',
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
          Start a Conversation
        </a>

        <div className="mt-6">
          <a
            href="mailto:corevextechsolutions@gmail.com"
            className="text-[#7B8EB8] hover:text-[#3B82F6] transition-colors duration-300"
            style={{ fontSize: '15px' }}
          >
            corevextechsolutions@gmail.com
          </a>
          <div
            className="text-[#7B8EB8] mt-3"
            style={{ fontSize: '15px' }}
          >
            <a
              href="https://wa.me/233556600270?text=Hello%20Corevex%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
              className="hover:text-[#3B82F6] transition-colors duration-300"
            >
              Call/WhatsApp: +233556600270
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
