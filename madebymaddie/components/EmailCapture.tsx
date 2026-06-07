"use client";

import { useState } from "react";

interface EmailCaptureProps {
  variant?: "light" | "dark" | "hero";
  heading?: string;
  subheading?: string;
}

export default function EmailCapture({
  variant = "light",
  heading = "Get my weekly Amazon finds dropped straight to your inbox",
  subheading = "No spam. No filler. Just the stuff that actually made it into my cart.",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");
    // Placeholder — wire to Mailchimp/ConvertKit later
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    setEmail("");
  };

  const isDark = variant === "dark";

  return (
    <div
      className={`py-16 px-4 ${
        variant === "dark"
          ? "bg-ink text-cream"
          : variant === "hero"
            ? "bg-burgundy text-cream"
            : "bg-tan/40"
      }`}
    >
      <div className="max-w-xl mx-auto text-center">
        <p className={`section-label mb-3 ${isDark || variant === "hero" ? "text-terra-light" : ""}`}>
          Join the List
        </p>
        <h2
          className={`font-display font-bold text-2xl md:text-3xl mb-3 leading-tight ${
            isDark || variant === "hero" ? "text-cream" : "text-ink"
          }`}
        >
          {heading}
        </h2>
        <p
          className={`font-body text-sm mb-8 ${
            isDark || variant === "hero" ? "text-cream/70" : "text-ink/60"
          }`}
        >
          {subheading}
        </p>

        {status === "success" ? (
          <div
            className={`font-body font-semibold py-4 px-6 border-2 ${
              isDark || variant === "hero"
                ? "border-terra-light text-terra-light"
                : "border-terra text-terra"
            }`}
          >
            You&apos;re in! Check your inbox for a welcome from me. 🎉
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className={`flex-1 px-4 py-4 font-body text-sm border-2 focus:outline-none transition-colors ${
                isDark || variant === "hero"
                  ? "bg-transparent border-cream/30 text-cream placeholder:text-cream/40 focus:border-cream"
                  : "bg-cream border-ink/20 text-ink placeholder:text-ink/40 focus:border-burgundy"
              }`}
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className={`px-8 py-4 font-body font-bold text-sm tracking-wide uppercase transition-all ${
                isDark || variant === "hero"
                  ? "bg-terra text-cream hover:bg-terra-dark"
                  : "bg-burgundy text-cream hover:bg-burgundy-dark"
              } disabled:opacity-60`}
            >
              {status === "loading" ? "Joining..." : "Subscribe"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
