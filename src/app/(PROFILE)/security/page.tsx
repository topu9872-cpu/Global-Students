import { LazyLoader } from "@/COMPONENTS/LazyLoder";

const SecurityPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/security.SecurityPage"),
);

export default function Page() {
  return <SecurityPageContent />;
}
