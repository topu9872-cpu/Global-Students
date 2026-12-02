import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ForgotPasswordPageContent = LazyLoader(
  () => import("@/COMPONENTS/Auth/ForgotPasswordPage"),
);

const Page = () => {
  return <ForgotPasswordPageContent />;
};

export default Page;
