import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const SettingsPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/settings.SettingsPage"),
);

export default function Page() {
  return <SettingsPageContent />;
}
