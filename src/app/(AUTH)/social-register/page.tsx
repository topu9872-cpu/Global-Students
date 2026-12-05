import SocialRegisterPage from "@/COMPONENTS/Auth/SocialRegisterPage";

type SocialRegisterRouteProps = {
  searchParams: Promise<{ provider?: string }>;
};

const SocialRegisterRoute = async ({
  searchParams,
}: SocialRegisterRouteProps) => {
  const { provider } = await searchParams;
  return <SocialRegisterPage provider={provider ?? null} />;
};

export default SocialRegisterRoute;
