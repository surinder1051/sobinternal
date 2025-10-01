"use server";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, AemHost, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import PromotionMap from "@/templates/recipePromise/_component/PromiseMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { RenderHTML } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.OUR_RECIPE_PROMISE);
  return {
    title: data?.brandSlug ?? "Our Recipe Promise",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/our-recipe-promise`,
    },
  };
}

const breadcrumbList: any = [
  { text: "Home", href: "/" },
  { text: "Our Recipe Promise" },
];

const RecipePromise: any = async () => {
  const OurRecipeLayout = await fetchAemContent(
    AEM_LAYOUT_PATH.OUR_RECIPE_PROMISE
  );
  const itemOrder =
    OurRecipeLayout?.[":items"]?.["root"]?.[":items"]?.["container"]?.[
    ":items"
    ]?.["container"]?.[":itemsOrder"];
  const layout =
    OurRecipeLayout?.[":items"]?.["root"]?.[":items"]?.["container"]?.[
    ":items"
    ]?.["container"]?.[":items"];
  const title = layout?.text;
  const column1 =
    layout?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"];
  const image =
    layout?.["columncontrol"]?.[":items"]?.["column-2"]?.[":items"]?.["image"];
  return (
    <>
      <SiteContainer>
        <Box as="div" className="siteBreadcrumb">
          <AEMBreadcrumb breadcrumb={breadcrumbList} data={OurRecipeLayout} />
        </Box>
      </SiteContainer>
      <SiteContainer>
        {title?.text && (
          <Box
            as="div"
            className="text-3xl font-bold  pt-4 lgs:pt-6   sm:mb-4 lgs:mb-8 font-sans"
          >{RenderHTML(title?.text)}</Box>
        )}

        <Box as="div" className="grid lg:flex recipeContents">
          <Box className=" w-full lg:w-2/3 lg:order-1 order-2 mr-6">
            {column1?.text && (
              <Box
                as="div"
                className=" [&>h2]:text-2xl  [&>h2]:font-sans [&>h2]:font-extrabold [&>h2]:mb-4 [&>p]:text-body [&>p]:font-normal [&>p]:mb-6"
              >{RenderHTML(column1?.text)}</Box>
            )}
          </Box>
          <Box className="flex justify-center items-center w-full lg:w-1/3 order-1 lg:order-2">
            {image?.src && (
              <ImageWrapper
                src={AemHost + image?.componentData?.image?.["repo:path"]}
                alt={image?.alt}
                className="max-w-[260px]  sm:max-w-full h-auto my-6"
                width={464}
                height={408}
              />
            )}
          </Box>
        </Box>
        <Box className="w-full">
          {layout?.text_1275787497?.text && (
            <Box
              as="div"
              className=" [&>h2]:text-2xl  [&>h2]:font-sans [&>h2]:font-extrabold [&>h2]:mb-4 [&>p]:text-body [&>p]:font-normal [&>p]:mb-6 [&>p:last-child]:mb-8"
            >{RenderHTML(layout?.text_1275787497?.text)}</Box>
          )}
        </Box>
        <Box as="div" className="flex recipePromiseContents mt-8 mb-12">
          <PageContainer
            layout={itemOrder}
            props={layout}
            componentMap={PromotionMap}
          />
        </Box>
      </SiteContainer>
    </>
  );
};
export default RecipePromise;
