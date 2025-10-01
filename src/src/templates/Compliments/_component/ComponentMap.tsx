// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";

const ComplimentsMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("../../../components/ContentPage/BrandBanner"), {
    ssr: true,
  }),
  banner_1726058304: dynamic(() => import("./BannerTop"), {
    ssr: true,
  }),
  sectionheadinglink: dynamic(() => import("./SectionHeadingLink"), {
    ssr: true,
  }),
  sectionheadinglink_c_977251093: dynamic(
    () => import("./SectionHeadingLinkCoffee"),
    {
      ssr: true,
    }
  ),
  columncontrol: dynamic(() => import("../../common/ProductListing"), {
    ssr: true,
  }),
  sectionheadinglink_1824116533: dynamic(() => import("./TipsTricksHeading"), {
    ssr: true,
  }),
  spacebar: dynamic(
    () => import("../../panache/_component/SpaceBar"),
    {
      ssr: true,
    }
  ),
  spacebar_1927360092: dynamic(
    () => import("../../panache/_component/SpaceBar"),
    {
      ssr: true,
    }
  ),
  recipesforyou: dynamic(() => import("./ArticlesList"), {
    ssr: true,
  }),
  recipesforyou_copy: dynamic(() => import("./ArticlesListBottom"), {
    ssr: true,
  }),
  // banner_958819355: dynamic(() => import("./BelowBanner"), {
  //   ssr: true,
  // }),
  // banner_781419769: dynamic(() => import("./BelowBanner"), {
  //   ssr: true,
  // }),
  featuredproducts_cop: dynamic(
    () => import("../../common/FeaturedProductListing"),
    {
      ssr: true,
    }
  ),
  featuredproducts_cop_412302342: dynamic(
    () => import("./ProductListWithoutSlider"),
    {
      ssr: true,
    }
  ),
  sectionheadinglink_c: dynamic(() => import("./ProductiSectionHeading"), {
    ssr: true,
  }),
  sectionheadinglink_c_1991577178: dynamic(() => import("./BrewScenePoints"), {
    ssr: true,
  }),
  sectionheadinglink_c_300906850: dynamic(() => import("./MIniRules"), {
    ssr: true,
  }),
};

export default ComplimentsMap;
