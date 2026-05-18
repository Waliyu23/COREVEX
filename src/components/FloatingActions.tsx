import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M19.05 4.94A9.9 9.9 0 0 0 12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.76.46 3.49 1.32 5.01L2 22l5.12-1.3A9.94 9.94 0 0 0 12.02 22C17.54 22 22 17.52 22 12c0-2.66-1.04-5.16-2.95-7.06Zm-7.03 15.39a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.04.77.81-2.96-.2-.31A8.29 8.29 0 0 1 3.7 12a8.32 8.32 0 0 1 8.32-8.32A8.32 8.32 0 0 1 20.34 12a8.32 8.32 0 0 1-8.32 8.33Zm4.56-6.23c-.25-.13-1.46-.72-1.69-.8-.22-.08-.38-.13-.54.13-.16.25-.62.8-.76.97-.14.17-.28.19-.53.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.36-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.28.37-.42.12-.14.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.54-1.3-.74-1.78-.2-.47-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.69 2.58 4.09 3.61.57.25 1.02.39 1.37.49.58.18 1.1.15 1.52.09.46-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.05-.11-.21-.17-.46-.3Z" />
    </svg>
  );
}

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 480);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <a
        href="https://wa.me/233556600270?text=Hello%20Corevex%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
        style={{
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          boxShadow: '0 14px 34px rgba(18, 140, 126, 0.35)',
        }}
      >
        <WhatsAppIcon />
      </a>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#0A192F]/90 text-[#E0E6F1] shadow-lg backdrop-blur transition-all duration-300 ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
