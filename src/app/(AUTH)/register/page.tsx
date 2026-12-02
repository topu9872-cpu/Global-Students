"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  User,
  GraduationCap,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  ChevronDown,
  UserPlus,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Star,
  UsersRound,
} from "lucide-react";
import Background_Image from "@/COMPONENTS/Shere/Background_Image";
import { IoLogoFacebook } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import FloatingCallout from "@/COMPONENTS/Shere/FloatingCallout";
import Global_Cap from "@/COMPONENTS/Shere/Global_Cap";
import { COUNTRIES, getCountryNames } from "@/COMPONENTS/UI/CountryCodeSelect";
import { FaApple } from "react-icons/fa";

type Role = "student" | "educator" | "institution";

const EMPTY_COUNTRY_NAMES: Record<string, string> = {};
const subscribeToCountryNames = () => () => {};
const getServerCountryNames = () => EMPTY_COUNTRY_NAMES;

export default function SignUpPage() {
  const [role, setRole] = useState<Role>("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [country, setCountry] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const countryNames = useSyncExternalStore(
    subscribeToCountryNames,
    getCountryNames,
    getServerCountryNames,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log({
      role,
      fullName,
      email,
      password,
      phone: phone ? `${countryCode}${phone}` : undefined,
      agreed,
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#F2F7FC] flex items-center justify-center p-3 sm:p-6">
      {/* Compact Split Container (Max 960px wide) */}
      <div className="w-full bg-white rounded-2xl shadow-[0_12px_40px_rgba(11,53,88,0.08)] border border-[#E2ECF5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="relative isolate hidden md:block md:col-span-6 bg-cover">
          <Background_Image
            url="/Gemini_Generated_Image_uq9bgtuq9bgtuq9b.jpg"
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

              <div className="mt-4 space-y-1.5 lg:mt-7">
                <h2 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
                  Join Global Students
                </h2>

                <p className="max-w-full text-sm font-medium leading-snug text-[#183C63] sm:text-base">
                  Start your learning journey
                  <br /> and build a brighter future.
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

              <ul className=" -mt-20 gap-y-3 text-[11px] font-semibold text-[#456585] sm:text-xs lg:text-sm">
                {[
                  "Access Premium Features",
                  "Track Your Progress",
                  "Get AI Learning Support",
                  "Join a Global Community",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 fill-[#aab510] text-white" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#B8CDE2] rounded-2xl border border-white/80 bg-white/85 px-2 py-3 shadow-sm backdrop-blur-sm">
              <div className="flex flex-col items-center gap-1 px-1 text-center">
                <div className="flex items-center gap-1 text-[#0B3558]">
                  <UsersRound className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-extrabold sm:text-base">
                    1M+
                  </span>
                </div>
                <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                  Students
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 px-1 text-center">
                <div className="flex items-center gap-1 text-[#0B3558]">
                  <Globe2 className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-extrabold sm:text-base">
                    120+
                  </span>
                </div>
                <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                  Countries
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 px-1 text-center">
                <div className="flex items-center gap-1 text-[#0B3558]">
                  <Star className="h-4 w-4 shrink-0 fill-[#E6B538] text-[#E6B538]" />
                  <span className="text-sm font-extrabold sm:text-base">
                    4.8/5
                  </span>
                </div>
                <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                  User Rating
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Compact Responsive Form (Full width on mobile, 7 cols on desktop) */}
        <div className="col-span-1 flex items-center justify-center p-5 sm:p-8 md:col-span-6 lg:col-span-6">
          <div className="w-full max-w-98">
            {/* Mobile-only Brand Header */}
            <div className="flex md:hidden items-center justify-center gap-2 mb-3 text-[#0B3558]">
              <GraduationCap className="w-6 h-6" />
              <span className="font-bold text-base tracking-tight">
                Global Students
              </span>
            </div>

            {/* Header */}
            <div className="text-center mb-4">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942]">
                Create Your Account
              </h1>
              <p className="text-xs sm:text-[13px] text-[#52657A] mt-0.5">
                Join thousands of students worldwide
              </p>
            </div>

            {/* Role Selector Tabs */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-full text-xs font-medium transition-all border cursor-pointer ${
                  role === "student"
                    ? "bg-[#0B3558] text-white border-[#0B3558] shadow-xs"
                    : "bg-white text-[#1E3A5F] border-[#D5E1EC] hover:border-[#0B3558]/40"
                }`}
              >
                <User className="w-3.5 h-3.5 shrink-0" />
                <span>Student</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("educator")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-full text-xs font-medium transition-all border cursor-pointer ${
                  role === "educator"
                    ? "bg-[#0B3558] text-white border-[#0B3558] shadow-xs"
                    : "bg-white text-[#1E3A5F] border-[#D5E1EC] hover:border-[#0B3558]/40"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                <span>Educator</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("institution")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-full text-xs font-medium transition-all border cursor-pointer ${
                  role === "institution"
                    ? "bg-[#0B3558] text-white border-[#0B3558] shadow-xs"
                    : "bg-white text-[#1E3A5F] border-[#D5E1EC] hover:border-[#0B3558]/40"
                }`}
              >
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>Institution</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2.5">
              {/* Full Name */}
              <div className="relative">
                <User className="w-4 h-4 text-[#475E75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-10 pl-10 pr-3.5 rounded-lg border border-[#CBD9E6] bg-white text-xs sm:text-sm text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none focus:border-[#0B3558] focus:ring-2 focus:ring-[#0B3558]/15 transition"
                />
              </div>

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

              {/* Confirm Password */}
              <div className="relative">
                <Lock className="w-4 h-4 text-[#475E75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-10 pl-10 pr-10 rounded-lg border border-[#CBD9E6] bg-white text-xs sm:text-sm text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none focus:border-[#0B3558] focus:ring-2 focus:ring-[#0B3558]/15 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label="Toggle confirm password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475E75] hover:text-[#0F2942] cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Number Input Group */}
              <div className="flex h-10 overflow-hidden rounded-lg border border-[#CBD9E6] bg-white transition focus-within:border-[#0B3558] focus-within:ring-2 focus-within:ring-[#0B3558]/15">
                {/* Phone Icon */}
                <div className="hidden xs:flex sm:flex items-center justify-center border-r border-[#CBD9E6] px-2.5 text-[#475E75]">
                  <Smartphone className="h-4 w-4" />
                </div>

                {/* Country Code + Real Flag */}
                <div className="relative flex shrink-0 items-center gap-1.5 border-r border-[#CBD9E6] bg-[#FAFBFD] px-2">
                  <span className={`fi fi-${country.toLowerCase()}`} />

                  <select
                    aria-label="Country code"
                    value={country}
                    onChange={(e) => {
                      const selected = COUNTRIES.find(
                        (c) => c.country === e.target.value,
                      );

                      if (selected) {
                        setCountry(selected.country);
                        setCountryCode(selected.code);
                      }
                    }}
                    className="max-w-19 cursor-pointer appearance-none bg-transparent pr-4 text-xs font-medium text-[#0F2942] focus:outline-none sm:text-sm"
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {COUNTRIES.map((c) => (
                      <option key={c.country} value={c.country}>
                        {countryNames[c.country] || c.country} ({c.code})
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-1 h-3 w-3 text-[#52657A]" />
                </div>

                {/* Phone Number */}
                <input
                  type="tel"
                  placeholder="Phone (Optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-w-0 px-3 text-xs text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none sm:text-sm"
                />
              </div>

              {/* Terms & Privacy Checkbox */}
              <label className="flex items-start gap-2 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-3.5 h-3.5 mt-0.5 rounded border-[#B8C9D9] text-[#0B3558] focus:ring-[#0B3558] shrink-0"
                />
                <span className="text-[11px] sm:text-xs text-[#33495E] leading-snug">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-[#1D63DC] hover:underline font-medium"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-[#1D63DC] hover:underline font-medium"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-10 mt-1.5 rounded-lg bg-[#0B3B60] hover:bg-[#082D4A] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-4 flex items-center justify-center">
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

            {/* Footer Link */}
            <p className="text-center text-xs text-[#33495E] mt-4">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-[#1D63DC] hover:underline font-semibold"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
