import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import Category from "./category";
import type { Metadata } from "next";
import { RefineContextProvider } from "@/templates/provider/RefineContext";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { decodeCategoryFromURL } from "@/helpers/productsFilterHelper";

type Props = {
  params: Promise<{ category: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const slugToTitle = (slug: string): string =>
    decodeURIComponent(slug)
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());


      const decodedCategory = decodeURIComponent(category);
      const encodedCategory = decodedCategory.replace(/ /g, '%20'); 
      const categoryTitle = slugToTitle(category);
      const initialCategory = decodeCategoryFromURL(category as string);
      

      console.log(initialCategory , "categoryTitle")
  return {
    title: `Shop ${initialCategory} & More | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Canada`,
    description: `Discover ${initialCategory} at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}. Explore high-quality products curated for your everyday needs-fresh, reliable, and always ready to shop.`,
    alternates: {
      canonical: `${webBaseUrl}/products/category/${encodedCategory}`,
    },
  };
}

const CategoryPage = async () => {
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_LISTING);

  return (
    <RefineContextProvider>
      <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
        <Category disclaimerData={disclaimerData} />
      </AlgoliaSearchProvider>
    </RefineContextProvider>
  );
};

export default CategoryPage;
