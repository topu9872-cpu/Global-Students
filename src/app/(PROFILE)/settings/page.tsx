import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const SettingsPageContent = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/settings.SettingsPage"),
);

const Page = () => {
  return <SettingsPageContent />;
};

export default Page;
