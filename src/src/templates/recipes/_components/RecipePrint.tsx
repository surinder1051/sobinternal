import React, { forwardRef } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { Row } from "@dxp-feed/ui/Row";
import { Text } from "@dxp-feed/ui/Text";
import { Container } from "@dxp-feed/ui/Container";
import { Separator } from "@dxp-feed/ui/Separator";
import { Ingredient } from "@/utils/types/recipes";
import ImageWrapper from "@/components/ImageWrapper";
import { useAppSelector, useMemo } from "@/utils/hooks/reactUseCustomHooks";
import {
  capitalizeWords,
  minToHourConverter,
} from "@/helpers/useCommonFunctions";
import { formatQuantityValue } from "../common/commonRecipeFunctions";
import { mealPlanPopupData } from "@/utils/aemDefaultData";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const RecipePrint = forwardRef<
  HTMLDivElement,
  { data: any; aemData: any; ingredientSelected: string }
>(({ data, aemData, ingredientSelected }, ref) => {
  const { aemMealPlanPopupData: aemMealPlanPopupData } = useAppSelector(
    (state) => state.AemModalSlice
  );

  const ingredients = data?.ingredients ?? [];
  const steps = data?.steps ?? [];

  const [servingLabel, servingValue] = useMemo(() => {
    const trimmedServing = data?.servings?.trim();
    if (trimmedServing?.includes(":")) {
      return trimmedServing?.split(":");
    }
    const parts = trimmedServing?.split(" ");
    if (parts?.length > 1) {
      const isNumeric = !isNaN(Number(parts[0]));
      if (isNumeric) {
        return [aemData?.serving, data?.servings];
      }
      return [parts.shift(), parts.join(" ")];
    }
    return [aemData?.serving, data?.servings];
  }, [aemData?.serving, data?.servings]);

  return (
    <Container
      className="print-recipe max-w-[1424px] px-3  mx-auto pt-6 xl:px-10 5xl:px-3 print-recipe-detail"
      ref={ref}
    >
      <Row className="max-w-xl">
        <Columns className="col-12">
          <ImageWrapper
            src={
              aemMealPlanPopupData?.logoBlack?._publishUrl ??
              mealPlanPopupData[0]?.logoBlack
            }
            width={120}
            height={40}
            alt="Sobeys Black Logo"
            className="my-5"
            priority
          />
          <Box as="div">
            <Text
              as="h2"
              className="font-sans title-2 text-[24px] text-zinc-950 my-5"
            >
              {data?.title}
            </Text>
          </Box>
          <Box as="div">
            <Box as="div" className="flex gap-6 pt-[6px]">
              {data?.cooking?.totalTime ? (
                <Box
                  as="div"
                  className="py-3 px-4 border border-slate-600 rounded-[12px] flex flex-col gap-1 justify-center items-center min-w-[106px] max-w-[115px]"
                >
                  <Box
                    as="div"
                    className="flex flex-col justify-center items-center"
                  >
                    <Text as="p" className="text-[14px]  text-zinc-950">
                      {aemData?.["totalTime"] ?? "Total Time"}
                    </Text>
                    <Text
                      as="span"
                      className="text-[14px] font-semibold text-zinc-950 text-center"
                    >
                      {minToHourConverter(data?.cooking?.totalTime)}
                    </Text>
                  </Box>
                </Box>
              ) : null}
              {data?.servings.trim() ? (
                <Box
                  as="div"
                  className="py-3 px-4 border border-slate-600 rounded-[12px] flex flex-col gap-1 justify-center items-center min-w-[106px] max-w-[115px]"
                >
                  <Box
                    as="div"
                    className="flex flex-col justify-center items-center"
                  >
                    <Text as="p" className="text-[14px]  text-zinc-950">
                      {servingLabel}
                    </Text>
                    <Text
                      as="span"
                      className="text-[14px] font-semibold text-zinc-950 text-center"
                    >
                      {servingValue}
                    </Text>
                  </Box>
                </Box>
              ) : null}
              {/* <Box
                  as="div"
                  className="py-3 px-4 border border-slate-600 rounded-[12px] flex flex-col gap-1 justify-center items-center min-w-[106px] max-w-[115px]"
                >
                  <Box
                    as="div"
                    className="flex flex-col justify-center items-center"
                  >
                    <Text as="p" className="text-[14px]  text-zinc-950">
                      Rating
                    </Text>
                    <Text
                      as="span"
                      className="text-[14px] font-semibold text-zinc-950 text-center"
                    >
                      {data?.rating ? data?.rating : 0}/{data?.ratingOutOf}
                    </Text>
                  </Box>
                </Box> */}
              {data?.cooking?.skillLevel ? (
                <Box
                  as="div"
                  className="py-3 px-4 border border-slate-600 rounded-[12px] flex flex-col gap-1 justify-center items-center min-w-[106px] max-w-[115px]"
                >
                  <Box
                    as="div"
                    className="flex flex-col justify-center items-center"
                  >
                    <Text as="p" className="text-[14px]  text-zinc-950">
                      {aemData?.["level"] ?? "Level"}
                    </Text>
                    <Text
                      as="span"
                      className="text-[14px] font-semibold text-zinc-950 text-center "
                    >
                      {data?.cooking?.skillLevel
                        ? capitalizeWords(data?.cooking?.skillLevel)
                        : "Easy"}
                    </Text>
                  </Box>
                </Box>
              ) : null}
            </Box>
          </Box>
          <Box as="div" className="mt-6">
            <Box as="div" className="rounded-[8px] overflow-hidden p-2">
              <Box as="div" className="flex justify-between my-5">
                <Text as="h2" className="title-secondary">
                  {aemData?.ingredients}
                </Text>
              </Box>
              <Box as="div" className="flex flex-col gap-6">
                <Box as="div" className="flex flex-col gap-[10px]">
                  <Text as="ul">
                    {ingredients.length > 0 &&
                      ingredients.map((item: Ingredient, index: number) => {
                        return (
                          <React.Fragment key={item?.ingredient + index}>
                            <Text
                              as="li"
                              className="flex justify-between gap-4 "
                            >
                              <Text as="p">
                                <Text as="span" className="font-semibold">
                                  {ingredientSelected === "metric"
                                    ? `${formatQuantityValue(item?.quantity?.metric as string)} ${item?.unit?.metric}`
                                    : `${formatQuantityValue(item?.quantity?.value as string)} ${item?.unit?.imperial}`}
                                </Text>{" "}
                                <Text as="span">
                                  {" "}
                                  {RenderHTML(item?.ingredient)}
                                </Text>
                              </Text>
                            </Text>
                            <Separator
                              orientation="horizontal"
                              className="my-[10px] !bg-transparent"
                            />
                          </React.Fragment>
                        );
                      })}
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>
        </Columns>
        <Box as="div">
          <Columns className="col-12">
            {/* <ImageWrapper src ="/logo/logo-black.svg" width={120} height={40} alt="logo" className="mx-5 my-5" priority/> */}
            <Box as="div" className="flex flex-col justify-between h-full ">
              <Box>
                <Box as="div" className="flex gap-2 ">
                  <Box as="div" className="flex flex-col gap-6">
                    <Text as="h3" className="title-secondary mx-5">
                      {aemData?.directions}
                    </Text>
                    <Text as="ol" className="flex flex-col gap-6">
                      {steps.length > 0 &&
                        steps.map((step: string, index: number) => (
                          <Text
                            as="li"
                            className="flex justify-between gap-6"
                            key={`step-${step}` + index}
                          >
                            <Text as="p" className="flex gap-[10px]">
                              <Text
                                as="span"
                                className="w-[30px] h-[30px] text-[16px] rounded-full flex items-center justify-center p-[15px]"
                              >
                                {index + 1}
                              </Text>
                              <Text> {RenderHTML(step)}</Text>
                            </Text>
                          </Text>
                        ))}
                    </Text>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Columns>
        </Box>
      </Row>
    </Container>
  );
});

export default RecipePrint;
