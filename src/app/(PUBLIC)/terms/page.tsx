import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const TermsPage = LazyLoader(() => import("@/COMPONENTS/Support/TermsPage"));
const Page = () => {
  return (
    <div>
      <TermsPage />
    </div>
  );
};

export default Page;
