"use server";
import NotFound from "@/app/not-found";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { SiteContainer } from "@/components/Container";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { fetchAemContent } from "@/services/aem";
import RecipeListing from "@/templates/recipe-collections/RecipeListing";
import { AEM_DATA_PATH, AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.RECIPE_COLLECTION);
  return {
    title: data?.brandSlug ?? "Accessibility",
    description: data?.description ?? "descriptoin",
    alternates: {
        canonical: `${webBaseUrl}/collections`,
    },
  };
}
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Collection", href: null },
];

const recipes = async () => {
  const CollectionData = await fetchAemContent(AEM_DATA_PATH.COLLECTION);
  const LayoutData = await fetchAemContent(AEM_LAYOUT_PATH.RECIPE_COLLECTION);
  if (CollectionData?.data?.collectionsModelList?.items?.length === 0) {
    return <NotFound />;
  }
  const { Items } = DestructureAEMLayout(LayoutData);
  return (
    <>
      <SiteContainer>
        <AEMBreadcrumb breadcrumb={breadcrumb} data={LayoutData} />
      </SiteContainer>
      <RecipeListing
        searchQuery=""
        collectionData={CollectionData?.data?.collectionsModelList?.items}
        layoutData={Items}
      />
    </>
  );
};

export default recipes;
