import { startOfISOWeek, getISOWeek } from "date-fns";
import { getDeviceType } from "@/helpers/storeLocatorHelper";
import { Tour } from "nextstepjs";
import { GuidanceContent } from "@/utils/types/aem";
const deviceType = getDeviceType();
const getFormattedDate = () => {
  const firstDayOfWeek = startOfISOWeek(new Date());
  const dateNumber = firstDayOfWeek.getDate(); // e.g. 18
  const weekNumber = getISOWeek(new Date()); // e.g. 34
  return `${dateNumber}-${weekNumber}`; //e.g. 18-34
};

export function mealPlanGuide(guidanceData: GuidanceContent): any[] {
    const mealPlanGuideData = guidanceData?.mealPlanGuide || [];
    const isActive = mealPlanGuideData?.[0]?.isActive || true;
    const steps = mealPlanGuideData?.[0]?.steps || [];

return[
  {
    tour: "mealPlanTour",
    isActive: isActive,
    steps: [
      {
        icon: "",
        title: "",
        content:  steps?.[0]?.content || "Click here to schedule a meal for the day.",
        selector: `#Add_meal_plan_button_1-${getFormattedDate()}`,
        side:
          deviceType === "mobile" || deviceType === "tablet"
            ? "top-right"
            : "top",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content: steps?.[1]?.content || "Want a copy? Click here to print your meal plan.",
        selector: "#print_meal_plan",
        side: deviceType === "tablet" ? "top-right" : "top-left",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content: steps?.[2]?.content || "Want to share? Copy your meal plan.",
        selector: "#send_meal_plan_on_email",
        side: deviceType === "tablet" ? "top-right" : "top-left",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
      {
        icon: "",
        title: "",
        content:
         steps?.[3]?.content || "Lastly, turn your meal plan into a shopping list for easy in-store shopping.",
        selector: "#add_meal_to_shopingList",
        side: deviceType === "tablet" ? "top-right" : "top",
        showControls: true,
        showSkip: true,
        pointerPadding: 5,
        pointerRadius: 10,
      },
    ],
  },
];
}
