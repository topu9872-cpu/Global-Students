import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const RegisterPageContent = LazyLoader(
  () => import("@/COMPONENTS/Auth/RegisterPage"),
);

const Page = () => {
  return <RegisterPageContent />;
};

export default Page;
