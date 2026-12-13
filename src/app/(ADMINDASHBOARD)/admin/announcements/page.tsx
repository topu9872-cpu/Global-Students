import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";
const AnnouncementsMain = LazyLoader(
  () => import("@/ADMINDASHBOARD/announcements.main"),
);
const Page = () => {
  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8">
      <AnnouncementsMain />
    </main>
  );
};

export default Page;
