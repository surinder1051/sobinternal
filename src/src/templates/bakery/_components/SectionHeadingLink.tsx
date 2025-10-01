import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";

const SectionHeadingLink = ({ props }: any) => {
  return (
    <Box as="div" className="pt-6 lg:pt-12">
      <SiteContainer className="w-full lgs:!px-[48px]">
        <Box as="div" className="flex flex-row items-center justify-between">
          <Text
            as="h2"
            className="text-brandBlack text-xl 2xs:text-2xl sm:text-3xl font-sans leading-normal common-sec-title"
          >
            {props?.heading}
          </Text>
          <Box as="div" className="recipes-view-all-btn">
            {props?.ctalink && (
              <Link
                href={props?.ctalink}
                className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
                aria-label={props?.ctatext}
              >
                {props?.ctatext}
              </Link>
            )}
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default SectionHeadingLink;
