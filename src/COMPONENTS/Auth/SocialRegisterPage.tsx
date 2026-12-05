"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import AuthShell from "@/COMPONENTS/Auth/AuthShell";
import type { AuthFormSubmitHandler } from "@/COMPONENTS/Auth_Type";

const socialProviders = {
  facebook: "Facebook",
  microsoft: "Microsoft",
  apple: "Apple",
} as const;

type SocialProvider = keyof typeof socialProviders;

const isSocialProvider = (
  provider: string | null,
): provider is SocialProvider =>
  provider !== null &&
  Object.prototype.hasOwnProperty.call(socialProviders, provider);

type SocialRegisterPageProps = {
  provider: string | null;
};

const SocialRegisterPage = ({ provider }: SocialRegisterPageProps) => {
  const providerName = isSocialProvider(provider)
    ? socialProviders[provider]
    : null;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit: AuthFormSubmitHandler = (event) => {
    event.preventDefault();
    if (!providerName) return;
    console.log("Social registration email submitted:", { provider, email });
    setSubmitted(true);
  };

  if (!providerName) {
    return (
      <AuthShell
        title="Choose a sign-up method"
        subtitle="Select a supported social provider to continue."
        brandTagline="Join a global community"
      >
        <Link
          href="/register"
          className="flex h-10 items-center justify-center gap-2 rounded-xl border border-[#d8e2ec] text-sm font-bold text-[#35475a] hover:bg-[#f8fafc]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to registration
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title={`Continue with ${providerName}`}
      subtitle="Enter your email address to continue registration."
      brandTagline={`${providerName} sign-up`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-[#35475a]">
            Email address
          </span>
          <span className="relative block">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSubmitted(false);
              }}
              className="h-10 w-full rounded-xl border border-[#d8e2ec] bg-[#fbfcfe] pl-10 pr-4 text-sm text-[#13263a] outline-none transition placeholder:text-[#97a4b2] focus:border-[#17324d] focus:bg-white focus:ring-4 focus:ring-[#17324d]/8 sm:h-11"
            />
          </span>
        </label>

        <button
          type="submit"
          className="h-10 w-full cursor-pointer rounded-xl bg-[#17324d] text-sm font-bold text-white transition hover:bg-[#10283f] sm:h-11"
        >
         Create an account
        </button>
      </form>

      {submitted && (
        <p role="status" className="mt-4 rounded-xl bg-[#f2f7ef] px-4 py-3 text-sm text-[#4c6547]">
          Email received. {providerName} authentication is not connected yet.
        </p>
      )}

      <Link
        href="/register"
        className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#5d6e80] hover:text-[#17324d]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to registration
      </Link>
    </AuthShell>
  );
};

export default SocialRegisterPage;
