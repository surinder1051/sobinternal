import React from "react";
import type { Metadata } from "next";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import DealsMain from "@/templates/deals/DealsMain";


export const metadata: Metadata = {
  title: `Best Promotions and Deals | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Discover the latest ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} promotions, exclusive discounts, and weekly flyers. Shop smart and save more on groceries and essentials every time you visit.`,
  alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/promotions`,
    },
};
export default function Deals() {
  return (
    <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
      <DealsMain />
    </AlgoliaSearchProvider>
  );
}
