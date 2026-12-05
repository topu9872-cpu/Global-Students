import type { ReactNode } from "react";
import { GraduationCap, ShieldCheck } from "lucide-react";

type AuthShellProps = {
  title: string;
  subtitle: string;
  brandTagline: string;
  children: ReactNode;
  size?: "sm" | "md";
};

const AuthShell = ({
  title,
  subtitle,
  brandTagline,
  children,
  size = "sm",
}: AuthShellProps) => {
  return (
    <main className="relative grid min-h-dvh w-full place-items-center bg-[#f4f7fb] px-0 py-0 sm:px-6 sm:py-6">
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#dceafe]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#edf5e8]"
      />

      <section
        className={`relative z-10 mx-auto w-full ${
          size === "md" ? "sm:max-w-2xl lg:max-w-xl" : "max-w-md"
        }`}
      >
        <div className="w-full border-y border-[#dde6ef] bg-white p-4 shadow-[0_20px_60px_rgba(31,56,79,0.10)] sm:rounded-3xl sm:border sm:p-6">
          <div className="mb-5 flex items-center gap-3 text-[#17324d]">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17324d] text-white shadow-[0_8px_20px_rgba(23,50,77,0.18)]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight">Global Students</p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8290a0]">
                {brandTagline}
              </p>
            </div>
          </div>

          <header className="mb-4 text-center">
            <h1 className="text-xl font-bold tracking-tight text-[#13263a] sm:text-2xl">
              {title}
            </h1>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#6b7a8b]">
              {subtitle}
            </p>
          </header>
          {children}
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#7a8998]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Protected and secure access</span>
        </div>
      </section>
    </main>
  );
};

export default AuthShell;
