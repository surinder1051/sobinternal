import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();

export function flyerGuide(guidanceData: GuidanceContent): any[] {
  const flyerGuideData = guidanceData?.flyerGuide || [];
  const isActive = flyerGuideData?.[0]?.isActive || true;
  const steps = flyerGuideData?.[0]?.steps || [];
  return [
    {
      tour: "flyerTour",
      isActive :isActive,
      steps: [
        {
          icon:  "",
          title: "",
          content:
           steps?.[0]?.content || "Easily toggle between the PDF view and grid view to customize your shopping experience.",
          selector: "#flyer_list_view",
          side: deviceType === "mobile" ? "top-left" : "bottom-left",
          showControls: true,
          showSkip: true,
          pointerPadding: 5,
          pointerRadius: 10,
        },
      ],
    },
  ];
}