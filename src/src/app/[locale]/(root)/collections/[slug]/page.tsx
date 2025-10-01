"use server";
import CollectionDetail from "@/components/Collection/CollectionDetail";
import { DestructureAEMLayout, parseHtml } from "@/helpers/ServerFuncytions";
import { fetchAemContent } from "@/services/aem";
import {
  AEM_DATA_PATH,
  AEM_LAYOUT_PATH,
  WEB_META_TITLE,
  webBaseUrl,
} from "@/utils/constant";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collectionData = await fetchAemContent(AEM_DATA_PATH.COLLECTION);

  const collection = collectionData?.data?.collectionsModelList?.items.find(
    (item: any) => item.canonicalUrl.includes(slug)
  );
  return {
    title: collection?.title + " | " + WEB_META_TITLE,
    description: collection?.description?.html
      ? parseHtml(collection?.description?.html)
      : "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/collections/${slug}`,
    },
  };
}

const recipes = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params)?.slug;
  const CollectionData = await fetchAemContent(AEM_DATA_PATH.COLLECTION);
  const LayoutData = await fetchAemContent(
    AEM_LAYOUT_PATH.RECIPE_COLLECTION_DETAIL
  );
  const { Items } = DestructureAEMLayout(LayoutData);
  return (
    <CollectionDetail
      searchQuery={slug}
      collectionData={CollectionData?.data?.collectionsModelList?.items}
      layoutData={Items?.columncontrol}
      breadcrumbData={LayoutData}
    />
  );
};

export default recipes;
