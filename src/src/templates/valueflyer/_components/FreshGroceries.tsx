import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { AemHost } from "@/utils/constant";
import Link from "@/components/Link";
const FreshGroceries = ({ props }: any) => {
  return (
    <Box as="div" className="md:mb-6 lgs:mb-0">
      <Box as="div" className="pt-[120px] sm:pt-[144px] lgs:pt-[146px]">
        <Box as="div" className="bg-brandBlack  pt-12 pb-6 md:py-12 relative">
          <SiteContainer>
            <Box as="div" className="">
              <Box
                as="div"
                className="flex   flex-wrap md:flex-nowrap  justify-between gap-6 w-full
               [&>div]:w-full 2xs:[&>div]:mx-[-10px] 2xs:[&>div]:w-1/2 
                sm:[&>div]:w-1/3 2xs:[&>div:first-child]:w-full  
              sm:[&>div:first-child]:w-1/3  mt-[-144px] lgs:mt-[-160px]"
              >
                {Array?.isArray(props?.cardlist) &&
                  props?.cardlist.map((item: any, index: number) => (
                    <Box
                      as="div"
                      key={index + "ww"}
                      className="rounded-xl  md:w-1/3"
                    >
                      <Box as="div" className="relative ">
                        {item.image && (
                          <ImageWrapper
                            src={AemHost + item.image}
                            height={256}
                            width={256}
                            alt="Feature"
                            className="w-[200px] lg:w-[256px] min-h-auto m-auto"
                          />
                        )}
                        <Box
                          as="div"
                          className="flex flex-col gap-2 justify-center items-center  mt-5 md:mt-6"
                        >
                          <Text
                            as="h3"
                            className="text-xl text-brandWhite font-sans text-center max-w-[210px]  sm:max-w-[240px] lg:max-w-[290px]"
                          >
                            {item?.label}
                          </Text>
                        </Box>
                      </Box>
                    </Box>
                  ))}
              </Box>
              {props?.linkTitle && (
                <Box className="flex justify-center  mt-8 lgs:mt-12">
                  <Button
                    asChild
                    variant="outline"
                    className="max-w-[200px] h-[40px] bg-brandWhite !text-body font-normal !px-[25.5px] !rounded-[100px]"
                  >
                    <Link
                      href={props?.link}
                      aria-label={
                        props?.linkAreaLabel || props?.linkTitle || "Learn More"
                      }
                      target={props?.target || "_self"}
                    >
                      {props?.linkTitle}
                    </Link>
                  </Button>
                </Box>
              )}
            </Box>
          </SiteContainer>
        </Box>
      </Box>
    </Box>
  );
};

export default FreshGroceries;
