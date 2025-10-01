"use client";
import { SiteContainer } from "@/components/Container";
import { Box, Text, InnerBannerBox, Button } from "@dxp-feed/ui";
import Link from "@/components/Link";
import React from "react";

const BrochurePdf = ({ props }:any) => {
  const Brochure = props
  if (!Brochure) return null;

  return (
    <Box as="div" className="pt-6 lg:pt-12 pb-6" role="contentinfo">
      <SiteContainer>
        <InnerBannerBox
          imageUrl={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${Brochure?.image}`}
          altText={"Fruits & Vegetables"}
          bgColor="green"
          contentClassName="min-h-[184px] md:min-h-[170px] lg:min-h-[240px] lg:order-1 md:w-full lg:w-[50%] p-6 md:p-8 lg:px-12 lg:py-[46px] bg-brandSecondary"
          imgClassName="min-h-[142px] md:w-full md:min-h-[240px] lg:order-0 lg:w-[50%]"
        >
          <Box as="div" className="flex flex-col gap-6">
            <Text
              as="h2"
              className="text-brandWhite text-2xl md:text-3xl font-sans font-extrabold lg:max-w-[350px]"
            >
              {Brochure?.title}
            </Text>
            <Box
              as="div"
              className="flex flex-col 2xs:flex-row items-center gap-4"
            >
              <Button
                asChild
                variant="outline"
                className="font-normal !text-body w-full 2xs:w-auto"
              >
                <Link
                  href={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${Brochure?.link}`}
                  target="_blank"
                  aria-label="View price list"
                  className="border-brandWhite hover:border-brandWhite focus:border-brandWhite py-[9.5px] px-6 !text-body"
                >
                  {Brochure?.linktitle}
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="font-normal !text-body w-full 2xs:w-auto"
              >
                <Link
                  href={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${Brochure?.link2}`}
                  target="_blank"
                  aria-label="View brochure"
                  className="border-brandWhite hover:border-brandWhite focus:border-brandWhite py-[9.5px] px-6 !text-body"
                >
                  {Brochure?.linktitle2}
                </Link>
              </Button>
            </Box>
          </Box>
        </InnerBannerBox>
      </SiteContainer>
    </Box>
  );
};

export default BrochurePdf;
