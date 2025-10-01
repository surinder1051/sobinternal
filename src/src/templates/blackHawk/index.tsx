"use client";
import React from "react";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { Box } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import Banner from "./_component/Banner";
import TopHeading from "./_component/TopHeading";
import TermsConditions from "./_component/TermsConditions";
import GiftCard from "./_component/GiftCard";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "BlackHawk", href: null },
];

const BlackHawk: React.FC = () => {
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
      <GiftCard/>
      <TermsConditions/>
    </>
  );
};
export default BlackHawk;
