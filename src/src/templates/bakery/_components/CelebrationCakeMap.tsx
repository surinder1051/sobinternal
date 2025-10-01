import { ComponentType } from "react";
import dynamic from "next/dynamic";

const SpaceBar = dynamic(() => import("./SpaceBar"), {
  ssr: true,
});
const CelebrationCakeMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./Banner"), {
    ssr: true,
  }),
  banner_1661394074: dynamic(() => import("./CelebrationCard"), {
    ssr: true,
  }),
  spacebar: SpaceBar,
  spacebar_1224250790: SpaceBar,
  banner_1661394074_co: dynamic(() => import("./CelebrationCard"), {
    ssr: true,
  }),
  banner_1661394074_co_1799588579: dynamic(() => import("./CelebrationCard"), {
    ssr: true,
  }),
  banner_1162336406: dynamic(() => import("./CelebrationCard"), {
    ssr: true,
  }),
};

export default CelebrationCakeMap;
