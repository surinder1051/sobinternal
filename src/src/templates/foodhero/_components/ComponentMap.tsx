import { ComponentType } from "react";
import dynamic from "next/dynamic";

const PromotionMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./Banner"), {
    ssr: true,
  }),
  columncontrol: dynamic(() => import("./MoreSaving"), {
    ssr: true,
  }),
  foodheroapp: dynamic(() => import("./DownloadApp"), { ssr: true }),
  iconcards: dynamic(() => import("./HowItsWork"), { ssr: true }),
};

export default PromotionMap;
