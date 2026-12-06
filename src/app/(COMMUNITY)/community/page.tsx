import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const CommunityPage = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/community.Main"),
);

const Page = () => {
  return (
    <div>
      <CommunityPage />
    </div>
  );
};

export default Page;
