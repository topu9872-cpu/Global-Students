"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronDown,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Smartphone,
  User,
  UserPlus,
} from "lucide-react";
import AuthShell from "@/COMPONENTS/Auth/AuthShell";
import SocialAuthButtons from "@/COMPONENTS/Auth/SocialAuthButtons";
import {
  COUNTRIES,
  getCountryNames,
  getServerCountryNames,
  subscribeToCountryNames,
} from "@/COMPONENTS/UI/CountryCodeSelect";
import type { AuthFormSubmitHandler, Role } from "@/COMPONENTS/Auth_Type";

const SignUpPage = () => {
  const [role, setRole] = useState<Role>("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [country, setCountry] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const countryNames = useSyncExternalStore(
    subscribeToCountryNames,
    getCountryNames,
    getServerCountryNames,
  );

  const handleSubmit: AuthFormSubmitHandler = (event) => {
    event.preventDefault();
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

  const inputClassName =
    "h-10 w-full rounded-xl border border-[#d8e2ec] bg-[#fbfcfe] px-3.5 text-sm text-[#13263a] outline-none transition placeholder:text-[#97a4b2] focus:border-[#17324d] focus:bg-white focus:ring-4 focus:ring-[#17324d]/8 sm:h-11";

  return (
    <AuthShell
      size="md"
      title="Create your account"
      subtitle="Choose your role and join the Global Students community."
      brandTagline="Join a global community"
    >
      <div className="mb-4 grid grid-cols-3 gap-2">
        {[
          { value: "student" as Role, label: "Student", icon: User },
          { value: "educator" as Role, label: "Educator", icon: GraduationCap },
          { value: "institution" as Role, label: "Institution", icon: Building2 },
        ].map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => setRole(value)}
            className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border text-xs font-bold transition sm:text-sm ${
              role === value
                ? "border-[#17324d] bg-[#17324d] text-white"
                : "border-[#d8e2ec] bg-white text-[#526479] hover:border-[#b7c6d5]"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <span className="relative block">
          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
          <input
            type="text"
            required
            placeholder="Full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className={`${inputClassName} pl-10`}
          />
        </span>

        <span className="relative block">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={`${inputClassName} pl-10`}
          />
        </span>

        <div className="grid gap-3 sm:grid-cols-2">
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${inputClassName} pl-10 pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label="Toggle password visibility"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7b8a9b]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              required
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={`${inputClassName} pl-10 pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              aria-label="Toggle confirm password visibility"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7b8a9b]"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
        </div>

        <div className="flex h-11 overflow-hidden rounded-xl border border-[#d8e2ec] bg-[#fbfcfe]">
          <div className="relative flex min-w-28 items-center border-r border-[#d8e2ec] px-2.5">
            <span className={`fi fi-${country.toLowerCase()}`} />
            <select
              aria-label="Country code"
              value={country}
              onChange={(event) => {
                const selected = COUNTRIES.find((item) => item.country === event.target.value);
                if (selected) {
                  setCountry(selected.country);
                  setCountryCode(selected.code);
                }
              }}
              className="ml-2 min-w-0 cursor-pointer appearance-none bg-transparent pr-5 text-sm text-[#13263a] outline-none"
            >
              <option value="" disabled>Code</option>
              {COUNTRIES.map((item) => (
                <option key={item.country} value={item.country}>
                  {countryNames[item.country] || item.country} ({item.code})
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-[#7b8a9b]" />
          </div>
          <span className="relative flex-1">
            <Smartphone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
            <input
              type="tel"
              placeholder="Phone number (optional)"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="h-full w-full pl-10 pr-3 text-sm text-[#13263a] outline-none"
            />
          </span>
        </div>

        <label className="flex cursor-pointer items-start gap-2 pt-1 text-xs leading-5 text-[#5d6e80]">
          <input
            type="checkbox"
            required
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#b9c7d4] accent-[#17324d]"
          />
          <span>
            I agree to the{" "}
            <Link href="/terms" className="font-semibold text-[#255c92] hover:underline">Terms</Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-semibold text-[#255c92] hover:underline">Privacy Policy</Link>
          </span>
        </label>

        <button
          type="submit"
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#17324d] text-sm font-bold text-white shadow-[0_10px_24px_rgba(23,50,77,0.16)] transition hover:bg-[#10283f] active:scale-[0.99] sm:h-11"
        >
          <UserPlus className="h-4 w-4" />
          Create account
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#e4eaf1]" />
        <span className="text-xs font-medium text-[#8a97a6]">or continue with</span>
        <div className="h-px flex-1 bg-[#e4eaf1]" />
      </div>
      <SocialAuthButtons registration />

      <p className="mt-6 text-center text-sm text-[#66778a]">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-[#255c92] hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
};

export default SignUpPage;
