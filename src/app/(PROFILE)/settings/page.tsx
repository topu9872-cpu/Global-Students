import { LazyLoader } from "@/COMPONENTS/LazyLoder";

const SettingsPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/SettingsPage"),
);

export default function Page() {
  return <SettingsPageContent />;
}
