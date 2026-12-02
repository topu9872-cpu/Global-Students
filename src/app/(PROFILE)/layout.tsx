
import ProfileHeader from "@/PROFILE_COMPONENTS/profile.ProfileHeader";
import type { ReactNode } from "react";

const ProfileLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
   <div
  className="min-h-screen transition-colors duration-300"
  style={{ backgroundColor: "var(--page-bg)" }}
>
  <ProfileHeader />
  {children}
</div>
  );
};

export default ProfileLayout;
