import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();

export function recipeDeatailGuide(guidanceData: GuidanceContent): any[] {
    const recipeDetailGuideData = guidanceData?.recipeDetailGuide || [];
    const isActive = recipeDetailGuideData?.[0]?.isActive || true;
    const steps = recipeDetailGuideData?.[0]?.steps || [];

return[
  {
    tour: "recipeDetailTour",
    isActive: isActive,
    steps: [
      {
        icon: "",
        title: "",
        content: steps?.[0]?.content || "Add this ingredient to your shopping list.",
        selector: "#add_to_shopping_list",
        side: deviceType === "mobile" ? "top-left" : "top-right",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content:
          steps?.[1]?.content || "Save your favorite recipes for easy access by adding them to My Recipe Lists.",
        selector: "#create_new_recipeList",
        side: "top-right",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content: steps?.[2]?.content || "Print or share your favorite recipes to stay organized.",
        selector: "#print_recipeList_mobile",
        side: deviceType === "mobile" ? "top-left" : "top-left",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content: steps?.[2]?.content || "Print or share your favorite recipes to stay organized.",
        selector: "#print_recipeList_desktop",
        side: "top-left",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
    ],
  },
];
}
