import { fetchAemContent } from "@/services/aem";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { DestructureAEMLayout, RenderHTML } from "@/helpers/ServerFuncytions";

const breadcrumb: any = [
  { text: "Home", href: "/" },
  { text: "Food Hero", href: '/foodhero' },
];

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FOODHERO_RULES);
  return {
    title: data?.brandSlug ? data?.brandSlug : "Food Hero Rules",
    description: data?.description ? data?.description : "description",
    alternates: {
      canonical: `${webBaseUrl}/foodhero-rules`,
    },
  };
}

const Accessibility = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.FOODHERO_RULES);
  const { Items } = DestructureAEMLayout(res);

  return (
    <SiteContainer>
      <Box as="div" className="siteBreadcrumb">
        <AEMBreadcrumb breadcrumb={breadcrumb} data={res} />
      </Box>
      {Items?.text?.text && (
        <Box
          as="div"
          className="md:pb-12 pb-6 md:pt-6 pt-0 flex flex-col [&>h1]:text-3xl [&>h1]:font-sans [&>h2]md:mt-8 [&>h2]:mt-6 [&>h1]:text-brandBlack [&>h1]:font-extrabold [&>p]:text-body [&>p]:text-brandBlack [&>h2]:text-2xl [&>h2]:mb-4 [&>h2]:font-sans [&>h2]:text-brandBlack [&>h2]:font-extrabold"
        >{RenderHTML( Items?.text?.text )}</Box>
      )}
    </SiteContainer>
  );
};
export default Accessibility;
