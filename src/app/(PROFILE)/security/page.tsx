import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const SecurityPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/security.SecurityPage"),
);

const Page = () => {
  return <SecurityPageContent />;
};

export default Page;
