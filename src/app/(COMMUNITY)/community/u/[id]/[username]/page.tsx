import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ProfileContent = LazyLoader(
  () => import("@/COMMUNITYDASHBOARD/community.userprofile.main"),
);

const Page = () => {
  return (
    <div>
      <ProfileContent />
    </div>
  );
};

export default Page;
