"use client";

import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io5";

const buttonClassName =
  "flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#D5E1EC] bg-white text-xs font-medium text-[#1E293B] transition hover:bg-[#F7FAFC]";

const providers = [
  {
    name: "google",
    label: "Google",
    logMessage: "Google OAuth",
    icon: <FcGoogle className="h-5 w-5" />,
  },
  {
    name: "facebook",
    label: "Facebook",
    logMessage: "GitHub OAuth",
    icon: <IoLogoFacebook className="h-5 w-5 text-blue-500" />,
  },
  {
    name: "microsoft",
    label: "Microsoft",
    logMessage: "Microsoft OAuth",
    icon: (
      <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 21 21">
        <rect x="1" y="1" width="9" height="9" fill="#f25022" />
        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
        <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
        <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
      </svg>
    ),
  },
  {
    name: "apple",
    label: "Apple",
    logMessage: "Apple OAuth",
    icon: <FaApple className="h-5 w-5" />,
  },
];

const SocialAuthButtons = () => {
  return (
    <div className="grid grid-cols-4 gap-2">
      {providers.map((provider) => (
        <button
          key={provider.name}
          type="button"
          onClick={() => console.log(provider.logMessage)}
          className={buttonClassName}
        >
          {provider.icon}
          <span>{provider.label}</span>
        </button>
      ))}
    </div>
  );
};

export default SocialAuthButtons;
