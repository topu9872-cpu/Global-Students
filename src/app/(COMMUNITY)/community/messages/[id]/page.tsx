import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const DirectChatPage = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/message.ChatMain"),
);

const Page = () => {
  return (
    <div>
      <DirectChatPage />
    </div>
  );
};

export default Page;
