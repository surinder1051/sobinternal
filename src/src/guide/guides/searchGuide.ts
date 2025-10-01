import { Tour } from "nextstepjs";
import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();

export function searchGuide(guidanceData: GuidanceContent): any[] {
    const searchGuideData = guidanceData?.searchGuide || [];
    const isActive = searchGuideData?.[0]?.isActive || true;
    const steps = searchGuideData?.[0]?.steps || [];
    
return [
  {
    tour: "searchTour",
    isActive:isActive,
    steps: [
      {
        icon: "",
        title: "",
        content: steps?.[0]?.content || "Switch between tabs to quickly find what you're looking for.",
        selector: "#Search_products",
        side: deviceType === "mobile" ? "top" : "bottom",
        showControls: true,
        showSkip: true,
        pointerPadding: 2,
        pointerRadius: 10,
      },
    ],
  },
];
}

export default searchGuide;
