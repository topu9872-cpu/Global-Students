"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import {
  GraduationCap,
  Mail,
  ShieldCheck,
  Clock,
  ArrowRight,
  ArrowLeft,
  Info,
} from "lucide-react";
import FormLeftSide from "@/COMPONENTS/UI/FormLeftSide";

import { GiElectric } from "react-icons/gi";
import { FaHeartCircleCheck } from "react-icons/fa6";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { MdEmail } from "react-icons/md";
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
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formattedTimer = `00:${String(secondsLeft).padStart(2, "0")}`;

  const handleChange: OtpInputChangeHandler = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = digit;
    setOtp(nextOtp);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown: OtpInputKeyDownHandler = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste: OtpInputPasteHandler = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;

    const nextOtp = createEmptyOtp();
    pasted.split("").forEach((char, idx) => {
      nextOtp[idx] = char;
    });
    setOtp(nextOtp);

    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setOtp(createEmptyOtp());
    setSecondsLeft(90);
    inputRefs.current[0]?.focus();
    console.log("Resending 6-digit OTP to:", email);
  };

  const handleSubmit: AuthFormSubmitHandler = (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      alert("Please enter the complete 6-digit OTP.");
      return;
    }

    console.log("Verifying OTP:", { email, code });
    redirect("reset-password");
  };

  return (
    <main className="min-h-screen w-full bg-[#F2F7FC] flex items-center justify-center p-3 sm:p-6">
      {/* Compact Split Container */}
      <div className="w-full  bg-white rounded-2xl shadow-[0_12px_40px_rgba(11,53,88,0.08)] border border-[#E2ECF5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <FormLeftSide
          imageUrl="/Gemini_Generated_Image_nfhtg7nfhtg7nfht.jpg"
          title={
            <>
              Verify your
              <br />
              Email
            </>
          }
          description={
            <>
              We&apos;ve sent a 6-digit OTP to
              <br />
              {email && (
                <span className="flex items-center">
                  <MdEmail className="h-5 w-5 text-[#0B3558] " />{" "}
                  <span className="font-semibold">{email}</span>
                </span>
              )}{" "}
            </>
          }
          calloutClassName="relative -top-12 md:left-30 -rotate-10 md:-top-36 lg:left-70"
          footerItems={[
            {
              key: "Quick",
              content: (
                <>
                  <GiElectric className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">
                      Quick
                    </span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Verification
                    </span>
                  </div>
                </>
              ),
            },
            {
              key: "learn",
              content: (
                <>
                  <AiFillSafetyCertificate className="h-7 w-7 shrink-0 text-yellow-400" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">
                      Your Data
                    </span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      is Safe
                    </span>
                  </div>
                </>
              ),
            },
            {
              key: "unlock",
              content: (
                <>
                  <FaHeartCircleCheck className="h-7 w-7 shrink-0 fill-yellow-400 text-yellow-500" />
                  <div className="flex flex-col text-[#0B3558]">
                    <span className="text-sm font-extrabold sm:text-base">
                      Join Our
                    </span>
                    <span className="text-[10px] font-medium leading-tight text-[#35516D] sm:text-xs">
                      Learning Community
                    </span>
                  </div>
                </>
              ),
            },
          ]}
        />

        {/* Right Side: Compact Responsive OTP Card (Full width on mobile, 6 cols on desktop) */}
        <div className="col-span-1 md:col-span-6 flex items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-90">
            {/* Mobile-only Brand & Email Context */}
            <div className="flex md:hidden flex-col items-center text-center mb-4">
              <div className="flex items-center gap-2 text-[#0B3558] mb-1">
                <GraduationCap className="w-5 h-5" />
                <span className="font-bold text-sm tracking-tight">
                  Global Students
                </span>
              </div>
              <p className="text-xs text-[#475E75]">
                We&apos;ve sent a 6-digit OTP to{" "}
                <span className="font-semibold text-[#0F2942]">{email}</span>
              </p>
            </div>

            {/* Top Mail Shield Badge */}
            <div className="flex justify-center mb-3">
              <div className="relative w-14 h-14 rounded-full bg-[#E8F1FA] flex items-center justify-center text-[#0B3B60]">
                <Mail className="w-6 h-6" />
                <span className="w-5 h-5 rounded-full bg-[#0B3B60] text-white flex items-center justify-center absolute -bottom-0.5 -right-0.5 border-2 border-white">
                  <ShieldCheck className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Heading & Subtext */}
            <div className="text-center mb-5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942]">
                Enter OTP
              </h1>
              <p className="text-xs sm:text-[13px] text-[#52657A] mt-1">
                Please enter the 6-digit code sent to your email address
              </p>
            </div>

            {/* OTP Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 6-Digit OTP Inputs */}
              <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`OTP digit ${index + 1}`}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className="h-11 sm:h-12 w-full text-center text-base sm:text-lg font-bold rounded-xl border border-[#CBD9E6] bg-white text-[#0F2942] focus:outline-none focus:border-[#0B3B60] focus:ring-2 focus:ring-[#0B3B60]/20 transition"
                  />
                ))}
              </div>

              {/* Countdown & Resend OTP */}
              <div className="flex items-center justify-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942]">
                  <Clock className="w-3.5 h-3.5 text-[#0B3B60]" />
                  <span>{formattedTimer}</span>
                </span>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={secondsLeft > 0}
                  className={`font-semibold transition ${
                    secondsLeft > 0
                      ? "text-[#94A3B8] cursor-not-allowed"
                      : "text-[#1D63DC] hover:underline cursor-pointer"
                  }`}
                >
                  Resend OTP
                </button>
              </div>

              {/* Primary Verify & Continue Button */}
              <button
                type="submit"
                className="w-full h-10 sm:h-11 rounded-xl bg-[#0B3B60] hover:bg-[#082D4A] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Verify &amp; Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Divider */}
              <div className="relative py-0.5 flex items-center justify-center">
                <div className="w-full border-t border-[#E2ECF5]" />
                <span className="bg-white px-2.5 text-[11px] font-medium text-[#64748B]">
                  or
                </span>
                <div className="w-full border-t border-[#E2ECF5]" />
              </div>

              {/* Secondary Go Back Button */}
              <button
                type="button"
                onClick={() => router.back()}
                className="w-full h-10 sm:h-11 rounded-xl border border-[#CBD9E6] bg-white hover:bg-[#F7FAFC] text-[#0F2942] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Go Back</span>
              </button>
            </form>

            {/* Spam Folder Info Banner */}
            <div className="mt-4 rounded-xl bg-[#EEF4FB] px-3.5 py-2.5 flex items-start gap-2.5 text-left">
              <Info className="w-4 h-4 text-[#0B3B60] shrink-0 mt-0.5" />
              <p className="text-[11px] sm:text-xs text-[#33495E] leading-snug">
                Didn&apos;t receive the code? Check your spam folder or try
                again.
              </p>
            </div>

            {/* Optional Direct Login Link */}
            <p className="text-center text-[11px] text-[#64748B] mt-3">
              Already verified?{" "}
              <Link
                href="/login"
                className="text-[#1D63DC] hover:underline font-medium"
              >
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default VerifyEmailPage;
