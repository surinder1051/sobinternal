import React from "react";
import ProductListingMain from "@/templates/products/ProductsListingMain";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Browse All Products - Fresh & Quality Groceries | ${process.env.NEXT_PUBLIC_WEB_META_TITLE}`,
  description: `Explore a wide selection of quality groceries and products at ${process.env.NEXT_PUBLIC_WEB_META_TITLE} Fresh, affordable, and ready for you in-store. Find your favorites now!`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/products`,
  },
};

import { RefineContextProvider } from "@/templates/provider/RefineContext";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";

const Products = async () => {
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_LISTING);

  return (
    <RefineContextProvider>
      <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
        <ProductListingMain disclaimerData={disclaimerData} />
      </AlgoliaSearchProvider>
    </RefineContextProvider>
  );
};

export default Products;
