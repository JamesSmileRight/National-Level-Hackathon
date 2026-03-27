export default function Benefits() {
  const benefits = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L13.5 8H20L14.5 12L16.5 18L11 14.5L5.5 18L7.5 12L2 8H8.5L11 2Z" fill="currentColor" />
        </svg>
      ),
      title: "Reduce Electricity Bills",
      description:
        "Customers typically cut energy costs by 15–30% within the first year by identifying waste, off-hours usage, and inefficient equipment.",
      stat: "Up to 30%",
      statLabel: "average energy savings",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 11C8 8 10 7 11 9C12 11 14 10 15 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M11 15V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
      title: "Healthy Air for Employees",
      description:
        "High CO₂ and poor IAQ reduce cognitive performance. Real-time monitoring lets you act before air quality affects your team's focus and health.",
      stat: "11%",
      statLabel: "cognitive gain with good IAQ",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="3" y="3" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 10L10 13L15 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Data for ESG Reporting",
      description:
        "Export verified energy and emissions data for your annual ESG, GRI, or TCFD reports with one click. No more spreadsheet estimates.",
      stat: "100%",
      statLabel: "audit-ready data exports",
    },
  ];

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-moss text-sm font-semibold tracking-wider uppercase mb-3">Why it matters</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-forest">
            Real outcomes for<br />forward-thinking companies
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-8 border border-stone-100 shadow-sm overflow-hidden group hover:border-moss/40 hover:shadow-md transition-all duration-300">
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-forest/3 rounded-bl-full" />

              <div className="w-11 h-11 rounded-xl bg-forest text-cream flex items-center justify-center mb-6">
                {b.icon}
              </div>

              <h3 className="font-serif text-xl text-forest mb-3">{b.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-6">{b.description}</p>

              <div className="pt-5 border-t border-stone-100">
                <p className="font-serif text-3xl text-moss">{b.stat}</p>
                <p className="text-xs text-stone-400 mt-1">{b.statLabel}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial / Trust stripe */}
        <div className="mt-16 bg-forest rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row items-center gap-6 text-center lg:text-left">
          <div className="w-14 h-14 rounded-2xl bg-moss/30 flex-shrink-0 flex items-center justify-center">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M4 8C4 6.9 4.9 6 6 6H10C11.1 6 12 6.9 12 8V12C12 13.1 11.1 14 10 14H8L6 18V14H6C4.9 14 4 13.1 4 12V8Z" fill="#F5F0E8" opacity="0.7" />
              <path d="M14 8C14 6.9 14.9 6 16 6H20C21.1 6 22 6.9 22 8V12C22 13.1 21.1 14 20 14H18L16 18V14H16C14.9 14 14 13.1 14 12V8Z" fill="#F5F0E8" opacity="0.7" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-cream text-lg font-serif leading-relaxed mb-2">
              "Within 3 months we reduced our data centre energy spend by 22% and finally had the data to report for our annual ESG submission."
            </p>
            <p className="text-cream/50 text-sm">— Head of Facilities, 800-person tech company, London</p>
          </div>
        </div>
      </div>
    </section>
  );
}
