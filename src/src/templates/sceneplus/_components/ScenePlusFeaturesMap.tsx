
import dynamic from "next/dynamic";

const ScenePlusFeaturesMap: any = {
  "column-1": dynamic(() => import("./OfferCard"), {
    ssr: true,
  }),
  "column-2": dynamic(() => import("./OfferCard"), {
    ssr: true,
  }),
};

export default ScenePlusFeaturesMap;
