import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const SupportPage = LazyLoader(() => import("@/ADMINDASHBOARD/support.main"));

const Page = () => {
  return (
    <div>
      <SupportPage />
    </div>
  );
};

export default Page;
