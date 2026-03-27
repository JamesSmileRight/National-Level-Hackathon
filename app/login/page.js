import LoginForm from "../../LoginForm";

export const metadata = {
  title: "Portal Login | WattWise",
  description: "Sign in to access your WattWise monitoring dashboard.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-stone-50 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-forest flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-moss/20 rounded-full translate-y-24 -translate-x-16" />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-moss/30 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L15 8H12V13H8V8H5L10 2Z" fill="#F5F0E8" />
              <rect x="3" y="14" width="14" height="2.5" rx="1.25" fill="#F5F0E8" opacity="0.6" />
            </svg>
          </div>
          <span className="font-serif text-xl text-cream">WattWise</span>
        </div>

        <div className="relative z-10">
          <h2 className="font-serif text-4xl text-cream leading-snug mb-5">
            Monitor. Optimise.<br />Save energy.
          </h2>
          <p className="text-cream/60 text-base leading-relaxed mb-10 max-w-sm">
            Your smart building dashboard - real-time electricity usage, air quality monitoring, and device control in one place.
          </p>

          <div className="grid grid-cols-3 gap-4">
            {[
              { val: "142", label: "Active clients" },
              { val: "5,840", label: "IoT devices" },
              { val: "28%", label: "Avg energy saved" },
            ].map((s) => (
              <div key={s.label} className="bg-white/8 rounded-xl p-4 border border-white/10">
                <p className="font-serif text-2xl text-cream">{s.val}</p>
                <p className="text-cream/50 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-cream/30 text-xs relative z-10">© 2026 WattWise</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L15 8H12V13H8V8H5L10 2Z" fill="#F5F0E8" />
            </svg>
          </div>
          <span className="font-serif text-lg text-forest">WattWise</span>
        </div>

        <LoginForm />

        <div className="mt-8 w-full max-w-sm">
          <p className="text-xs text-stone-400 text-center mb-3 font-medium uppercase tracking-wide">Demo accounts</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "IT Office", email: "itclient@jjenergy.com", pass: "office123" },
              { label: "Manufacturing", email: "factory@jjenergy.com", pass: "factory123" },
              { label: "Home User", email: "home@jjenergy.com", pass: "home123" },
              { label: "Admin", email: "admin@jjenergy.com", pass: "admin123" },
            ].map((d) => (
              <div key={d.label} className="bg-stone-100 rounded-lg px-3 py-2.5">
                <p className="text-[11px] font-semibold text-stone-600 mb-1">{d.label}</p>
                <p className="text-[10px] text-stone-400 font-mono leading-tight">{d.email}</p>
                <p className="text-[10px] text-stone-400 font-mono">{d.pass}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}