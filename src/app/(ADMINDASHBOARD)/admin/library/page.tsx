import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const LibraryPage = LazyLoader(() => import("@/ADMINDASHBOARD/library.main"));

const Page = () => {
  return (
    <div>
      <LibraryPage />
    </div>
  );
};

export default Page;
