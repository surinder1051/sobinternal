import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";

const TermsConditions = () => {
  return (
    <Box as="div" className="bg-grey50 py-12">
      <SiteContainer className="w-full">
        <Box
          as="div"
          className="flex flex-col [&>h2]:text-brandBlack [&>h2]:mb-4  md:[&>h2]:mb-[30px] [&>h2]:text-2xl md:[&>h2]:text-3xl [&>h2]:font-sans [&>h2]:font-extrabold [&>h2]:text-center"
        >
          <Text as="h2">Terms and Conditions</Text>

        

          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack [&>p]:text-center [&>p]:max-w-[980px] [&>p]:m-auto">
            <Text as="p">
              Offer valid during March 6 – 12, 2025. No rainchecks or price
              matching. See gift card for details, terms, conditions, and (if
              applicable) fees. Subject to availability. Cards issued by Peoples
              Trust Company.
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default TermsConditions;
