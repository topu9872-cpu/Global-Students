import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const AboutPage = LazyLoader(() => import("@/COMPONENTS/Support/AboutPage"));

const Page = () => {
  return (
    <div>
      <AboutPage />
    </div>
  );
};

export default Page;
