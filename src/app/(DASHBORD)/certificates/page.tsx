import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";

const CertificatesMain = LazyLoader(
  () => import("@/DASHBOARDCOMPONENTS/Certificates.main"),
);

const Page = () => {
  return (
    <CertificatesMain backButton={<OneByOneBack />} />
  );
};

export default Page;
