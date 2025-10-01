import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();

export function offersGuide(guidanceData: GuidanceContent): any[] {
  const offersGuideData = guidanceData?.offersGuide || [];
  const isActive = offersGuideData?.[0]?.isActive || true;
  const steps = offersGuideData?.[0]?.steps;

  return [
    {
      tour: "offersTour",
      isActive : isActive,
      steps: [
        {
          icon: "",
          title:  "",
          content: steps?.[0]?.content || "Explore all the great digital Scene+ offers loaded to your  Scene+ card. Shop in store to redeem.",
          selector: "#explore_offers-0",
          side: deviceType === "mobile" ? "top-left" : "top-left",
          showControls: true,
          showSkip: true,
          pointerPadding: 3,
          pointerRadius: 10,
        },
        {
          icon: "",
          title: "",
          content: steps?.[1]?.content || "Discover more offers available in store!",
          selector: "#explore_offers-2",
          side: deviceType === "mobile" ? "top-right" : "top-left",
          showControls: true,
          showSkip: true,
          pointerPadding: 3,
          pointerRadius: 10,
        },
      ],
    },
  ];
}