import Footer from "@/COMPONENTS/Shere/Footer";
import Navbar from "@/COMPONENTS/Shere/Navbar";
import type { ReactNode } from "react";

const PublicLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
        <Navbar/>
      {children}
      <Footer/>
    </div>
    
  );
};

export default PublicLayout;