"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  Star,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io5";
import FloatingCallout from "@/COMPONENTS/Shere/FloatingCallout";
import Global_Cap from "@/COMPONENTS/Shere/Global_Cap";
import Background_Image from "@/COMPONENTS/Shere/Background_Image";
import { MdTrackChanges } from "react-icons/md";
import { FaApple, FaRegPaperPlane } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      email,
      password,
      rememberMe,
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#F2F7FC] flex items-center justify-center p-3 sm:p-6">
      {/* Compact Split Container */}
      <div className="w-full bg-white rounded-2xl shadow-[0_12px_40px_rgba(11,53,88,0.08)] border border-[#E2ECF5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="relative isolate hidden md:block md:col-span-6 bg-cover">
          <Background_Image
            url="\Gemini_Generated_Image_q5aixeq5aixeq5ai.jpg"
            cover
            showOverlay={false}
            imagePosition="left center"
          />
          <div className="relative z-10 flex h-full min-h-150 flex-col justify-between p-5 text-[#0B224B] md:p-5 lg:p-8">
            <div>
              <div className="flex">
                <Global_Cap />

                <span className=" font-bold leading-tight text-[#0B3558]">
                  Global
                  <br />
                  Students
                </span>
              </div>
              <div className="flex justify-center max-h-6 mx-w-6 mb-10">
                <svg
                  width="220"
                  height="100"
                  viewBox="0 0 220 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Sweeping Dotted Flight Path with Loop */}
                  <path
                    d="M8 28C48 66 96 76 116 58C128 47 114 33 102 43C90 53 114 78 164 40"
                    stroke="#7BA7D9"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="1.5 6.5"
                  />

                  {/* Paper Plane */}
                  <g transform="translate(152, 8) ">
                    <path d="M44 8L4 23L19 28L44 8Z" fill="#0B3B60" />
                    <path d="M44 8L24 31L36 39L44 8Z" fill="#082D4A" />
                    <path d="M44 8L19 28L24 31L44 8Z" fill="#165382" />
                    <path d="M19 28L20 37L24 31L19 28Z" fill="#062138" />
                  </g>
                </svg>
              </div>
              <div className="mt-4 space-y-1.5 lg:mt-7">
                <h2 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
                  Welcome Back!
                </h2>

                <p className="max-w-full text-sm font-medium leading-snug text-[#183C63] sm:text-base">
                  Continue your learning journey
                  <br /> and achieve more together
                </p>

                <svg
                  className="mt-1 w-28 sm:w-32 md:w-36 lg:w-40 h-auto"
                  viewBox="0 0 160 35"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 5 Q80 55 157 5"
                    stroke="#FBBF24"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 5 Q15 13 28 17 M132 17 Q145 13 157 5"
                    stroke="#FBBF24"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative -top-12 md:left-30 -rotate-10 md:-top-36 lg:left-70">
                  <FloatingCallout dream="Dream Big..." focus="Learn More!" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#B8CDE2] rounded-2xl border border-white/80 bg-white/85 px-2 py-3 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-1 px-1">
                <MdTrackChanges className="h-7 w-7 shrink-0 text-yellow-400 " />

                <div className="flex flex-col text-[#0B3558]">
                  <span className="text-sm font-extrabold sm:text-base">
                    Track
                  </span>

                  <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                    Your Progress
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 px-1">
                <FaRegPaperPlane className="h-7 w-7 shrink-0 text-yellow-400 " />

                <div className="flex flex-col text-[#0B3558]">
                  <span className="text-sm font-extrabold sm:text-base">
                    Learn
                  </span>

                  <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                    Globally
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 px-1">
                <Star className="h-7 w-7 shrink-0 fill-yellow-400 text-yellow-500" />

                <div className="flex flex-col text-[#0B3558]">
                  <span className="text-sm font-extrabold sm:text-base">
                    Unlock
                  </span>

                  <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                    Your Potential
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Compact Responsive Login Form (Full width on mobile, 6 cols on desktop) */}
        <div className="col-span-1 md:col-span-6 flex flex-col justify-between p-5 sm:p-8">
          <div className="w-full max-w-95 mx-auto my-auto">
            {/* Mobile-only Brand Header */}
            <div className="flex md:hidden items-center justify-center gap-2 mb-3 text-[#0B3558]">
              <GraduationCap className="w-6 h-6" />
              <span className="font-bold text-base tracking-tight">
                Global Students
              </span>
            </div>

            {/* Header */}
            <div className="mb-5 text-center md:text-left">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942]">
                Login to Global Students
              </h1>
              <p className="text-xs sm:text-[13px] text-[#52657A] mt-1">
                Access your dashboard and continue learning
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Email Address */}
              <div className="relative">
                <Mail className="w-4 h-4 text-[#475E75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 pl-10 pr-3.5 rounded-lg border border-[#CBD9E6] bg-white text-xs sm:text-sm text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none focus:border-[#0B3558] focus:ring-2 focus:ring-[#0B3558]/15 transition"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="w-4 h-4 text-[#475E75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 pl-10 pr-10 rounded-lg border border-[#CBD9E6] bg-white text-xs sm:text-sm text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none focus:border-[#0B3558] focus:ring-2 focus:ring-[#0B3558]/15 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475E75] hover:text-[#0F2942] cursor-pointer"
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-0.5 text-xs">
                <label className="flex items-center gap-2 cursor-pointer select-none text-[#33495E]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-[#B8C9D9] text-[#0B3558] focus:ring-[#0B3558]"
                  />
                  <span>Remember me</span>
                </label>

                <Link
                  href="/forgot-password"
                  className="text-[#1D63DC] hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-10 mt-2 rounded-lg bg-[#0B3B60] hover:bg-[#082D4A] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-5 flex items-center justify-center">
              <div className="w-full border-t border-[#D8E2EC]" />
              <span className="bg-white px-2.5 text-[11px] font-medium text-[#475E75] whitespace-nowrap">
                or continue with
              </span>
              <div className="w-full border-t border-[#D8E2EC]" />
            </div>

            {/* Social Auth Buttons */}
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => console.log("Google OAuth")}
                className="h-9 rounded-lg border border-[#D5E1EC] bg-white hover:bg-[#F7FAFC] flex items-center justify-center gap-1.5 text-xs font-medium text-[#1E293B] transition cursor-pointer"
              >
                <FcGoogle className="w-5 h-5" />
                Google
              </button>

              <button
                type="button"
                onClick={() => console.log("GitHub OAuth")}
                className="h-9 rounded-lg border border-[#D5E1EC] bg-white hover:bg-[#F7FAFC] flex items-center justify-center gap-1.5 text-xs font-medium text-[#1E293B] transition cursor-pointer"
              >
                <IoLogoFacebook className="text-blue-500 w-5 h-5" />
                <span>Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => console.log("Microsoft OAuth")}
                className="h-9 rounded-lg border border-[#D5E1EC] bg-white hover:bg-[#F7FAFC] flex items-center justify-center gap-1.5 text-xs font-medium text-[#1E293B] transition cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 21 21">
                  <rect x="1" y="1" width="9" height="9" fill="#f25022" />
                  <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
                  <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
                  <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
                </svg>
                <span>Microsoft</span>
              </button>

              <button
                type="button"
                onClick={() => console.log("Apple OAuth")}
                className="h-9 rounded-lg border border-[#D5E1EC] bg-white hover:bg-[#F7FAFC] flex items-center justify-center gap-1.5 text-xs font-medium text-[#1E293B] transition cursor-pointer"
              >
                <FaApple className="w-5 h-5" />
                Apple
              </button>
            </div>
            {/* Top Register Link */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-[#475E75] my-2">
              <span>Don&apos;t have an account?</span>
              <Link
                href="/register"
                className="text-[#1D63DC] hover:underline font-semibold inline-flex items-center gap-0.5"
              >
                <span>Register</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            {/* Security Note */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-[#52657A] mt-5">
              <ShieldCheck className="w-4 h-4 text-[#0B3B60] shrink-0" />
              <span>Your data is safe and secure</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
