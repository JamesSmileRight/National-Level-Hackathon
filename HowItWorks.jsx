export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Install IoT Devices",
      description:
        "Our certified engineers visit your office and install smart electricity meters on your switchboards and IAQ sensors throughout each floor — non-invasive, zero downtime.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="3" y="8" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 8V6C8 4.9 8.9 4 10 4H18C19.1 4 20 4.9 20 6V8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="14" cy="15" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 15H11.5M16.5 15H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Secure Data to Cloud",
      description:
        "Every meter and sensor streams encrypted readings to our cloud platform every 15 minutes. Your data is stored securely, GDPR compliant, and accessible 24/7.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 4C10.5 4 7.5 6.5 7 10C4.8 10.5 3 12.5 3 15C3 17.8 5.2 20 8 20H20C22.2 20 24 18.2 24 16C24 13.8 22.2 12 20 12C20 7.6 17.3 4 14 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11 16L13 18L17 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Monitor & Optimize",
      description:
        "Log into your branded web dashboard to view live and historical energy use, floor-by-floor breakdowns, air quality trends, and automated alerts for anomalies.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="3" y="5" width="22" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 23H20M14 21V23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 14L10 10L13 12L17 8L21 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-forest">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-moss text-sm font-semibold tracking-wider uppercase mb-3">Simple Process</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-cream">
            Up and running in days,<br />not months
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-14 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-moss/30" />

          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              {/* Step Number */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-moss/20 border border-moss/30 flex items-center justify-center text-moss mb-0 relative z-10">
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-moss text-cream text-[10px] font-bold flex items-center justify-center z-20">
                  {index + 1}
                </span>
              </div>
              <p className="text-moss/50 text-xs font-mono tracking-widest mb-2">{step.number}</p>
              <h3 className="font-serif text-xl text-cream mb-3">{step.title}</h3>
              <p className="text-cream/60 text-sm leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
