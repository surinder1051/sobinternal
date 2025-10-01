import { Tour } from "nextstepjs";
import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();

export function manageListGuide(guidanceData: GuidanceContent): any[] {
    const manageListGuideData = guidanceData?.manageListGuide || [];
    const isActive = manageListGuideData?.[0]?.isActive || true;
    const steps = manageListGuideData?.[0]?.steps || [];
return[
  {
    tour: "manageList",
    isActive: isActive,
    steps: [
      {
        icon: "",
        title: "",
        content:
          steps?.[0]?.content || "Create and save your shopping lists here for easy access later.",
        selector: "#add_new_list",
        side: deviceType === "mobile" ? "top-right" : "top",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
    ],
  },
];
}
