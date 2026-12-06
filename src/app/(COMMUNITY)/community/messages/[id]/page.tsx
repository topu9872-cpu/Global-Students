import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const DirectChatPage = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/community.ChatMain"),
);

const Page = () => {
  return (
    <div>
      <DirectChatPage />
    </div>
  );
};

export default Page;
