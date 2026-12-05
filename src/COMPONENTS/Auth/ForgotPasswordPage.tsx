"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, Send } from "lucide-react";
import AuthShell from "@/COMPONENTS/Auth/AuthShell";
import type { AuthFormSubmitHandler } from "@/COMPONENTS/Auth_Type";

const ForgotPasswordPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit: AuthFormSubmitHandler = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (email.endsWith("@gmail.com")) {
      router.push("/otp-code");
    }
  };

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your email address and we’ll help you regain access."
      brandTagline="Account recovery"
    >
      <Link
        href="/login"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5d6e80] hover:text-[#17324d]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>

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
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-10 w-full rounded-xl border border-[#d8e2ec] bg-[#fbfcfe] pl-10 pr-4 text-sm text-[#13263a] outline-none transition placeholder:text-[#97a4b2] focus:border-[#17324d] focus:bg-white focus:ring-4 focus:ring-[#17324d]/8 sm:h-11"
            />
          </span>
        </label>

        <button
          type="submit"
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#17324d] text-sm font-bold text-white shadow-[0_10px_24px_rgba(23,50,77,0.16)] transition hover:bg-[#10283f] active:scale-[0.99] sm:h-11"
        >
          <Send className="h-4 w-4" />
          Send reset instructions
        </button>
      </form>

      {submitted && (
        <div className="mt-4 rounded-xl border border-[#d6e4d3] bg-[#f2f7ef] px-4 py-3 text-sm text-[#4c6547]">
          If an account exists for <strong>{email}</strong>, reset instructions will be sent.
        </div>
      )}
    </AuthShell>
  );
};

export default ForgotPasswordPage;
