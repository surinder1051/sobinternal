import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import Category from "../category";
import SubCategory from "./subcategory";
import { RefineContextProvider } from "@/templates/provider/RefineContext";
import type { Metadata } from "next";
import { SlugType } from "@/utils/types/product";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { decodeCategoryFromURL } from "@/helpers/productsFilterHelper";
type Props = {
  params: Promise<{ subcategory: string, category: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subcategory, category } = await params;
  const slugToTitle = (slugObj: SlugType) =>
    decodeURIComponent(slugObj.slug)
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
      
      const decodedSubcategory = decodeURIComponent(subcategory);
      const encodedSubcategory = decodedSubcategory.replace(/ /g, '%20'); 
      const subcategoryTitle = slugToTitle({ slug: subcategory });
      const initialCategory = decodeURIComponent(category);
      const initialSubCategory = decodeCategoryFromURL(subcategory as string);


  return {
    title: `Discover ${initialSubCategory} & More | ${process.env.NEXT_PUBLIC_WEB_META_TITLE}`,
    description: `Discover ${initialSubCategory} at ${process.env.NEXT_PUBLIC_WEB_META_TITLE} Explore high-quality products curated for your everyday needs—fresh, reliable, and always ready to shop.`,
    alternates: {
        canonical: `${webBaseUrl}/products/category/${initialCategory}/${encodedSubcategory}`,
    },
  };
}

const SubCategoryPage = async () => {
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_LISTING);

  return (
    <RefineContextProvider>
      <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
        <SubCategory disclaimerData={disclaimerData} />
      </AlgoliaSearchProvider>
    </RefineContextProvider>
  );
};

export default SubCategoryPage;
