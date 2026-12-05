import { LazyLoader } from "@/COMPONENTS/Shere/LazyLoder";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";

const ViewCertificatePage =LazyLoader(()=>import ('@/DASHBOARDCOMPONENTS/Certificates.ViewCertificatePage')) ;

const Page = () => {
  return (
    <ViewCertificatePage backButton={<OneByOneBack />} />
  );
};

export default Page;