import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ExploreOpportunitiesPage = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/Opportunity.main"),
);

const Page = () => {
  return (
    <div>
      <ExploreOpportunitiesPage />
    </div>
  );
};

export default Page;
