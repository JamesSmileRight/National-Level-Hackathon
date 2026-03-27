export default function Solutions() {
  const features = [
    {
      title: "Floor-by-floor Electricity Insights",
      description:
        "See exactly how much energy each floor consumes in real time. Identify waste, compare departments, and hold teams accountable for usage.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="3" width="4" height="18" rx="1" fill="currentColor" opacity="0.3" />
          <rect x="8" y="7" width="4" height="14" rx="1" fill="currentColor" opacity="0.6" />
          <rect x="14" y="11" width="4" height="10" rx="1" fill="currentColor" opacity="0.4" />
          <rect x="20" y="5" width="2" height="16" rx="1" fill="currentColor" />
        </svg>
      ),
      badge: "Energy",
    },
    {
      title: "Server Room Monitoring",
      description:
        "Track power usage effectiveness (PUE) in your data rooms. Get alerts when temperatures spike or power draw exceeds thresholds.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="4" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2" y="11" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2" y="18" width="20" height="3" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18" cy="6.5" r="1" fill="currentColor" />
          <circle cx="18" cy="13.5" r="1" fill="currentColor" />
        </svg>
      ),
      badge: "Infrastructure",
    },
    {
      title: "Air Quality Tracking",
      description:
        "Monitor CO₂, PM2.5, VOCs, temperature, and humidity across every zone. Ensure healthy indoor air quality for your engineering teams.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 3C8.5 3 5.5 5.5 5 9C2.8 9.5 1 11.5 1 14C1 16.8 3.2 19 6 19H18C20.2 19 22 17.2 22 15C22 12.8 20.2 11 18 11C18 6.6 15.3 3 12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 14L11 16L15 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      badge: "IAQ",
    },
    {
      title: "Off-Hours Energy Alerts",
      description:
        "Automatically detect when appliances, lighting, or HVAC systems run outside business hours. Stop paying for energy nobody is using.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 17H20L18.6 15.6C18.2 15.2 18 14.7 18 14.2V11C18 8.4 16.2 6.2 13.7 5.5C13.4 4.6 12.6 4 11.5 4C10.4 4 9.6 4.6 9.3 5.5C6.8 6.2 5 8.4 5 11V14.2C5 14.7 4.8 15.2 4.4 15.6L3 17H9M15 17H9M15 17C15 18.7 13.7 20 12 20C10.3 20 9 18.7 9 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="5" r="3" fill="#ef4444" />
        </svg>
      ),
      badge: "Alerts",
    },
  ];

  return (
    <section id="solutions" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <p className="text-moss text-sm font-semibold tracking-wider uppercase mb-3">Solutions</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-forest">
              Everything your IT office<br />needs to go green
            </h2>
          </div>
          <p className="text-stone-500 text-base leading-relaxed max-w-sm lg:text-right">
            One platform covering electricity monitoring, server infrastructure, and indoor air quality.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md hover:border-moss/30 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-forest/5 flex items-center justify-center text-forest group-hover:bg-forest group-hover:text-cream transition-all duration-300">
                  {feature.icon}
                </div>
                <span className="text-[10px] font-semibold tracking-wider bg-moss/10 text-moss px-2 py-1 rounded-full uppercase">
                  {feature.badge}
                </span>
              </div>
              <h3 className="font-serif text-lg text-forest mb-3 leading-snug">{feature.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed flex-1">{feature.description}</p>
              <div className="mt-5 flex items-center gap-1 text-moss text-xs font-semibold group-hover:gap-2 transition-all duration-200">
                Learn more
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6H10M7 3L10 6L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
