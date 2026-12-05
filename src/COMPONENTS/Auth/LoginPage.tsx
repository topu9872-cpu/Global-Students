"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import AuthShell from "@/COMPONENTS/Auth/AuthShell";
import SocialAuthButtons from "@/COMPONENTS/Auth/SocialAuthButtons";
import type { AuthFormSubmitHandler } from "@/COMPONENTS/Auth_Type";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit: AuthFormSubmitHandler = (event) => {
    event.preventDefault();
    console.log({ email, password, rememberMe });
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue to your learning dashboard."
      brandTagline="Your learning journey"
    >
      <form onSubmit={handleSubmit} className="space-y-3">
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

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-[#35475a]">
            Password
          </span>
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-10 w-full rounded-xl border border-[#d8e2ec] bg-[#fbfcfe] pl-10 pr-11 text-sm text-[#13263a] outline-none transition placeholder:text-[#97a4b2] focus:border-[#17324d] focus:bg-white focus:ring-4 focus:ring-[#17324d]/8 sm:h-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7b8a9b]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
        </label>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-[#5d6e80]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 rounded border-[#b9c7d4] accent-[#17324d]"
            />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-semibold text-[#255c92] hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#17324d] text-sm font-bold text-white shadow-[0_10px_24px_rgba(23,50,77,0.16)] transition hover:bg-[#10283f] active:scale-[0.99] sm:h-11"
        >
          <LogIn className="h-4 w-4" />
          Sign in
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#e4eaf1]" />
        <span className="text-xs font-medium text-[#8a97a6]">or continue with</span>
        <div className="h-px flex-1 bg-[#e4eaf1]" />
      </div>

      <SocialAuthButtons />

      <p className="mt-6 text-center text-sm text-[#66778a]">
        New to Global Students?{" "}
        <Link href="/register" className="font-bold text-[#255c92] hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
};

export default LoginPage;
