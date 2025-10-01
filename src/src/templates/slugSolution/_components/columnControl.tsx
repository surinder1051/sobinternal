"use client"
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import PageWrapper from "./PageWrapper";
import { getComponentBySlug } from "./slugMap";
import { usePathname } from "next/navigation";
import Brand from "@/app/[locale]/(root)/products/brand/[brand]/brand";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import { Text } from "@dxp-feed/ui";

const ColumnControl: any = ({ props }: any) => {
  const pathName = usePathname();
  return (
    <SiteContainer>
      {props?.[":items"]?.["column-1"]?.[":items"]?.["sortandfilter"] ? <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
        <SiteContainer className="w-full [&>div]:mb-2">
          {props?.heading && (
            <Box as="div" className="mb-[24px]">
              <Text
                as="h3"
                className="!text-brandBlack font-extrabold !font-sans md:text-3xl text-2xl"
              >
                {props?.heading}
              </Text>
            </Box>
          )}
        </SiteContainer>
        <Box as="div" className="[&>div>div:last-child>div>div]:pb-0">
          <Brand brand={pathName.replaceAll("/", "")} />
        </Box>
      </AlgoliaSearchProvider> : <Box as="div" className="flex  flex-col lg:flex-row items-center">
        <PageWrapper
          layout={props?.[":itemsOrder"]}
          props={props?.[":items"]}
          componentMap={getComponentBySlug}
        />
      </Box>}
    </SiteContainer>
  );
};

export default ColumnControl;
