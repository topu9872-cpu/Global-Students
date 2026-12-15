import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const StudyGroupsClient = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/study-groups.StudyGroupsClient"),
);

const Page = () => {
  return (
    <div>
      <StudyGroupsClient />
    </div>
  );
};

export default Page;
