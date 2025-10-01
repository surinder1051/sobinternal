import ImageWrapper from "@/components/ImageWrapper";
import { Box, Card, CardHeader, Checkbox, Text } from "@dxp-feed/ui";
import React from "react";
import { RecipeImage } from "@/utils/constant";
import { useAppDispatch, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { mealPlanPageData } from "@/utils/aemDefaultData";
import { mapToMealCategories } from "../commonFunctions/mealPlanUtils";
import { setSelectedMealPlansAction } from "@/utils/redux/mealPlan/mealPlanSlice";
import Link from "@/components/Link";

interface MealPlanRecipeCardProps {
  item: any;
  activeId: any;
  dragOverlay?:any;
}

const MealPlanRecipeCard: React.FC<MealPlanRecipeCardProps> = ({
  item,
  activeId,
  dragOverlay,
}) => {
  const dispatch = useAppDispatch();
  const selectedMealPlans: any = useAppSelector(
    (state) => state.MealPlan.selectedMealPlans
  );
  const { aemMealPlanData: aemMealPlanData } = useAppSelector(
    (state) => state.AemModalSlice
  );

  const rawMealCategories: any =
    aemMealPlanData?.mealCategories ??
    mealPlanPageData[0]?.mealCategories ??
    [];
  const mealCategories = mapToMealCategories(rawMealCategories);

  const { title, featuredImage, meal_type_id, id } = item || {};

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item?.id });

  /**
   * Handles the selection and deselection of a recipe using a checkbox.
   * - If checked, adds the recipe to the selected meal plans if it doesn't already exist.
   * - If unchecked, removes the recipe from the selected meal plans.
   */
  const handleCheckboxChange = (recipe_data: any, e: any) => {
    const isChecked = e.target.checked;
    if (isChecked) {
      dispatch(setSelectedMealPlansAction(recipe_data));
    } else {
      dispatch(setSelectedMealPlansAction(recipe_data));
    }
  };

  if (!item) return null;

  const mealType = mealCategories?.find(
    (category) => category?.id === meal_type_id
  );

  const itemStyle: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: dragOverlay ? "grabbing" : "grab",
  };
  const filterAttributes = (attributes: any) => {
    const { role, 'aria-disabled': ariaDisabled, 'aria-roledescription': ariaRoleDescription, ...rest } = attributes;
    return rest;
  };

  return (
    <div // Wrapping in a div that accepts the ref
      style={itemStyle}
      ref={setNodeRef}
      {...filterAttributes(attributes)} // filtered attributes
      {...listeners}
      key={item?.id}
    >
      <Card className="flex shadow-none items-center overflow-visible">
        <Box
          as="div"
          className="relative flex w-full rounded-[12px] bg-white shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden"
        >
          <Box
            as="div"
            className="relative bg-grey300 min-h-[72px] overflow-hidden pl-[80px] 3xs:pl-[100px] xs:pl-[59px] md:pl-[156px] 2lg:pl-[35px] xl:pl-[50px] 2xl:pl-[59px]"
          >
            
            
            {/* Dynamic Image */}
            {featuredImage && (
              <ImageWrapper
                src={`${RecipeImage + featuredImage || featuredImage}`}
                alt={
                  title
                    ? `${title} ${
                        aemMealPlanData?.deliciousRecipeAltText ??
                        mealPlanPageData[0]?.deliciousRecipeAltText
                      }`
                    : (aemMealPlanData?.recipeFromOurCollectionAltText ??
                      mealPlanPageData[0]?.recipeFromOurCollectionAltText)
                }
                fill
                className="absolute top-0 left-0 object-cover"
              />
            )}
          </Box>

          <CardHeader className="border-none w-full p-2">
            <Box className="relative flex flex-col gap-1">
              <Box className="flex justify-between items-center gap-[4px]">
                <Box as="div"
                    className="flex items-center space-x-2 bg-grey300 text-brandBlack !rounded-[4px] px-[6px] py-[3px] text-[10px] 2lg:text-[9px] 3xl:text-[10px]"
                >
                  {mealType?.name || "N/A"}
                </Box>
                <label htmlFor={`checkbox-${item.id}`} className="flex items-center gap-2">
                <Text as="span" className="sr-only">{`Select ${title || 'recipe'}`}</Text>
                <Checkbox
                  type="checkbox"
                  id={`checkbox-${item.id}`}
                  checked={selectedMealPlans?.some(
                    (recipe: any) => recipe?.id === item?.id
                  )}
                  onClick={(e) => e.stopPropagation()} // Prevent drag
                  onPointerDown={(e) => e.stopPropagation()} // Key fix
                  onChange={(e) => handleCheckboxChange(item, e)}
                />
                </label>
              </Box>
              <Text as="h4" className="text-[12px] line-clamp-2">
                <Link
                target="_blank"
                href={`/recipes/${item?.pageSlug}`} // adapt based on your routing
                onClick={(e) => e.stopPropagation()} // this stops drag from hijacking the click
                onPointerDown={(e) => e.stopPropagation()} // prevents drag start on press
                className="hover:underline"
              >
                {title || "No Title"}
              </Link>
              </Text>
            </Box>
          </CardHeader>
        </Box>
      </Card>
   </div>
  );
};

export default MealPlanRecipeCard;
