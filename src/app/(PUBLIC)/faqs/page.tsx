import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const FAQPage = LazyLoader(() => import("@/COMPONENTS/Support/FaqsPage"));
const Page = () => {
  return (
    <div>
      <FAQPage />
    </div>
  );
};

export default Page;
