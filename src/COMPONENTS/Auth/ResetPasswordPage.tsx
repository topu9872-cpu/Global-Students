"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Circle,
  ShieldCheck,
} from "lucide-react";
import FormLeftSide from "@/COMPONENTS/UI/FormLeftSide";
import type {
  AuthFormSubmitHandler,
  PasswordRequirement,
} from "@/COMPONENTS/Auth_Type";

const ResetPasswordPage = () => {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Dynamic status evaluation based on standard patterns
  const meetsMinLength = newPassword.length >= 8;
  const meetsCaseRequirement =
    /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
  const meetsNumberRequirement = /[0-9]/.test(newPassword);
  const meetsSpecialRequirement = /[^A-Za-z0-9]/.test(newPassword);

  const passwordRequirements: PasswordRequirement[] = [
    { label: "Minimum 8 characters", isMet: meetsMinLength },
    {
      label: "Includes uppercase & lowercase letters",
      isMet: meetsCaseRequirement,
    },
    { label: "Includes a number", isMet: meetsNumberRequirement },
    { label: "Include a special character", isMet: meetsSpecialRequirement },
  ];

  const handleSubmit: AuthFormSubmitHandler = (e) => {
    e.preventDefault();

    if (!passwordRequirements.every(({ isMet }) => isMet)) {
      alert("Please ensure your new password meets all security criteria.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Password reset submitted successfully!");
  };

  return (
    <main className="min-h-screen w-full bg-[#F2F7FC] flex items-center justify-center p-3 sm:p-6">
      {/* Compact Split Container */}
      <div className="w-full  bg-white rounded-2xl shadow-[0_12px_40px_rgba(11,53,88,0.08)] border border-[#E2ECF5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <FormLeftSide
          imageUrl="/Gemini_Generated_Image_d0vdp4d0vdp4d0vd.jpg"
          title="Reset Your Password"
          description={
            <>
              Create a new password
              <br />
              to keep your account secure
            </>
          }
          calloutClassName="relative -top-12 md:left-30 -rotate-10 md:-top-36 lg:left-70"
          footerItems={[
            {
              key: "secure",
              content: (
                <>
                  <ShieldCheck className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">Secure</span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Your Account
                    </span>
                  </div>
                </>
              ),
            },
            {
              key: "strong",
              content: (
                <>
                  <CheckCircle2 className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">Strong</span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Password
                    </span>
                  </div>
                </>
              ),
            },
            {
              key: "protected",
              content: (
                <>
                  <ShieldCheck className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">Stay</span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Protected
                    </span>
                  </div>
                </>
              ),
            },
          ]}
        />

        {/* Right Side: Reset Password UI (Full width on mobile, 6 cols on desktop) */}
        <div className="col-span-1 md:col-span-6 flex items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-[390px]">
            {/* Mobile-only Header */}
            <div className="flex md:hidden flex-col items-center text-center mb-4">
              <div className="flex items-center gap-2 text-[#0B3558] mb-1">
                <GraduationCap className="w-5 h-5" />
                <span className="font-bold text-sm tracking-tight">
                  Global Students
                </span>
              </div>
              <p className="text-xs text-[#475E75]">
                Complete password update to recover access.
              </p>
            </div>

            {/* Lock Badge Icon */}
            <div className="flex justify-center mb-3">
              <div className="relative w-14 h-14 rounded-full bg-[#E8F1FA] flex items-center justify-center text-[#0B3B60]">
                <Lock className="w-6 h-6" />
                <span className="w-4 h-4 rounded-full bg-[#0B3B60] text-white flex items-center justify-center absolute bottom-0 right-0 border-2 border-white">
                  <RefreshCw className="w-2.5 h-2.5" />
                </span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="text-center mb-5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942]">
                Create New Password
              </h1>
              <p className="text-xs sm:text-[13px] text-[#52657A] mt-1">
                Your new password must be strong and secure.
              </p>
            </div>

            {/* Reset Password Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* New Password Input */}
              <div className="relative">
                <Lock className="w-4 h-4 text-[#475E75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showNewPassword ? "text" : "password"}
                  required
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full h-10 pl-10 pr-10 rounded-lg border border-[#CBD9E6] bg-white text-xs sm:text-sm text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none focus:border-[#0B3B60] focus:ring-2 focus:ring-[#0B3B60]/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475E75] hover:text-[#0F2942] cursor-pointer"
                >
                  {showNewPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Confirm New Password Input */}
              <div className="relative">
                <Lock className="w-4 h-4 text-[#475E75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-10 pl-10 pr-10 rounded-lg border border-[#CBD9E6] bg-white text-xs sm:text-sm text-[#0F2942] placeholder:text-[#6B7F93] focus:outline-none focus:border-[#0B3B60] focus:ring-2 focus:ring-[#0B3B60]/20 transition"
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

              {/* Password Requirements Checklist */}
              <div className="bg-[#EEF4FB] rounded-xl px-4 py-3.5 space-y-2 border border-[#E2ECF5]/40 text-left">
                {passwordRequirements.map((req, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    {req.isMet ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-xs ${
                        req.isMet
                          ? "text-[#0F2942] font-medium"
                          : "text-[#52657A]"
                      } leading-snug transition-colors`}
                    >
                      {req.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Reset Password Callout Button */}
              <button
                type="submit"
                className="w-full h-10 sm:h-11 rounded-xl bg-[#0B3B60] hover:bg-[#082D4A] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 shrink-0" />
                <span>Reset Password</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {/* Divider */}
              <div className="relative py-0.5 flex items-center justify-center">
                <div className="w-full border-t border-[#E2ECF5]" />
              </div>

              {/* Go Back / Sign In Navigation Button */}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="w-full h-10 sm:h-11 rounded-xl border border-[#CBD9E6] bg-white hover:bg-[#F7FAFC] text-[#0F2942] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Login</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ResetPasswordPage;
