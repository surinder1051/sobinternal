import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import Brand from "./brand";
import { RefineContextProvider } from "@/templates/provider/RefineContext";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

type Props = {
  params: Promise<{ brand: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const slugToTitle = (slug: string): string =>
    decodeURIComponent(slug)
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

  const title = slugToTitle(brand);

  return {
    title: `${title} Products | ${process.env.NEXT_PUBLIC_WEB_META_TITLE}`,
    description: `${title} Products available at ${process.env.NEXT_PUBLIC_WEB_META_TITLE}`,
    alternates: {
        canonical: `${webBaseUrl}/products/brand/${title}`,
    },
  };
}

const BrandPage = async () => {
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_LISTING);

  return (
    <RefineContextProvider>
      <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
        <Brand disclaimerData={disclaimerData} />
      </AlgoliaSearchProvider>
    </RefineContextProvider>
  );
};

export default BrandPage;
