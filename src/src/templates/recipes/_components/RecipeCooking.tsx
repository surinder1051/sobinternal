import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { capitalizeWords } from "@/helpers/useCommonFunctions";
import { useMemo } from "@/utils/hooks/reactUseCustomHooks";
import RecipeCookingCard from "../UI/Cards/RecipeCookingCard";

interface RecipeCookingProps {
  totalTime: number | string;
  skillLevel: string;
  serving: string;
  // ratingOutOf?: number;
  // rating?: number;
  aemData?: any;
}
type CookingDetail = {
  label: string;
  value: string | number;
  imgLabel: string;
};

const RecipeCooking = ({
  totalTime = "",
  skillLevel = "",
  serving = "",
  aemData,
}: RecipeCookingProps) => {
  const [servingLabel, servingValue] = useMemo(() => {
    const trimmedServing = serving?.trim();
    if (trimmedServing?.includes(":")) {
      return trimmedServing?.split(":");
    }
    const parts = trimmedServing?.split(" ");
    if (parts?.length > 1) {
      const isNumeric = !isNaN(Number(parts[0]));
      if (isNumeric) {
        return [aemData?.serving, serving];
      }
      return [parts.shift(), parts.join(" ")];
    }
    return [aemData?.serving, serving];
  }, [aemData?.serving, serving]);

  const cookingDetails: CookingDetail[] = [
    parseInt((totalTime as string).split(" ")[0])
      ? {
          label: aemData?.totalTime ?? "",
          value: totalTime,
          imgLabel: "totalTime",
        }
      : null,
    serving.trim()
      ? { label: servingLabel, value: servingValue, imgLabel: "serving" }
      : null,
    skillLevel.trim()
      ? {
          label: aemData?.level ?? "",
          value: capitalizeWords(skillLevel || "Easy"),
          imgLabel: "level",
        }
      : null,
  ].filter((item): item is CookingDetail => item !== null);

  return (
    <Box
      as="div"
      className={`flex flex-col 3xs:flex-row 3xs:[&>div]:flex-1 rounded-[12px] h-full border border-[#ffffff70]
      px-2 gap-2 xs:gap-3
      ${
        cookingDetails.length === 1 ? "w-full 3xs:w-1/3" : "w-full"
      }`}
    >
      {cookingDetails.map((detail, index) => (
        <RecipeCookingCard
          key={index}
          label={detail.label}
          value={detail.value}
          imgLabel={detail.imgLabel}
        />
      ))}
    </Box>
  );
};

export default RecipeCooking;
