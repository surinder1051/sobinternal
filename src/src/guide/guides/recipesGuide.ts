import { GuidanceContent } from "@/utils/types/aem";
import { Tour } from "nextstepjs";
export function getDeviceSpecificSide() {
  if (typeof window === "undefined") return "top";

  const width = window.innerWidth;
  const userAgent = navigator.userAgent.toLowerCase();
  const isIPhone = /iphone/.test(userAgent);
  const isAndroid = /android/.test(userAgent);
  // Range-based logic
  if (isIPhone) {
    if (width <= 360) return "top-right"; // iPhone SE, older small phones
    if (width <= 400) return "top-right"; // iPhone 12, Mini, etc.
    if (width <= 450) return "top-right"; // iPhone 14, Pro Max, etc.
  } else if (isAndroid) {
    if (width <= 360) return "top-right"; // Small Android phones
    if (width <= 415) return "top-right"; // Pixel 6/7/8
    if (width <= 430) return "top-right"; // Mid Android devices
  }
  // Fallback
  return "top-right";
}
const specificSide = getDeviceSpecificSide();

export function recipesGuide(guidanceData: GuidanceContent): any[] {
    const recipesGuideData = guidanceData?.recipesGuide || [];
    const isActive = recipesGuideData?.[0]?.isActive || true;
    const steps = recipesGuideData?.[0]?.steps || [];

return[
  {
    tour: "recipesTour",
    isActive: isActive,
    steps: [
      {
        icon: "",
        title: "",
        content:
          steps?.[0]?.content || "Want to save this meal for later? Click the calendar icon to add it to your Meal Planner.",
        selector: "#recipe_favorite_0",
        side: specificSide,
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content:
         steps?.[1]?.content ||  "Save your favorite recipes for easy access by adding them to My Recipe Lists.",
        selector: "#recipe_favorite_Icon_0",
        side: specificSide,
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
    ],
  },
];
}
