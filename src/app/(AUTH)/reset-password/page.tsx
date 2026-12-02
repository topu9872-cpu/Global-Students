import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ResetPasswordPageContent = LazyLoader(
  () => import("@/COMPONENTS/Auth/ResetPasswordPage"),
);

const Page = () => {
  return <ResetPasswordPageContent />;
};

export default Page;
