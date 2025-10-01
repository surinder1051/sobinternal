import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import React from "react";

const MaintenanceHeader = () => {
  return (
    <header className="w-full bg-brandSecondary py-4 text-center border-b border-neutral100">
      <SiteContainer>
        <ImageWrapper
          src="/logo/logo-white.svg"
          alt="Sobeys Logo"
          height={70}
          width={100}
        />
      </SiteContainer>
    </header>
  );
};

export default MaintenanceHeader;