import React from "react";
import { Box } from "@dxp-feed/ui";

export default function MealPlanCardSkeleton() {
  return (
    <Box
      data-testid="skeleton-container"
      className="bg-white rounded-xl border border-grey350 shadow p-4 animate-pulse h-[170px] lg:h-[285px] w-full "
    >
      <Box className="h-4 w-1/3 bg-grey300 rounded mb-4"></Box>
      <Box className="h-6 w-2/3 bg-grey250 rounded mb-2"></Box>
      <Box className="h-6 w-full bg-grey200 rounded"></Box>
    </Box>
  );
}
