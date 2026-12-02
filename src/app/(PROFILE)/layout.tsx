
import ProfileHeader from "@/PROFILE_COMPONENTS/profile.ProfileHeader";
import type { ReactNode } from "react";
import DashboardNavBar from "@/COMPONENTS/Shere/dashboardNavBar";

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
      <DashboardNavBar />
      <ProfileHeader />
      {children}
    </div>
  );
};

export default ProfileLayout;
