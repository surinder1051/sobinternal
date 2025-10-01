"use client";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { useState } from "@/utils/hooks/reactUseCustomHooks";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const FlyerProduct = (props: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const data = props?.props;
  return (
    <Box as="div" className="">
      <SiteContainer>
        <Box as="div" className="flex flex-col justify-center items-center8">
          <Box as="div" className="w-full  pt-[80px] md:pt-[125px]">
            <Box
              as="div"
              className="grid  grid-cols-1 2xs:grid-cols-2 sm:grid-cols-2 lgs:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-24 2xs:gap-y-20 sm:gap-y-24 lg:gap-y-0 w-full"
            >
              {Array?.isArray(data?.cardlist) &&
                data?.cardlist.map((flyerproductdata: any, index: number) => (
                  <Box
                    as="div"
                    key={index + "sx"}
                    className="rounded-xl w-full bg-primary500 h-full  p-6 2lg:p-8"
                    style={{
                      backgroundColor: data?.themeBgColor,
                    }}
                  >
                    <Box
                      as="div"
                      className="relative  mt-[-130px] 2xs:mt-[-90px] sm:mt-[-110px]  lg:mt-[-100px] 2lg:mt-[-125px]"
                    >
                      <ImageWrapper
                        src={AemHost + flyerproductdata?.image}
                        height={256}
                        width={256}
                        alt={flyerproductdata?.imagealt ?? "product"}
                        className="lgs:px-1 m-auto"
                      />

                      <Box
                        as="div"
                        className="flex flex-col gap-[10px] justify-center items-center"
                      >
                        <Text
                          as="h3"
                          className="text-xl 4xl:text-lg 5xl:text-xl text-brandBlack font-sans text-center px-4 font-extrabold  3xl:min-h-full lgs:min-h-[59px] min-h-full"
                        >
                          {flyerproductdata?.label}
                        </Text>
                        <Text
                          as="p"
                          className="text-body text-center font-normal max-w-[280px]"
                        >{RenderHTML(flyerproductdata?.description)}</Text>
                      </Box>
                    </Box>
                  </Box>
                ))}
            </Box>
          </Box>
          <Box as="div" className="w-full py-6 lgs:py-8 flex flex-col gap-4 border-b-[1px] border-grey300 border-solid mx-auto">
            <Text
              as="p"
              className="text-body font-normal  text-left lgs:text-center"
            >
              {RenderHTML(data?.bottomdesc)}
            </Text>
            <Box
              as="div"
              className="flex justify-start lg:justify-center items-start  lg:items-center  flex-col"
            >
              <Link
                href={"#"}
                className="text-brandSecondary text-body font-bold leading-normal  underline hover:no-underline"
                aria-label={data?.ariaLabel1}
                onClick={(e) => {
                  e.preventDefault();
                  setIsVisible(!isVisible);
                }}
              >
                {data?.ariaLabel1}
              </Link>

              <Box
                as="div"
                className={`text-gray-700 text-sm transition-all duration-500 ease-in-out overflow-hidden ${
                  isVisible ? "opacity-100 max-h-[500px]" : "opacity-0 max-h-0"
                }`}
              >
                <Box
                  as="div"
                  className="[&>p]:text-body [&>p]:mb-4 [&>p]:mt-2 [&>p>b]:uppercase"
                >{RenderHTML(data?.bottomdesc2)}</Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default FlyerProduct;
