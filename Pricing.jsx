export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      tagline: "Single office monitoring",
      price: "Custom",
      priceNote: "Based on office size",
      description: "Perfect for growing tech companies monitoring a single office location.",
      features: [
        "Up to 3 floors / zones",
        "Smart electricity meters + IAQ sensors",
        "Web dashboard with 12-month history",
        "Email & SMS alerts",
        "Monthly usage reports",
      ],
      cta: "Get a quote",
      href: "#contact",
      highlighted: false,
    },
    {
      name: "Growth",
      tagline: "Multiple offices / campuses",
      price: "Custom",
      priceNote: "Enterprise pricing available",
      description: "Built for IT-heavy companies managing energy and air quality across multiple sites.",
      features: [
        "Unlimited floors & buildings",
        "All Starter features included",
        "Dedicated account manager",
        "ESG & GRI export reports",
        "API access for your own BI tools",
        "Priority hardware support SLA",
      ],
      cta: "Talk to sales",
      href: "#contact",
      highlighted: true,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-stone-50">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-moss text-sm font-semibold tracking-wider uppercase mb-3">Pricing</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-forest">Simple, transparent plans</h2>
          <p className="text-stone-500 mt-4 max-w-md mx-auto">
            All plans include hardware installation, cloud hosting, and customer support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 border transition-all duration-300 ${
                plan.highlighted
                  ? "bg-forest border-forest shadow-2xl relative overflow-hidden"
                  : "bg-white border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200"
              }`}
            >
              {plan.highlighted && (
                <>
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
                  <span className="inline-flex mb-4 bg-moss text-cream text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full">
                    Most popular
                  </span>
                </>
              )}

              <h3 className={`font-serif text-2xl mb-1 ${plan.highlighted ? "text-cream" : "text-forest"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-5 ${plan.highlighted ? "text-cream/60" : "text-stone-400"}`}>
                {plan.tagline}
              </p>

              <div className="mb-2">
                <span className={`text-3xl font-bold ${plan.highlighted ? "text-cream" : "text-forest"}`}>
                  {plan.price}
                </span>
              </div>
              <p className={`text-xs mb-6 ${plan.highlighted ? "text-cream/50" : "text-stone-400"}`}>
                {plan.priceNote}
              </p>

              <p className={`text-sm leading-relaxed mb-7 ${plan.highlighted ? "text-cream/70" : "text-stone-500"}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, j) => (
                  <li key={j} className={`flex items-start gap-2.5 text-sm ${plan.highlighted ? "text-cream/80" : "text-stone-600"}`}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-moss" : "text-moss"}`}
                    >
                      <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.15" />
                      <path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                className={`block text-center font-semibold text-sm py-3.5 px-6 rounded-xl transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-cream text-forest hover:bg-white"
                    : "bg-forest text-cream hover:bg-forest/90"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-stone-400 mt-8">
          All plans include a free site survey and installation consultation. No lock-in contracts.
        </p>
      </div>
    </section>
  );
}
