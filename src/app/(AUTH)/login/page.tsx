import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const LoginPageContent = LazyLoader(
  () => import("@/COMPONENTS/Auth/LoginPage"),
);

const Page = () => {
  return <LoginPageContent />;
};

export default Page;
