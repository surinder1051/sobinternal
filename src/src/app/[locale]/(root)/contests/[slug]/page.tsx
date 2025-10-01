import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import PageContainer from "@/components/Common/PageContainer";
import { SiteContainer } from "@/components/Container";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { fetchAemContent } from "@/services/aem";
import ContestsDetailMap from "@/templates/contests/ContestSingle/_components/ContestDetailMap";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }: any) {
  if (!params?.slug) {
    return {
      title: "Contests",
      description: "Description",
    };
  }
  const data = await fetchAemContent(
    AEM_LAYOUT_PATH.CONTEST_DETAIL + params.slug + ".model.json"
  );

  return {
    title: data?.brandSlug ?? "Contests",
    description: data?.description ?? "Description",
    alternates: {
      canonical: `${webBaseUrl}/contests/${params.slug}`,
    },
  };
}

const ContestSinglePage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const slug = (await params)?.slug;
  const BreadcrumbList: any = [
    { text: "Home", href: "/" },
    { text: "Contests", href: "/contests" },
    { text: "Lunar New Year Contest" },
  ];
  const data = await fetchAemContent(
    AEM_LAYOUT_PATH.CONTEST_DETAIL + slug + ".model.json"
  );
  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  if (!data) {
    redirect("/not-found");
  }

  return (
    <Box as="div" className="contest-detail mx-auto max-w-[1920px]">
      <SiteContainer>
        <Box as="div" className="siteBreadcrumb">
          <AEMBreadcrumb breadcrumb={BreadcrumbList} data={data} />
        </Box>
      </SiteContainer>
      <PageContainer
        componentMap={ContestsDetailMap}
        props={Items}
        layout={ItemsOrder}
      />
    </Box>
  );
};

export default ContestSinglePage;
