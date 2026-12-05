"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Eye, EyeOff, Lock, RefreshCw } from "lucide-react";
import AuthShell from "@/COMPONENTS/Auth/AuthShell";
import type { AuthFormSubmitHandler, PasswordRequirement } from "@/COMPONENTS/Auth_Type";

const ResetPasswordPage = () => {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordRequirements: PasswordRequirement[] = [
    { label: "At least 8 characters", isMet: newPassword.length >= 8 },
    { label: "Uppercase and lowercase letters", isMet: /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword) },
    { label: "At least one number", isMet: /[0-9]/.test(newPassword) },
    { label: "At least one special character", isMet: /[^A-Za-z0-9]/.test(newPassword) },
  ];

  const handleSubmit: AuthFormSubmitHandler = (event) => {
    event.preventDefault();
    if (!passwordRequirements.every(({ isMet }) => isMet)) {
      alert("Please ensure your new password meets all security criteria.");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    router.push("/login");
  };

  const inputClassName =
    "h-10 w-full rounded-xl border border-[#d8e2ec] bg-[#fbfcfe] pl-10 pr-11 text-sm text-[#13263a] outline-none transition placeholder:text-[#97a4b2] focus:border-[#17324d] focus:bg-white focus:ring-4 focus:ring-[#17324d]/8 sm:h-11";

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Create a strong password to protect your account."
      brandTagline="Keep your account secure"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <span className="relative block">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
          <input
            type={showNewPassword ? "text" : "password"}
            required
            placeholder="New password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            className={inputClassName}
          />
          <button
            type="button"
            onClick={() => setShowNewPassword((visible) => !visible)}
            aria-label="Toggle new password visibility"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7b8a9b]"
          >
            {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </span>

        <span className="relative block">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b8a9b]" />
          <input
            type={showConfirmPassword ? "text" : "password"}
            required
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={inputClassName}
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

        <div className="grid gap-2 rounded-xl border border-[#e1e8ef] bg-[#f8fafc] p-4 sm:grid-cols-2">
          {passwordRequirements.map((requirement) => (
            <div key={requirement.label} className="flex items-center gap-2 text-xs">
              {requirement.isMet ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4c8b62]" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-[#a9b4bf]" />
              )}
              <span className={requirement.isMet ? "font-semibold text-[#31523b]" : "text-[#718093]"}>
                {requirement.label}
              </span>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#17324d] text-sm font-bold text-white shadow-[0_10px_24px_rgba(23,50,77,0.16)] transition hover:bg-[#10283f] active:scale-[0.99] sm:h-11"
        >
          <RefreshCw className="h-4 w-4" />
          Reset password
        </button>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#d8e2ec] bg-white text-sm font-bold text-[#35475a] transition hover:bg-[#f8fafc] sm:h-11"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </button>
      </form>
    </AuthShell>
  );
};

export default ResetPasswordPage;
