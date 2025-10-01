"use client";

import PageContainer from "@/components/Common/PageContainer";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import React, { ComponentType } from "react";

const LocationList = ({ props: region }: any) => {
  const layout = region?.[":itemsOrder"];
  const items = region?.[":items"];
  return (
    <Box
      as="div"
      className="flex flex-col gap-6 [&>*:first-child]:text-xl [&>*:first-child]:font-extrabold [&>*:first-child]:font-sans "
    >
      {Array?.isArray(layout) &&
        layout?.map((item, index: number) => (
          <Box
            as="div"
            className="[&>ul>li>a]:text-grey950 [&>ul>li>a]:underline hover:[&>ul>li>a]:no-underline [&>p]:mb-2 [&>ul>li]:text-brandBlack [&>ul]:text-body [&>ul]:flex [&>ul]:flex-col 
     [&>ul]:gap-2 [&>ul>li]:flex [&>ul>li]:gap-2 [&>ul>li]:items-center
     [&>ul>li]:before:content-['\e835'] [&>ul>li]:before:font-[fontello] [&>ul>li]:before:text-[23px] 
     [&>ul>li]:before:text-brandBlack [&>p>b]:text-body"
            key={index + "ww"}
          >
            {RenderHTML(items?.[item]?.text)}
          </Box>
        ))}
    </Box>
  );
};

const LocationMap: Record<string, ComponentType<any>> = {
  "column-1": LocationList,
  "column-2": LocationList,
  "column-3": LocationList,
};

export default function LocationsPage({ props }: any) {
  const items = props?.[":items"];
  const layout = props?.[":itemsOrder"];
  return (
    <SiteContainer>
      <Box as="div" className="">
        <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-6 lgs:pb-8">
          <PageContainer
            componentMap={LocationMap}
            props={items}
            layout={layout}
          />
        </Box>
      </Box>
    </SiteContainer>
  );
}
