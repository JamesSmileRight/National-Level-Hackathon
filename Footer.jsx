export default function Footer() {
  const links = [
    { label: "Overview", href: "#" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Solutions", href: "#solutions" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-forest text-cream/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          {/* Brand */}
          <div className="flex-shrink-0 max-w-xs">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-moss/30 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2L14 7H11V12H7V7H4L9 2Z" fill="#F5F0E8" />
                  <rect x="3" y="13" width="12" height="2" rx="1" fill="#F5F0E8" opacity="0.6" />
                </svg>
              </div>
              <span className="font-serif text-lg text-cream leading-tight">
                WattWise
              </span>
            </a>
            <p className="text-sm leading-relaxed text-cream/50">
              IoT-based electricity and air quality monitoring for IT offices and tech companies across the UK and beyond.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-cream/60 hover:text-cream transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="flex-shrink-0 border border-cream/20 text-cream text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-cream/10 transition-all duration-200"
          >
            Book consultation
          </a>
        </div>

        <div className="border-t border-white/10 mt-10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/30">
          <p>© 2026 WattWise. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-cream/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cream/60 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
