import { Container } from "@dxp-feed/ui/Container";
import { SiteContainer } from "@/components/Container";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import VideosClient from "@/templates/videos/_components/videosClient";
import { AEM_LAYOUT_PATH, AEM_DATA_PATH, webBaseUrl } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.VIDEO);
  return {
    title: data?.brandSlug ?? "Videos",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/videos`,
    },
  };
}

const breadcrumbList = [
  { text: "Home", href: "/" },
  { text: "Videos", href: "" },
];

const VideosPage = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.VIDEO);
  const videos = await fetchAemContent(AEM_DATA_PATH.VIDEO);
  const { Items } = DestructureAEMLayout(data);

  const videosData = videos.data["videoModelList"]["items"];
  
  return (
    <>
      <Container className="px-6 2md:px-12 !max-w-[1536px]">
        <AEMBreadcrumb data={data} breadcrumb={breadcrumbList} />
      </Container>
      <SiteContainer className="mb-6">
        <VideosClient videoData={videosData} aemData={Items}/>
      </SiteContainer>
    </>
  );
};

export default VideosPage;
