"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Mail,
  Send,
  ArrowRight,
  ArrowLeft,
  Check,
  Info,
} from "lucide-react";
import FormLeftSide from "@/COMPONENTS/UI/FormLeftSide";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { GiElectric } from "react-icons/gi";
import { FaHeartCircleCheck } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io5";
import { FaApple } from "react-icons/fa";
import { redirect } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.endsWith("@gmail.com")) {
      redirect("/otp-code");
    }
    console.log({ email });
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen w-full bg-[#F2F7FC] flex items-center justify-center p-3 sm:p-6">
      <div className="w-full bg-white rounded-2xl shadow-[0_12px_40px_rgba(11,53,88,0.08)] border border-[#E2ECF5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <FormLeftSide
          imageUrl="\Gemini_Generated_Image_q5aixeq5aixeq5ai.jpg"
          title="Forgot Your Password?"
          description={
            <>
              No worries! Enter your email address
              <br /> and we&apos;ll send you a reset link.
            </>
          }
          flightPath={{
            containerClassName: "relative flex h-6 justify-center",
            svgClassName:
              "absolute left-1/2 top-0 h-16 w-auto max-w-full -translate-x-1/2",
          }}
          calloutClassName="relative -top-12 -rotate-10 hidden xl:block md:left-30 md:-top-44 lg:left-70"
          footerItems={[
            {
              key: "secure",
              content: (
                <>
                  <AiFillSafetyCertificate className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">Secure</span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      &amp; Safe
                    </span>
                  </div>
                </>
              ),
            },
            {
              key: "fast",
              content: (
                <>
                  <GiElectric className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">Fast</span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Recovery
                    </span>
                  </div>
                </>
              ),
            },
            {
              key: "always",
              content: (
                <>
                  <FaHeartCircleCheck className="h-7 w-7 shrink-0 fill-yellow-400 text-yellow-500" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">Always</span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Here to Help
                    </span>
                  </div>
                </>
              ),
            },
          ]}
        />
        {/* Right Side: Compact Responsive Reset Form (Full width on mobile, 6 cols on desktop) */}
        <div className="col-span-1 md:col-span-6 flex flex-col justify-between p-5 sm:p-8">
          <div className="w-full max-w-95 mx-auto my-auto">
            {/* Top Back to Login Link */}
            <div className="flex items-center justify-center md:justify-end mb-4">
              <Link
                href="/login"
                className="text-xs text-[#33495E] hover:text-[#0B3558] font-medium inline-flex items-center gap-1.5 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Login</span>
              </Link>
            </div>

            {/* Mobile-only Brand Header */}
            <div className="flex md:hidden items-center justify-center gap-2 mb-3 text-[#0B3558]">
              <GraduationCap className="w-6 h-6" />
              <span className="font-bold text-base tracking-tight">
                Global Students
              </span>
            </div>

            {/* Mail Badge Icon */}
            <div className="flex justify-center mb-3">
              <div className="relative w-14 h-14 rounded-full bg-[#E6F0FA] flex items-center justify-center text-[#0B3B60]">
                <Mail className="w-6 h-6" />
                <span className="w-4 h-4 rounded-full bg-[#0B224B] text-white flex items-center justify-center absolute bottom-0 right-0 ring-2 ring-white">
                  <Check className="w-2.5 h-2.5 stroke-3" />
                </span>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942]">
                Reset Your Password
              </h1>
              <p className="text-xs sm:text-[13px] text-[#52657A] mt-1 leading-relaxed">
                Enter your email address and we&apos;ll send you a password
                reset link.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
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

              <button
                type="submit"
                className="w-full h-10 mt-1 rounded-lg bg-[#0B3B60] hover:bg-[#082D4A] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Reset Link</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {submitted && (
              <p className="text-center text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg py-2 px-3 mt-3">
                Reset link sent to{" "}
                <span className="font-semibold">{email}</span>.
              </p>
            )}

            {/* Divider */}
            <div className="relative my-4 flex items-center justify-center">
              <div className="w-full border-t border-[#D8E2EC]" />
              <span className="bg-white px-2.5 text-[11px] font-medium text-[#475E75] whitespace-nowrap">
                or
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
                <span>Google</span>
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

            {/* Spam Folder Notice */}
            <div className="mt-4 rounded-xl bg-[#EEF4FB] px-3.5 py-2.5 flex items-center gap-2.5 text-[11px] sm:text-xs text-[#2B4257]">
              <Info className="w-4 h-4 text-[#0B3B60] shrink-0" />
              <span>
                Make sure to check your spam folder if you don&apos;t see the
                email.
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
