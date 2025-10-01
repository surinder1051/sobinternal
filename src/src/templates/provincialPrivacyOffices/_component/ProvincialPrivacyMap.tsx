import { ComponentType } from "react";
import dynamic from "next/dynamic";

const ProvincialPrivacyMap: Record<string, ComponentType<any>> = {
  text: dynamic(() => import("./RichText"), {
    ssr: true,
  }),
  separator: dynamic(() => import("./Separator"), {
    ssr: true,
  }),
  text_180628180: dynamic(() => import("./RichText"), {
    ssr: true,
  }),
  columncontrol_copy: dynamic(() => import("./InfoSection"), { ssr: true }),
  text_662319498: dynamic(() => import("./MidSection"), {
    ssr: true,
  }),
  columncontrol_copy_1219351095: dynamic(() => import("./InfoSection"), {
    ssr: true,
  }),
  columncontrol_copy_892992893: dynamic(() => import("./InfoSection"), {
    ssr: true,
  }),
  columncontrol: dynamic(() => import("./BelowSection"), { ssr: true }),
};
export default ProvincialPrivacyMap;
