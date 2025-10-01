"use client";
import React from "react";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { Box } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import Banner from "./_component/Banner";
import TopHeading from "./_component/TopHeading";
import OurFlyer from "./_component/OurFlyer";
import ProudlyCards from "./_component/ProudlyCards";
import ProudlyCardHeading from "./_component/ProudlyCardHeading";
import ProudlyLogos from "./_component/ProudlyLogos";
import LegalRules from "./_component/LegalRules";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Proudly Canadian", href: null },
];

const ProudlyCanadian: React.FC = () => {
  return (
    <>
      <Box as="div" className="flex flex-col">
        <Box>
          <SiteContainer>
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
          </SiteContainer>
        </Box>
      </Box>

      <Banner />
      <TopHeading/>
      <OurFlyer/>
      <ProudlyCardHeading/>
      <ProudlyCards/>
      <ProudlyLogos/>
      <LegalRules/>

    </>
  );
};
export default ProudlyCanadian;
