import dynamic from "next/dynamic";

const ScenePlusMap: any = {
  image: dynamic(
    () => import("../../../components/ContentPage/FullBannerImage"),
    {
      ssr: true,
    }
  ),
  columncontrol: dynamic(() => import("./ScenePlusFeatures"), {
    ssr: true,
  }),
  columncontrol_copy: dynamic(() => import("./ScenePlusFeatures"), {
    ssr: true,
  }),
  offercards: dynamic(() => import("./ScenePlusCTA"), { ssr: true }),
  scenereward: dynamic(() => import("./ScenePlusReward"), { ssr: true }),
};

export default ScenePlusMap;
