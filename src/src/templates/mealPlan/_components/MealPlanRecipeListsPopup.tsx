"use client";
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";
import { Box } from "@dxp-feed/ui/Box";
import { Card, CardHeader, Checkbox } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { RECIPE_NOT_EXIST_DATA, RecipeImage } from "@/utils/constant";
import {
  formatMealPlanDate,
  minToHourConverter,
} from "@/helpers/useCommonFunctions";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { addMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import {
  fetchAndUpdateMealData,
  fetchDataFromAlgolia,
  getMealCategoryName,
} from "../commonFunctions/mealPlanUtils";
import { addRecipeToMealPlan } from "@/helpers/dataLayer";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import { mealPlanDefautMessage, mealPlanPageData, mealPlanPopupData } from "@/utils/aemDefaultData";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { MEALS_LIMIT } from "@/utils/constant";

const MealPlanRecipeListsPopup = ({
  closeListModal,
  isListModalOpen,
  mealTypeID,
  schedule_date,
  mealCategoryClose,
  goBack,
}: any) => {
  const gigyaToken = useGigyaAccountInfo();
  const isOnline = useNetwork();
  const listRecipes: any = useAppSelector(
    (state) => state.MealPlan.selectedListRecipes
  );
  const { mealplanRecipeList } = useAppSelector((state) => state.MealPlan);
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );

  const {
    aemMealPlanData: aemMealPlanData,
    aemMealPlanPopupData: aemMealPlanPopupData,
  } = useAppSelector((state) => state.AemModalSlice);

  const rawMealCategories: any =
    aemMealPlanData?.mealCategories ??
    mealPlanPageData[0]?.mealCategories ??
    [];

  const isDisabled = !listRecipes?.recipes || listRecipes.recipes.length === 0;

  const [checkedList, setCheckedList] = useState<Array<object>>([]);

  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();
  const { resetLoginParams } = useGigyaToken();

  const alreadyAddedObjectIDs: string[] = listRecipes?.recipes
    ?.filter((selected: any) => {
      return mealplanRecipeList?.some((mealPlanItem: any) => {
        return (
          mealPlanItem?.recipe_id === selected?.objectID &&
          mealPlanItem?.meal_type_id === mealTypeID &&
          formatMealPlanDate(mealPlanItem?.schedule_date) === schedule_date
        );
      });
    })
    .map((duplicate: any) => duplicate?.objectID);
  /**
   * Handles the checkbox selection and updates the checked list.
   * - If checked, adds the item to `checkedList`.
   * - If unchecked, removes the item from `checkedList`.
   */

  const handleCheckboxChange = async (
    item: any,
    e: React.ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    e.stopPropagation();
    const isChecked = e.target.checked;

    if (isChecked) {
      const scheduledCount = (mealplanRecipeList ?? []).filter(
        (recipe: any) =>
          formatMealPlanDate(recipe?.schedule_date) === schedule_date
      ).length;

      const alreadyChecked = checkedList?.some(
        (selectedItem: any) => selectedItem?.objectID === item?.objectID
      );

      const totalCount =
        scheduledCount +
        (alreadyChecked ? checkedList.length : checkedList.length + 1);

      if (totalCount > MEALS_LIMIT) {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_LIMIT_EXCEED ?? mealPlanDefautMessage[0]?.limitExceededTitle}`,
            status: "error",
            color: "error",
          })
        );
        return;
      }

      setCheckedList((prevCheckedList) => [...prevCheckedList, item]);
    } else {
      setCheckedList((prevCheckedList) =>
        prevCheckedList.filter(
          (selectedItem: any) => selectedItem?.objectID !== item?.objectID
        )
      );
    }
  };

  /**
   *Saves selected recipes to a meal plan for the specified meal type and schedule date.
   */
  const saveMealPlan = async () => {
    if (!isOnline) {
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      return;
    }
    setLoading(true);
    try {
      const { idToken: token } = await gigyaToken();
      if (!token) {
        resetLoginParams();
        console.log("No Gigya token available.");
        return;
      }
      const mealPlanObject: any = {};
      const recipe_ids = checkedList?.map((item: any) => item?.objectID);
      mealPlanObject.type = "Add";
      mealPlanObject.meal_type_id = mealTypeID;
      mealPlanObject.recipe_ids = recipe_ids;
      mealPlanObject.schedule_date = schedule_date;
      mealPlanObject.token = token;

      const recipes = recipe_ids?.map((item: any) => ({ recipe_id: item }));

      const data: any = await fetchDataFromAlgolia(recipes);
      const mealTypeName = getMealCategoryName(
        Number(mealTypeID),
        rawMealCategories
      );

      data?.forEach((item: any) => {
        addRecipeToMealPlan({
          event: "add_recipe_to_meal_plan",
          recipe_name: item?.title,
          recipe_url:
            process.env.NEXT_PUBLIC_BASE_URL + "recipes/" + item?.pageSlug,
          recipe_meal_category: `${schedule_date} (${mealTypeName})`,
          page_title: document.title,
        });
      });

      const result: any = await dispatch(addMealPlanAction(mealPlanObject));
      if (result?.payload?.status == 401) {
        resetLoginParams();
        return;
      }
      if (result?.payload?.status == 200) {
        const data = result?.payload?.data?.MealPlan;
        await fetchAndUpdateMealData(data, dispatch, mealplanRecipeList);
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.MEAL_PLAN_ADDED}`,
            status: "success",
            messageOf: "meal",
          })
        );
      } else if (result?.payload?.status == 409) {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_ALREADY_EXIST ?? mealPlanDefautMessage[0]?.mealPlanAlreadyExists}`,
            status: "error",
            messageOf: "meal",
            color: "error",
          })
        );
      } else {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_NOT_ADDED ?? mealPlanDefautMessage[0]?.mealPlanNotAdded}`,
            status: "error",
            messageOf: "meal",
            color: "error",
          })
        );
      }
    } catch (error) {
      console.error("Error saving meal plan:", error);
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.SERVER_ERROR ?? mealPlanDefautMessage[0]?.serverError}`,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
    } finally {
      // Ensure the button is re-enabled and modal is closed regardless of success or failure
      setLoading(false);
      closeModels();
    }
  };

  /**
   * Closes the meal category modal.
   * - Closes the list selection modal.
   */
  const closeModels = () => {
    mealCategoryClose();
    closeListModal();
  };

  return (
    <>
      {/* Dialog (Modal) */}
      <Dialog
        isOpen={isListModalOpen}
        onClose={closeModels}
        positionClass="items-end md:items-center"
        className={`max-w-full md:max-w-[708px] rounded-none md:rounded-lg px-0 py-4 pb-0 flex flex-col ${isListModalOpen ? "open" : ""}`}
        closeOnOverlayClick={false}
      >
        <DialogHeader className="px-6 gap-4 pb-4">
          <Box className="flex flex-col gap-2">
            <Text as="p" className="font-bold ">
              {listRecipes?.list_name}
            </Text>
          </Box>
          <Button
            className="text-grey950 font-bold text-lg rounded-none"
            onClick={closeModels}
            aria-label={
              aemMealPlanPopupData?.closeModalAriaLabel ??
              mealPlanPopupData[0]?.closeModalAriaLabel
            }
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="demo-icon icon-close text-brandBlack text-[14px] w-6 h-6 flex items-center justify-center md:justify-end"
            ></Text>
          </Button>
        </DialogHeader>

        <DialogBody className="px-6 pl-2 md:pl-6 max-h-[330px] custom-scroll py-[1px] pb-4">
          <Box as="div" className="grid grid-cols-1 gap-2 w-[100%] ">
            {listRecipes?.recipes?.length > 0 ? (
              listRecipes.recipes.map((item: any, index: any) => {
                return (
                  <Card
                    key={"selected-recipe" + index}
                    className="flex shadow-none items-center overflow-visible "
                  >
                    <Text
                      as="span"
                      className="w-12 h-12 flex items-center justify-center"
                    >
                      <Checkbox
                        className={`leftTabCheckbox-${index}`}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          handleCheckboxChange(item, e)
                        }
                        checked={
                          alreadyAddedObjectIDs?.includes(item?.objectID) ||
                          !!(
                            checkedList?.length > 0 &&
                            checkedList?.find(
                              (list: any) => list?.objectID === item?.objectID
                            )
                          )
                        }
                        disabled={alreadyAddedObjectIDs?.includes(
                          item?.objectID
                        )}
                        aria-label="Accept terms and conditions"
                      />
                    </Text>
                    <Box
                      as="div"
                      className="relative flex gap-3 w-full rounded-[12px] bg-white shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden "
                    >
                      <Text
                        as="div"
                        className="relative bg-grey300 min-h-[72px] overflow-hidden  pl-[100px] xs:pl-[128px]"
                      >
                        {/* Dynamic Image */}
                        {/* {item?.featuredImage && (
                          <ImageWrapper
                            src={`${RecipeImage + item.featuredImage || item.featuredImage}`}
                            alt={
                              item?.title
                                ? `${item?.title} ${
                                    aemMealPlanPopupData?.deliciousRecipeAltText ??
                                    mealPlanPopupData[0]?.deliciousRecipeAltText
                                  }`
                                : (aemMealPlanPopupData?.recipeFromOurCollectionAltText ??
                                  mealPlanPopupData[0]
                                    ?.recipeFromOurCollectionAltText)
                            }
                            fill
                            className="absolute top-0 left-0 object-cover"
                          />
                        )} */}

                        {RECIPE_NOT_EXIST_DATA == item?.title ? (
                          <ImageWrapper
                            src={`${RecipeImage + item?.featuredImage || item?.featuredImage}`}
                            alt={
                              item?.title
                                ? `${item?.title} ${
                                    aemMealPlanPopupData?.deliciousRecipeAltText ??
                                    mealPlanPopupData[0]?.deliciousRecipeAltText
                                  }`
                                : (aemMealPlanPopupData?.recipeFromOurCollectionAltText ??
                                  mealPlanPopupData[0]
                                    ?.recipeFromOurCollectionAltText)
                            }
                            width={100}
                            height={100}
                            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover max-w-[70px] xs:max-w-[unset]`}
                          />
                        ) : (
                          <ImageWrapper
                            src={`${RecipeImage + item?.featuredImage || item?.featuredImage}`}
                            alt={
                              item?.title
                                ? `${item?.title} ${
                                    aemMealPlanPopupData?.deliciousRecipeAltText ??
                                    mealPlanPopupData[0]?.deliciousRecipeAltText
                                  }`
                                : (aemMealPlanPopupData?.recipeFromOurCollectionAltText ??
                                  mealPlanPopupData[0]
                                    ?.recipeFromOurCollectionAltText)
                            }
                            fill
                            className={`absolute top-0 left-0 object-cover`}
                          />
                        )}
                      </Text>
                      <CardHeader className="border-none w-full py-2 xs:py-0 gap-1 xs:gap-3 flex flex-col xs:flex-row items-start xs:items-center justify-center xs:justify-between px-0 pr-2">
                        <Text
                          as="div"
                          className="text-[14px] font-normal [&>strong]:font-bold line-clamp-1 2xs:line-clamp-2"
                        >
                          {item?.title ?? "Unknown Recipe"}
                        </Text>
                        <Text as="ul" className="flex items-center">
                          <Text
                            as="li"
                            className="flex items-center justify-start xs:justify-end w-full min-w-[115px]"
                          >
                            <Text
                              as="span"
                              className="demo-icon icon-clock text-[19px] font-light flex items-center"
                            ></Text>
                            <Text as="span" className="py-0 px-2 text-[14px]">
                              {item?.cooking?.totalTime
                                ? minToHourConverter(item?.cooking?.totalTime)
                                : ""}
                            </Text>
                          </Text>
                          <Text as="span">|</Text>
                          <Link
                            href={`/recipes/${item?.pageSlug}`}
                            target="_blank"
                            aria-label={`View recipe for ${item?.title}. Open in new tab`}
                          >
                            <Text
                              as="span"
                              className="demo-icon icon-third-party text-[22px] text-brandSecondary min-w-[48px] min-h-[20px] xs:min-h-[48px] flex items-center justify-center "
                            ></Text>
                          </Link>
                        </Text>
                      </CardHeader>
                    </Box>
                  </Card>
                );
              })
            ) : (
              <p>{MESSAGE?.ERROR_MESSAGE?.NO_RECIPE_FOUND ?? mealPlanDefautMessage[0]?.noRecipeFound}</p>
            )}
          </Box>
        </DialogBody>
        <DialogFooter className="flex flex-col md:flex-row justify-between py-4 px-6 gap-2 [box-shadow:0_0_4px_0_rgba(0,0,0,0.25)]">
          <Box as="div" className="flex order-2  md:order-1">
            <Button
              variant="outline"
              className="px-6 flex text-[14px] font-normal h-10 group w-full md:auto"
              onClick={goBack}
            >
              {aemMealPlanPopupData?.backToListButton ??
                mealPlanPopupData[0]?.backToListButton}
            </Button>
          </Box>
          <Box as="div" className="flex gap-2 order-1">
            <Box as="div" className="hidden md:flex">
              <Button
                asChild
                variant="icon"
                className="gap-3 flex text-[14px] group hover:underline font-bold px-2 text-brandSecondary w-full md:w-[63px]"
                onClick={closeModels}
              >
                {aemMealPlanPopupData?.cancelButton ??
                  mealPlanPopupData[0]?.cancelButton}
              </Button>
            </Box>

            <Box as="div" className="flex gap-4 w-full md:w-auto">
              <Button
                variant="primary"
                className="px-6 flex text-[14px] font-normal h-10 group w-full md:auto md:w-[86px]"
                onClick={saveMealPlan}
                disabled={isDisabled || loading || checkedList?.length == 0}
              >
                {loading
                  ? (aemMealPlanPopupData?.savingButton ??
                    mealPlanPopupData[0]?.savingButton)
                  : (aemMealPlanPopupData?.saveButton ??
                    mealPlanPopupData[0]?.saveButton)}
              </Button>
            </Box>
          </Box>

          <Box
            as="div"
            className="flex md:hidden order-3 items-center justify-center"
          >
            <Button
              asChild
              variant="icon"
              className="gap-3 flex text-[14px] group hover:underline font-bold px-2 text-brandSecondary "
              onClick={closeModels}
            >
              {aemMealPlanPopupData?.cancelButton ??
                mealPlanPopupData[0]?.cancelButton}
            </Button>
          </Box>
        </DialogFooter>
      </Dialog>
    </>
  );
};

export default MealPlanRecipeListsPopup;
