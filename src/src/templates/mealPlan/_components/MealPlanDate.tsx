import { formatUTCDate } from "@/helpers/useCommonFunctions";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { Box, Text } from "@dxp-feed/ui";
import React from "react";
import { getShortDay, getShortMonthDate } from "../common";

interface MealPlanDateProps {
  isActive: boolean;
  day: string;
  date: number;
  schedule_date: any;
}

const MealPlanDate: React.FC<MealPlanDateProps> = ({
  isActive,
  day,
  date,
  schedule_date,
}) => {
  const windowWidth = useMediaQuery();
  const mediaScreenForDay = (windowWidth ?? 0) <= 1199;
  const mediaScreenForMonth = (windowWidth ?? 0) <= 479;
  return (
    <Box className="flex flex-row 2lg:flex-col gap-0 2lg:gap-[10px] items-center justify-start 2lg:justify-center text-center py-2 2lg:py-0">
      <Text
        as="p"
        className="text-[16px] 2lg:text-[12px] font-bold 2lg:font-normal leading-[1.8]"
      >
        {mediaScreenForDay ? getShortDay(day) : day}
        {" "} </Text>
      <Box
        data-testid="date-circle"
        className={`2lg:w-12 2lg:h-12 flex items-center justify-center rounded-[200px] 2lg:mx-auto ${isActive ? "2lg:bg-brandSecondary" : "bg-transparent 2lg:bg-grey350"}`}
      >
        <Text
          as="h3"
          className={`text-[16px] 2lg:text-[20px] 2lg:font-bold ${isActive ? "2lg:text-white" : "text-black"}`}
        >
          <span className="hidden 2lg:flex">{date}</span>
          <span className="flex 2lg:hidden">
            {mediaScreenForMonth
              ? getShortMonthDate(schedule_date)
              : formatUTCDate(schedule_date, false)}
          </span>
        </Text>
      </Box>
    </Box>
  );
};

export default MealPlanDate;
