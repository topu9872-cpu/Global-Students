import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ProfileOverview = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/profile.ProfileOverview"),
);
const ProfileHighlights = LazyLoader(
  () => import("@/PROFILE_COMPONENTS/profile.ProfileHighlights"),
);

export default function Page() {
  return (
    <main className="min-h-screen bg-(--page-bg) p-4 text-(--text-primary) transition-colors md:p-6">
      <div className="mx-auto max-w-6xl space-y-5">
        <ProfileOverview />
        <ProfileHighlights />
      </div>
    </main>
  );
}
