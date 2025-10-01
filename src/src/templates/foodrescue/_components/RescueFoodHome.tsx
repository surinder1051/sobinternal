import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const RescueFoodHome = ({ props }: any) => {
  return (
    <SiteContainer>
      <Box as="div" className="py-6 lgs:py-12">
        <Box
          as="div"
          className="flex items-center justify-center flex-col pb-4 lgs:pb-8 gap-4 text-center"
        >
          <Text as="h2" className="text-2xl 2xs:text-3xl font-sans px-6">
            {props?.label}
          </Text>
        </Box>
        <Box
          as="div"
          className="grid grid-cols-1 2xs:grid-cols-2 2md:grid-cols-3 2lg:grid-cols-5 gap-4 md:gap-6"
        >
          {props?.list.map((item: any, index: number) => (
            <Box
              key={index + "ww"}
              as="div"
              className="relative overflow-hidden cursor-pointer group rounded-2xl"
            >
              {item?.image && (
                <ImageWrapper
                  src={AemHost + item?.image}
                  alt={item.label}
                  height={230}
                  width={268}
                  className="rounded-2xl 2md:w-full w-full"
                />
              )}
              <Text
                as="p"
                className="absolute left-[50%] top-[50px] max-w-[170px] translate-x-[-50%] translate-y-[-50%] base font-bold text-brandSecondary text-center w-full"
              >
                {item.label}
              </Text>
              <Box
                as="div"
                className="card-box group-hover:h-full bg-hovercolor rounded-2xl flex duration-500 text-brandWhite transition-all ease-in-out items-center justify-center absolute bottom-0 h-0 left-0 right-0 margin-0 overflow-hidden text-center"
              >
                <Text
                  as="p"
                  className="card-text p-6 text-body"
                >{RenderHTML(item?.description)}</Text>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default RescueFoodHome;
