import { LazyLoader } from "@/COMPONENTS/LazyLoder";

const EditProfilePage = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/EditProfilePage"),
);

export default function Page() {
  return <EditProfilePage />;
}
