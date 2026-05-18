export default function Footer() {
  return (
    <footer
      className="w-full"
      style={{
        background: '#020B1E',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '48px 0 32px',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div
              className="font-bold text-lg tracking-[0.12em] text-[#E0E6F1] mb-2"
            >
              COREVEX
            </div>
            <p className="text-[#7B8EB8] mb-4" style={{ fontSize: '14px' }}>
              Technology Solutions
            </p>
            <p className="text-[#7B8EB8]" style={{ fontSize: '14px' }}>
              2026 Corevex Tech Solutions. All rights reserved.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-medium text-[#E0E6F1] uppercase mb-4"
              style={{ fontSize: '14px', letterSpacing: '0.08em' }}
            >
              Services
            </h4>
            <ul className="space-y-2">
              {['AI Solutions', 'Software Development', 'Digital Marketing', 'Branding'].map(
                (item) => (
                  <li key={item}>
                    <span className="text-[#7B8EB8] hover:text-[#E0E6F1] transition-colors duration-300 cursor-pointer" style={{ fontSize: '14px' }}>
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="font-medium text-[#E0E6F1] uppercase mb-4"
              style={{ fontSize: '14px', letterSpacing: '0.08em' }}
            >
              Company
            </h4>
            <ul className="space-y-2">
              {['About', 'Careers', 'Contact', 'Blog'].map((item) => (
                <li key={item}>
                  <span className="text-[#7B8EB8] hover:text-[#E0E6F1] transition-colors duration-300 cursor-pointer" style={{ fontSize: '14px' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4
              className="font-medium text-[#E0E6F1] uppercase mb-4"
              style={{ fontSize: '14px', letterSpacing: '0.08em' }}
            >
              Connect
            </h4>
            <ul className="space-y-2">
              {['Twitter/X', 'LinkedIn', 'Instagram', 'GitHub'].map((item) => (
                <li key={item}>
                  <span className="text-[#7B8EB8] hover:text-[#E0E6F1] transition-colors duration-300 cursor-pointer" style={{ fontSize: '14px' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 text-center"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-[#7B8EB8]" style={{ fontSize: '13px' }}>
            Corevex Tech Solutions — Innovation. Excellence. Reliability.
          </p>
        </div>
      </div>
    </footer>
  );
}
