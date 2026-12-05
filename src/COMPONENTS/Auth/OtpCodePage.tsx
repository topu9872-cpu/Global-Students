"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import AuthShell from "@/COMPONENTS/Auth/AuthShell";
import type {
  AuthFormSubmitHandler,
  OtpDigits,
  OtpInputChangeHandler,
  OtpInputKeyDownHandler,
  OtpInputPasteHandler,
  OtpInputRefs,
} from "@/COMPONENTS/Auth_Type";

const OTP_LENGTH = 6;
const createEmptyOtp = () => Array.from({ length: OTP_LENGTH }, () => "");

const VerifyEmailPage = () => {
  const router = useRouter();
  const email = "mehedi@example.com";
  const [otp, setOtp] = useState<OtpDigits>(createEmptyOtp());
  const [secondsLeft, setSecondsLeft] = useState(60);
  const inputRefs = useRef<OtpInputRefs>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((previous) => (previous > 0 ? previous - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange: OtpInputChangeHandler = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = digit;
    setOtp(nextOtp);
    if (digit && index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown: OtpInputKeyDownHandler = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste: OtpInputPasteHandler = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    const nextOtp = createEmptyOtp();
    pasted.split("").forEach((character, index) => {
      nextOtp[index] = character;
    });
    setOtp(nextOtp);
    inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setOtp(createEmptyOtp());
    setSecondsLeft(90);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit: AuthFormSubmitHandler = (event) => {
    event.preventDefault();
    if (otp.join("").length < OTP_LENGTH) {
      alert("Please enter the complete 6-digit code.");
      return;
    }
    router.push("/reset-password");
  };

  return (
    <AuthShell
      title="Verify your email"
      subtitle={`Enter the 6-digit code sent to ${email}.`}
      brandTagline="Email verification"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-6 gap-2" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              aria-label={`Code digit ${index + 1}`}
              value={digit}
              onChange={(event) => handleChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              className="h-10 w-full rounded-xl border border-[#d8e2ec] bg-[#fbfcfe] text-center text-lg font-bold text-[#13263a] outline-none transition focus:border-[#17324d] focus:bg-white focus:ring-4 focus:ring-[#17324d]/8 sm:h-12"
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#4d5e70]">
            <Clock className="h-4 w-4" />
            00:{String(secondsLeft).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handleResend}
            disabled={secondsLeft > 0}
            className={`font-bold ${
              secondsLeft > 0
                ? "cursor-not-allowed text-[#abb5bf]"
                : "cursor-pointer text-[#255c92] hover:underline"
            }`}
          >
            Resend code
          </button>
        </div>

        <button
          type="submit"
          className="h-10 w-full cursor-pointer rounded-xl bg-[#17324d] text-sm font-bold text-white shadow-[0_10px_24px_rgba(23,50,77,0.16)] transition hover:bg-[#10283f] active:scale-[0.99] sm:h-11"
        >
          Verify and continue
        </button>

        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#d8e2ec] bg-white text-sm font-bold text-[#35475a] transition hover:bg-[#f8fafc] sm:h-11"
        >
          <ArrowLeft className="h-4 w-4" />
          Go back
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#66778a]">
        Already verified?{" "}
        <Link href="/login" className="font-bold text-[#255c92] hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  );
};

export default VerifyEmailPage;
