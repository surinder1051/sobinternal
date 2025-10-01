import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";

const TipsTricksHeading: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer className="w-full lgs:!px-[48px]">
      <Box as="div" className="flex flex-row items-center justify-between">
        <Text
          as="h2"
          className="text-brandBlack text-md 2xs:text-2xl sm:text-3xl font-sans leading-normal common-sec-title"
        >
          {props?.heading}
        </Text>
        <Box as="div" className="recipes-view-all-btn">
          <Link
            href={props?.ctalink ?? "#"}
            aria-label={props?.ctatext}
            className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
          >
            {props?.ctatext}
          </Link>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default TipsTricksHeading;
