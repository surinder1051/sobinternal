import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();

export function recipeListGuide(guidanceData: GuidanceContent): any[] {
    const recipeListGuideData = guidanceData?.recipeListGuide || [];
    const isActive = recipeListGuideData?.[0]?.isActive || true;
    const steps = recipeListGuideData?.[0]?.steps || [];

return [
  {
    tour: "recipeListTour",
    isActive: isActive,
    steps: [
      {
        icon: "",
        title: "",
        content:
         steps?.[0]?.content || "Create and save your recipe lists to keep all your favorite recipes in one place.",
        selector: "#create_new_recipeList",
        side: deviceType === "mobile" ? "top-left" : "bottom-left",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content: steps?.[1]?.content || "Select recipe lists to delete, or merge them as needed.",
        selector: "#add_delete_merged_recipeList",
        side: deviceType === "mobile" ? "top-left" : "bottom",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
    ],
  },
];
}

