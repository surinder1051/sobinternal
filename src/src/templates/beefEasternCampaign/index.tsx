"use client";
import React from "react";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { Box } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import Banner from "./_component/Banner";
import Heading from "../bakery/_components/Heading";
import TopHeading from "./_component/Heading";

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Beef Eastern Campaign", href: null },
];

const BeefEasternCampaign: React.FC = () => {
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

</>
  );
};
export default BeefEasternCampaign;
