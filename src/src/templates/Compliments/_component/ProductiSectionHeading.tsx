import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";

const ProductiSectionHeading = ({ props }: any) => {
  return (
    <>
      {props?.heading && (
        <SiteContainer className="w-full mx-auto !pl-6 !pr-0 md:!pl-12 lgs:!px-[48px]  pt-6 lgs:pt-12">
          <Box className="flex flex-col lg:gap-8 gap-6">
            <Box
              as="div"
              className="flex flex-row items-center justify-between"
            >
              <Text
                as="h2"
                className="text-brandBlack lg:mb-6 mb-3 text-md 2xs:text-2xl xs:text-3xl font-sans leading-normal common-sec-title"
              >
                {props?.heading}
              </Text>

              {props?.ctatext && (
                <Box
                  as="div"
                  className="recipes-view-all-btn pr-6 md:pr-12 lgs:pr-0 ml-auto"
                >
                  <Link
                    href={props?.ctalink || "#"}
                    aria-label={props?.ctatext}
                    className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
                  >
                    {props?.ctatext}
                  </Link>
                </Box>
              )}
            </Box>
          </Box>
        </SiteContainer>
      )}
    </>
  );
};

export default ProductiSectionHeading;
