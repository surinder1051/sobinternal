import PageContainer from "@/components/Common/PageContainer";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React, { ComponentType } from "react";

const TextComp = ({ props }: any) => {
  const data = props?.[":items"];
  return (
    <Box>
      <Text as="p" className="[&>p]:mb-6 text-body">
        {RenderHTML(data?.text?.text)}
      </Text>
      <Box
        as="blockquote"
        className="mt-4 md:mt-6 lgs:mt-4 bg-grey100  p-6 md:p-8 text-base border-brandSecondary border-l-[5px] font-normal"
      >
        <Text as="p" className="text-base">
          {RenderHTML(data?.text_1296372618?.text)}
        </Text>
      </Box>
    </Box>
  );
};

const ImageComponent = ({ props }: any) => {
  const data = props?.[":items"];
  return (
    <Box>
      {data?.image?.src && (
        <ImageWrapper
          src={AemHost + data?.image?.src}
          alt={data?.image?.alt + "store image"}
          width={708}
          height={350}
          className="w-full"
        />
      )}
    </Box>
  );
};

const ContentMap: Record<string, ComponentType<any>> = {
  "column-1": TextComp,
  "column-2": ImageComponent,
};

const ContentSection = ({ props }: any) => {
  const layout = props?.[":itemsOrder"];
  const items = props?.[":items"];
  return (
    <SiteContainer>
      <Box className="py-6 lgs:py-12 grid  grid-cols-1 lg:grid-cols-2 gap-6">
        <PageContainer
          componentMap={ContentMap}
          layout={layout}
          props={items}
        />
      </Box>
    </SiteContainer>
  );
};

export default ContentSection;
