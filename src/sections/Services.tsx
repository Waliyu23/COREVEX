import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrainCircuit,
  Code2,
  TrendingUp,
  Layout,
  Palette,
  Settings2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: BrainCircuit,
    title: 'AI & Chatbot Integration',
    description:
      'Intelligent conversational agents and LLM-powered automation tailored to your workflows.',
  },
  {
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Bespoke applications and enterprise systems built with modern architecture and clean engineering.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing & SEO',
    description:
      'Data-driven campaigns, search optimization, and brand growth strategies that deliver ROI.',
  },
  {
    icon: Layout,
    title: 'Website & App Development',
    description:
      'Responsive, high-performance digital products designed for engagement and conversion.',
  },
  {
    icon: Palette,
    title: 'Branding & Creative Media',
    description:
      'Visual identity systems, commercial media, and professional video editing that elevate your presence.',
  },
  {
    icon: Settings2,
    title: 'IT Support & Automation',
    description:
      'Business process automation and reliable infrastructure management so teams stay focused.',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-shell w-full"
      style={{ background: '#0A192F', padding: '120px 0' }}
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
            What We Deliver
          </h2>
          <p
            className="text-[#7B8EB8] mx-auto"
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              maxWidth: '600px',
            }}
          >
            Comprehensive technology services engineered for reliability,
            scalability, and measurable impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => {
                  if (el) cardsRef.current[i] = el;
                }}
                className="glass-card glass-card-hover p-8 transition-all duration-300 cursor-default"
                style={{
                  opacity: 0,
                }}
              >
                <Icon
                  size={48}
                  strokeWidth={1.5}
                  className="text-[#3B82F6] mb-4"
                />
                <h3
                  className="font-semibold text-[#E0E6F1] mb-3"
                  style={{ fontSize: '18px' }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#7B8EB8]"
                  style={{ fontSize: '15px', lineHeight: 1.6 }}
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
