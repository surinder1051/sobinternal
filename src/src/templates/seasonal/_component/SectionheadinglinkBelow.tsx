import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";

const SectionheadinglinkBelow: React.FC<any> = ({ props }) => {

  return (
    <SiteContainer className="w-full">
      <Box
        as="div"
        className="moreInspiration flex flex-col lg:gap-8 gap-4
        lg:my-12 my-6"
      >
        <Box as="div" className="flex flex-row items-center justify-between">
          <Text as="h3" className="text-brandBlack text-md 2xs:text-2xl xs:text-3xl font-extrabold leading-normal common-sec-title">
            {props?.heading}
          </Text>
          <Box as="div" className="recipes-view-all-btn">
            <Link
              href={props?.ctalink}
              aria-label=  {props?.ctatext}
              className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
            >
              {props?.ctatext}
            </Link>
          </Box>
        </Box>
      </Box>
      {/* <Box as="div" className="adSlot flex items-center justify-center">
        <ImageWrapper src="/adBanner-728_90.png" height={90} width={720} alt="Ad Banner"></ImageWrapper>
      </Box> */}
    </SiteContainer>
  );
};

export default SectionheadinglinkBelow;
