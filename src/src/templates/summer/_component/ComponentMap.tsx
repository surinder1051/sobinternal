// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";

const SummerMap: Record<string, ComponentType<any>> = {
  bannercarousel: dynamic(() => import("./Banner"), {
    ssr: true,
  }),
  sectionheadinglink: dynamic(() => import("./FeaturesProductHeading"), {
    ssr: true,
  }),
  sectionheadinglink_2125622824: dynamic(() => import("./ProductsHeading"), {
    ssr: true,
  }),
  sectionheadinglink_1705191546: dynamic(() => import("./ProductsHeading"), {
    ssr: true,
  }),
  sectionheadinglink_1242251101: dynamic(() => import("./ProductsHeading"), {
    ssr: true,
  }),
  sectionheadinglink_891461027: dynamic(() => import("./ProductsHeading"), {
    ssr: true,
  }),
  sectionheadinglink_14577033: dynamic(
    () => import("./FeaturesProductHeading"),
    {
      ssr: true,
    }
  ),
  featuredproducts: dynamic(() => import("./FeaturedIdeas"), {
    ssr: true,
  }),
  recipesforyou: dynamic(() => import("./ArticlesList"), {
    ssr: true,
  }),
  recipesforyou_2117665666: dynamic(() => import("./ArticlesList"), {
    ssr: true,
  }),
  recipesforyou_copy: dynamic(() => import("./ArticlesList"), {
    ssr: true,
  }),
  columncontrol: dynamic(() => import("../../common/ProductListing"), {
    ssr: true,
  }),
  recipesforyou_123978173: dynamic(
    () => import("../../common/ReceipeInspiration"),
    {
      ssr: true,
    }
  ),
};

export default SummerMap;
