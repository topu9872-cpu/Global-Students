import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const EditProfilePage = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/profile.EditProfilePage"),
);

export default function Page() {
  return <EditProfilePage />;
}
