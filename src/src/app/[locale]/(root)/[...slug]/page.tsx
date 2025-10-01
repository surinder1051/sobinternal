import NotFound from "@/app/not-found";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, WEB_META_TITLE, webBaseUrl } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import SlugMain from "@/templates/slugSolution/_components";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import SeoSchema from "@/templates/common/SeoSchema";

export async function generateMetadata({ params }: any) {
  const { slug } = await params;
  if (!slug) {
    return {
      title: `Page not found | ${WEB_META_TITLE}`,
      description: "Description",
    };
  }
  const URL = AEM_LAYOUT_PATH.SLUG_PAGE + slug.join("/") + ".model.json";
  const data = await fetchAemContent(URL);

  return {
    title: data?.brandSlug ?? `Page not found | ${WEB_META_TITLE}`,
    description:
      data?.description ?? "Sorry, the page you’re looking for doesn’t exist",
    alternates: {
      canonical: `${webBaseUrl}/${slug.join('/')}`,
    },
  };
}
const SummerBqPage = async ({
  params,
}: {
  params: Promise<{ slug: Array<string> }>;
}) => {
  const breadcrumb:any = [{ text: "Home", href: "/" }];
  const { slug } = await params;
   
  slug?.forEach((item: string, index: number) => {
    const isLast = index === slug.length - 1;
    breadcrumb.push({
      text: item,
      href: isLast ? null : `/${item}`,
    });
  });

  const URL = AEM_LAYOUT_PATH.SLUG_PAGE + slug.join("/") + ".model.json";
  const data = await fetchAemContent(URL);
  if (!data) {
    return NotFound();
  }
  const { Items, ItemsOrder } = DestructureAEMLayout(data);
  return (
    <>
      <SeoSchema data={Items} />
      <Box as="div" className="mb-3 lg:mb-6">
        <SiteContainer>
          <AEMBreadcrumb data={data} breadcrumb={breadcrumb} />
        </SiteContainer>
        <SlugMain Items={Items} ItemsOrder={ItemsOrder} />
      </Box>
    </>
  );
};

export default SummerBqPage;
