import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";

const ContactPage = LazyLoader(
  () => import("@/COMPONENTS/Support/ContactPage"),
);

const Page = () => {
  return (
    <div>
      <ContactPage />
    </div>
  );
};

export default Page;
