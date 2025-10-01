import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { fetchAemContent } from "@/services/aem";
import PageContainer from "@/components/Common/PageContainer";
import ScenePlusMap from "@/templates/sceneplus/_components/ScenePlusMap";
import type { Metadata } from "next";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.SCENE_PLUS);
  return {
    title: data?.brandSlug ?? "Sceneplus",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/sceneplus`,
    },
  };
}

const ScenePlus = async () => {
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Scene plus", href: null },
  ];
  const data = await fetchAemContent(AEM_LAYOUT_PATH.SCENE_PLUS);

  const { ItemsOrder, Items } = DestructureAEMLayout(data);

  return (
    <Box as="div" className="mx-auto max-w-[1920px]">
      <SiteContainer>
        <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
      </SiteContainer>

      <PageContainer
        layout={ItemsOrder}
        componentMap={ScenePlusMap}
        props={Items}
      />
    </Box>
  );
};
export default ScenePlus;
