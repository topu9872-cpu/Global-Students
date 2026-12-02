import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const EditProfilePage = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/profile.EditProfilePage"),
);

const Page = () => {
  return <EditProfilePage />;
};

export default Page;
