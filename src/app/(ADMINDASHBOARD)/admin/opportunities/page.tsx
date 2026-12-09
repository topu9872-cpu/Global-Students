import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const OpportunitiesPage = LazyLoader(
  () => import("@/ADMINDASHBOARD/opportunities.main"),
);

const Page = () => {
  return (
    <div>
      <OpportunitiesPage />
    </div>
  );
};

export default Page;
