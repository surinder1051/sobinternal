
import React from "react";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { Box } from "@dxp-feed/ui/Box";
import Rules from "./_component/Rules";
import { SiteContainer } from "@/components/Container";
import RulesDetails from "./_component/RulesDetails";
import RulesHeading from "./_component/RulesHeading";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Rules & Regulations", href: null },
];

const GameDayReadyRules: React.FC = () => {
  return (
    <>
      <Box as="div" className="flex flex-col">
        <Box>
          <SiteContainer>
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
          </SiteContainer>
        </Box>
      </Box>
     <Rules/> 
     <RulesHeading/>
     <RulesDetails/>
   
    </>
  );
};
export default GameDayReadyRules;
