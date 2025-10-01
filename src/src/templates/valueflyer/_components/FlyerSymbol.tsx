import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";

const FlyerSymbol = ({ props }: any) => {
  return (
    <Box as="div">
      <Box as="div" className="pt-3  md:pb-6 lgs:pb-0">
        <SiteContainer>
          {/* Wrapper for the Guarantee Text and Card Section */}
          <Box as="div" className="">
            {/* Added space between the text and grid */}
            <Box as="div" className="w-full  pt-[90px] md:pt-[120px]">
              {/* Card Grid Section */}
              <Box
                as="div"
                className="grid  grid-cols-1 2xs:grid-cols-2 sm:grid-cols-2 lgs:grid-cols-4  gap-x-4  md:gap-x-6 2lg:gap-x-5 
        gap-y-24 sm:gap-y-20 md:gap-y-32 xl:gap-y-0 w-full"
              >
                {props?.cardlist.map((item: any, index: number) => (
                  <Box
                    as="div"
                    key={index + "ww"}
                    className="rounded-xl w-full h-full bg-yellow50 px-0 py-[30px] sm:p-8 2lg:p-8"
                  >
                    {/* Image Positioned at the Top */}
                    <Box
                      as="div"
                      className="relative  mt-[-105px] md:mt-[-90px] 2md:mt-[-120px]"
                    >
                      {item?.image && (
                        <ImageWrapper
                          src={AemHost + item?.image}
                          height={256}
                          width={256}
                          alt="product"
                          className="lgs:px-1 m-auto"
                        />
                      )}

                      {/* Text Section */}
                      <Box
                        as="div"
                        className="flex flex-col gap-[10px] justify-center items-center max-w-[170px] sm:max-w-[247px] m-auto"
                      >
                        <Text
                          as="h3"
                          className="text-xl text-brandBlack font-sans text-center px-4"
                        >
                          {item?.label}
                        </Text>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </SiteContainer>
      </Box>
    </Box>
  );
};

export default FlyerSymbol;
