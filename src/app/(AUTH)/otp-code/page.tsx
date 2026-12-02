import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const OtpCodePageContent = LazyLoader(
  () => import("@/COMPONENTS/Auth/OtpCodePage"),
);

const Page = () => {
  return <OtpCodePageContent />;
};

export default Page;
