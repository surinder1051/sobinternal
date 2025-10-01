import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const GrillingGuidePage: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer>
      <Box as="div" className="max-w-[1196px] w-full m-auto">
        {props?.map((guide: any, index: any) => (
          <Box key={index}>
            <Text as="h2" className={`text-xl 2xs:text-2xl font-sans mb-6 ${props?.length === 1 && "mt-10"}`}>
              {guide.title}
            </Text>
            <ImageWrapper src={guide.image? AemHost + guide.image : ""} alt={guide.imagealt} height={440} width={520} className="m-auto" />

            <Box className="p-6 md:p-8 bg-grey100 lgs:my-8 my-6 grid gap-4">
              {guide?.subLinks?.map((item: any, index: any) => (
                <Text key={index} as="p" className="text-body font-normal">
                  <Text as="span" className="font-sans">
                    {item?.label}
                  </Text>
                  <Text as="span">{RenderHTML( item?.description)}</Text>
                </Text>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </SiteContainer>
  );
};

export default GrillingGuidePage;
