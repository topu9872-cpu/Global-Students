import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const MessagesPage = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/messages.Main"),
);

const Page = () => {
  return (
    <div>
      <MessagesPage />
    </div>
  );
};

export default Page;
