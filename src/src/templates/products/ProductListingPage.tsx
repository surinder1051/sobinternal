"use server";

import { fetchAemContent } from "@/services/aem";
import ProductListingMain from "./ProductsListingMain";
import { AEM_LAYOUT_PATH } from "@/utils/constant";

const ProductsList = async () => {
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_LISTING);
  return <ProductListingMain disclaimerData={disclaimerData} />;
};

export default ProductsList;
