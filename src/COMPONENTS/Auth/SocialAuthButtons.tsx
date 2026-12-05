"use client";

"use client";

import { useRouter } from "next/navigation";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io5";

type SocialAuthButtonsProps = {
  registration?: boolean;
};

const buttonClassName =
  "flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#D8E2EC] bg-white text-[11px] font-semibold text-[#27384a] transition hover:border-[#b9c8d7] hover:bg-[#f8fafc]";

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
    logMessage: "Facebook OAuth",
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

const SocialAuthButtons = ({ registration = false }: SocialAuthButtonsProps) => {
  const router = useRouter();

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {providers.map((provider) => (
        <button
          key={provider.name}
          type="button"
          onClick={() => {
            if (
              registration &&
              ["facebook", "microsoft", "apple"].includes(provider.name)
            ) {
              router.push(`/social-register?provider=${provider.name}`);
              return;
            }
            console.log(provider.logMessage);
          }}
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
