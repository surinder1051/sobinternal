import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";

const FeaturesProductHeading = ({ props }: any) => {
  return (
    <>
      {props?.heading && (
        <Box
          as="div"
          className="bg-grey100  pt-[26px] md:pt-6 lgs:pt-12  mt-6 md:mt-3"
        >
          <SiteContainer>
            <Box
              as="div"
              className="flex flex-row items-center justify-between lg:pb-8 pb-4"
            >
              <Text
                as="h2"
                className="text-brandBlack text-md 2xs:text-2xl sm:text-3xl font-sans leading-normal common-sec-title"
                section-name={props?.heading}
              >
                {props?.heading}
              </Text>
              <Box as="div" className="recipes-view-all-btn">
                <Link
                  href={props?.ctalink ?? "#"}
                  aria-label={props?.ctatext}
                  target={props?.ctatarget}
                  className=" min-w-[90px] text-brandSecondary text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
                >
                  {props?.ctatext}
                </Link>
              </Box>
            </Box>
          </SiteContainer>
        </Box>
      )}
    </>
  );
};

export default FeaturesProductHeading;
