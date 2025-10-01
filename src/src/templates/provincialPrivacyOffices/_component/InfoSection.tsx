import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const InfoSection = ({ props }: any) => {
  const column1 = props?.[":items"]?.["column-1"];
  const column2 = props?.[":items"]?.["column-2"];
  const column3 = props?.[":items"]?.["column-3"];

  return (
    <SiteContainer className="w-full">
      <Box as="div" className="">
        <Box
          as="div"
          className="grid xl:grid-cols-3  md:grid-cols-2 grid-cols-1 justify-between gap-6 mb-6 lg:mb-8  [&>div]:flex  [&>div]:gap-2 [&>div]:flex-col [&>div>p>a]:text-brandSecondary  [&>div>p>a]:underline  [&>div>p]:text-body  [&>div>h3]:text-body [&>div>h3]:font-bold"
        >
          {column1 && <Box>{RenderHTML(column1?.[":items"]?.text?.text)}</Box>}
          {column2 && (
            <Box>{RenderHTML(column2?.[":items"]?.text_copy?.text)}</Box>
          )}
          {column3?.[":items"]?.text_copy_copy && (
            <Box>{RenderHTML(column3?.[":items"]?.text_copy_copy?.text)}</Box>
          )}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default InfoSection;
