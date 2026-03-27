"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authenticateUser, demoUsers } from "./demoUsers";
import { isFirebaseConfigured } from "./lib/firebase";
import { loginUser, getUserProfileByUid } from "./lib/firebase-service";

function toInitials(name = "User") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "US";
}

function normalizeUserType(rawType) {
  const value = String(rawType || "").toLowerCase();
  if (["admin", "it_office", "manufacturing", "home"].includes(value)) {
    return value;
  }
  if (value === "office") {
    return "it_office";
  }
  return "home";
}

function buildPortalUserFromFirebase(firebaseUser, profile) {
  const email = firebaseUser?.email?.toLowerCase() || "";
  const demoMatch = demoUsers.find((u) => u.email === email);

  const profileName = profile?.fullName || profile?.name || firebaseUser?.displayName;
  const name = profileName || demoMatch?.name || "Portal User";
  const type = normalizeUserType(profile?.role || profile?.type || demoMatch?.type);

  return {
    id: firebaseUser.uid,
    email,
    type,
    name,
    company: profile?.company || demoMatch?.company || "WattWise",
    location: profile?.location || demoMatch?.location || "United Kingdom",
    avatar: profile?.avatar || demoMatch?.avatar || toInitials(name),
    plan: profile?.plan || demoMatch?.plan || "Growth",
    joinedDate: profile?.joinedDate || demoMatch?.joinedDate || "March 2026",
    authProvider: "firebase"
  };
}

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 300));

    let signedInUser = null;

    if (isFirebaseConfigured) {
      try {
        const firebaseUser = await loginUser(email, password);
        const profile = await getUserProfileByUid(firebaseUser.uid);
        signedInUser = buildPortalUserFromFirebase(firebaseUser, profile);
      } catch (firebaseError) {
        // Keep seamless UX: if Firebase login fails, fall back to demo auth.
        console.warn("Firebase login failed, falling back to demo auth:", firebaseError?.code || firebaseError?.message);
      }
    }

    if (!signedInUser) {
      const demoUser = authenticateUser(email, password);
      if (demoUser) {
        signedInUser = {
          ...demoUser,
          authProvider: "demo"
        };
      }
    }

    if (signedInUser) {
      // Store user session in sessionStorage
      sessionStorage.setItem("jj_user", JSON.stringify(signedInUser));
      router.push("/portal");
    } else {
      setError("Invalid email or password. Try one of the demo accounts below.");
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-700 placeholder-stone-400 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-all duration-200";

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-forest mb-2">Welcome back</h1>
        <p className="text-stone-500 text-sm">Sign in to your energy portal</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
            Email address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
            autoComplete="email"
            data-testid="login-email"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputClass} pr-11`}
              autoComplete="current-password"
              data-testid="login-password"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
              tabIndex={-1}
            >
              {showPass ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8C2 8 4 3 8 3C12 3 14 8 14 8C14 8 12 13 8 13C4 13 2 8 2 8Z" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2 2L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8C2 8 4 3 8 3C12 3 14 8 14 8C14 8 12 13 8 13C4 13 2 8 2 8Z" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-forest text-cream font-semibold text-sm py-3.5 rounded-xl hover:bg-forest/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 mt-2"
          data-testid="login-submit"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                <path d="M12 2C6.48 2 2 6.48 2 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              Signing in…
            </>
          ) : (
            "Sign in →"
          )}
        </button>
      </form>

      <p className="text-center text-xs text-stone-400 mt-6">
        <a href="/" className="hover:text-forest transition-colors">← Back to marketing site</a>
      </p>
    </div>
  );
}
