import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import Link from "@/components/Link";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const OurPartRescueFood = ({ props }: any) => {
  return (
    <Box as="div" className="py-6 lgs:py-12 bg-[--grey100">
      <SiteContainer>
        <Box
          as="div"
          className="flex items-center justify-center flex-col pb-4 gap-4 text-center"
        >
          <Text as="h2" className="text-2xl font-sans">
            {props?.label}
          </Text>
        </Box>

        <Box
          as="div"
          className="flex items-center justify-center flex-col gap-6 lgs:pb-6"
        >
          {props?.description && (
            <Box
              as="p"
              className="text-body text-center [&_p]:mb-6"
            >{RenderHTML(props?.description )}</Box>
          )}
        </Box>

        <Box
          as="div"
          className="grid 2xs:grid-cols-3 sm:grid-cols-6 lg:grid-cols-6 xl:gap-16 gap-6 py-6 text-center justify-center max-w-[900px] mx-auto"
        >
          {Array.isArray(props?.list) &&
            props?.list.map((item: any, index: any) => (
              <Link
                key={index + "key"}
                href={`${item?.link || "#"}`}
                target={item?.target || "_self"}
              >
                <Box
                  as="div"
                  className="flex flex-col justify-center items-center gap-4"
                >
                  {item?.image && (
                    <ImageWrapper
                      src={AemHost + item?.image}
                      alt={item.imagealt}
                      height={72}
                      width={72}
                      className=""
                    />
                  )}
                  <Text as="h3" className="text-body font-bold">
                    {item.label}
                  </Text>
                </Box>
              </Link>
            ))}
        </Box>

        <Box as="div" className="text-center">
          {props?.bottomMessage && (
            <Text
              className="text-body font-bold"
            >{RenderHTML(props?.bottomMessage)}</Text>
          )}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default OurPartRescueFood;
