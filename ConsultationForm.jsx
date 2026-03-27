"use client";
import { useState } from "react";

export default function ConsultationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    floors: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-700 placeholder-stone-400 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-all duration-200";

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-moss text-sm font-semibold tracking-wider uppercase mb-3">Free Consultation</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-forest">
            Let's talk about<br />your building
          </h2>
          <p className="text-stone-500 mt-4 text-base">
            Tell us about your office and we'll schedule a free site assessment and demo within 48 hours.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-stone-100 shadow-xl p-8 lg:p-10">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-moss/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14L10 19L23 8" stroke="#4A7C59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-forest mb-2">Request received!</h3>
              <p className="text-stone-500 text-sm">
                Our team will reach out within 48 hours to arrange your free site survey.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                  Company Name *
                </label>
                <input
                  required
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Acme Technologies Ltd"
                  className={inputClass}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                    City / Country *
                  </label>
                  <input
                    required
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="London, UK"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                    Floors / Buildings
                  </label>
                  <select
                    name="floors"
                    value={form.floors}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select...</option>
                    <option>1–2 floors</option>
                    <option>3–5 floors</option>
                    <option>6–10 floors</option>
                    <option>Multiple buildings</option>
                    <option>Campus / estate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your current energy setup, goals, or any specific challenges..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-forest text-cream font-semibold text-sm py-4 rounded-xl hover:bg-forest/90 active:scale-[0.99] transition-all duration-200 mt-2"
              >
                Submit request →
              </button>

              <p className="text-xs text-stone-400 text-center">
                No spam. We'll only contact you about your enquiry. By submitting you agree to our privacy policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
