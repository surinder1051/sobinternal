import { ComponentType } from "react";
import dynamic from "next/dynamic";

const ContestsMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("../../../components/ContentPage/BrandBanner"), {
    ssr: true,
  }),
  contest: dynamic(() => import("./ContestsGrid"), {
    ssr: true,
  }),
};

export default ContestsMap;
