import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const CommunityPostsPage = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/post.MainPage"),
);

const Page = () => {
  return (
    <div>
      <CommunityPostsPage />
    </div>
  );
};

export default Page;
