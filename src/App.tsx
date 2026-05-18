import { lazy, Suspense, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import FloatingActions from './components/FloatingActions';

gsap.registerPlugin(ScrollTrigger);

const Services = lazy(() => import('./sections/Services'));
const OrbitMetrics = lazy(() => import('./sections/OrbitMetrics'));
const ImpactWave = lazy(() => import('./sections/ImpactWave'));
const PerspectiveShowcase = lazy(() => import('./sections/PerspectiveShowcase'));
const VisionMission = lazy(() => import('./sections/VisionMission'));
const CTA = lazy(() => import('./sections/CTA'));
const Footer = lazy(() => import('./sections/Footer'));

function SectionFallback({ height = 700 }: { height?: number }) {
  return <div aria-hidden="true" style={{ minHeight: height }} />;
}

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#020B1E' }}>
      <Navigation />
      <Hero />
      <Suspense fallback={<SectionFallback height={900} />}>
        <Services />
      </Suspense>
      <Suspense fallback={<SectionFallback height={900} />}>
        <OrbitMetrics />
      </Suspense>
      <Suspense fallback={<SectionFallback height={700} />}>
        <ImpactWave />
      </Suspense>
      <Suspense fallback={<SectionFallback height={1000} />}>
        <PerspectiveShowcase />
      </Suspense>
      <Suspense fallback={<SectionFallback height={700} />}>
        <VisionMission />
      </Suspense>
      <Suspense fallback={<SectionFallback height={500} />}>
        <CTA />
      </Suspense>
      <Suspense fallback={<SectionFallback height={260} />}>
        <Footer />
      </Suspense>
      <FloatingActions />
    </div>
  );
}
