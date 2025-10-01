import { fetchAemContent } from "@/services/aem";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout, RenderHTML } from "@/helpers/ServerFuncytions";
import { AddFULLAEMURL } from "@/templates/articles/CommonFunctions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.ACCESSIBILITY);
  return {
    title: data?.brandSlug ?? "Accessibility",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/accessibility`,
    },
  };
}

const Accessibility = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.ACCESSIBILITY);
  const { Items } = DestructureAEMLayout(res);
  const breadcrumbList: any = [
    { text: "Home", href: "/" },
    { text: "Accessibility", href: null },
  ];

  return (
    <SiteContainer>
      <Box as="div" className="siteBreadcrumb">
        <AEMBreadcrumb breadcrumb={breadcrumbList} data={res} />
      </Box>
      <Box className="[&_h1]:text-3xl [&_h1]:lg:pb-8 [&_h1]:pb-6 [&_p]:text-body [&_p]:mb-4 [&_p>a]:underline [&_p>a]:underline-offset-1 mb-6  2md:mb-12 lg:mt-6  [&_p]:font-normal  [&_p>a]:text-base [&_p>a]:font-normal [&_p>a]:text-brandSecondary [&_h1]:font-sans [&_h1]:font-[800] ">
        {Items?.text?.text && (
          <Box as="div" className="[&_p:last-child]:mb-0">
            {RenderHTML(AddFULLAEMURL(Items?.text?.text))}
          </Box>
        )}
      </Box>
    </SiteContainer>
  );
};
export default Accessibility;
