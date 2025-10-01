import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const CustomerCare = ({ props }: any) => {
  return (
    <Box as="div" className="pt-3 pb-3 lg:pb-6  lg:pt-6">
      <SiteContainer className="w-full">
        <Box
          as="div"
          className="flex flex-col [&>h2]:text-brandBlack  text-xl xs:[&>h2]:text-2xl [&>h2]:mb-4 lgs:[&>h2]:mb-6 md:[&>h2]:text-3xl [&>h2]:font-sans [&>h2]:font-extrabold [&>h2]:text-left"
        >
          <Text as="h2">{props?.title}</Text>
        </Box>
        <Box as="div" className="[&>p]:mb-2  [&>p]:text-body">
          {RenderHTML(props?.subheading)}
        </Box>

        <Box
          as="div"
          className="flex gap-2 md:gap-20 flex-col  md:flex-row [&>div>p>a]:text-brandSecondary  [&>div>p>a]:underline  [&>div>p]:text-body  [&>div>h3]:text-body [&>div>h3]:font-bold"
        >
          {Array.isArray(props?.cclist) &&
            props?.cclist.map((item: any, index: any) => (
              <Box key={index}>{RenderHTML(item?.description)}</Box>
            ))}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default CustomerCare;
