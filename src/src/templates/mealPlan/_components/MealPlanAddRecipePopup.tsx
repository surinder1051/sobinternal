import React from "react";
import {
  AutoComplete,
  Box,
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Select,
  Text,
  Card,
  CardHeader,
  //DatePicker,
} from "@dxp-feed/ui";
import { DatePicker } from "./MealPlanDatepicker";
import ImageWrapper from "@/components/ImageWrapper";

import Link from "@/components/Link";
import {
  minToHourConverter,
  formatMealPlanDate,
} from "@/helpers/useCommonFunctions";
import {
  useAppSelector,
  useState,
  useAppDispatch,
  useEffect,
} from "@/utils/hooks/reactUseCustomHooks";
import { AlgoliaSingleIndexType } from "@/utils/types/algolia";
import { algoliaConfig } from "@/services/algolia/config";
import { searchBySingleIndex } from "@/services/algolia";
import { HighlightText } from "@/components/Header/Search/HighlightText";
import { addMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import {
  fetchAndUpdateMealData,
  fetchDataFromAlgolia,
  getMealCategoryName,
} from "../commonFunctions/mealPlanUtils";
import {
  DEFAULT_RECIPE_FILTER,
  MEAL_PLAN_TIME_ZONE_LOCALE,
  RecipeImage,
} from "@/utils/constant";
import { addRecipeToMealPlan } from "@/helpers/dataLayer";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import {
  mealPlanDefautMessage,
  mealPlanPageData,
  mealPlanPopupData,
} from "@/utils/aemDefaultData";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { isDateOutOfMealPlanRange } from "../common";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { MEALS_LIMIT } from "@/utils/constant";

const MealPlanAddRecipePopup = ({
  isModalOpen,
  setIsModalOpen,
  closeModal,
  mealCategoryClose,
  openFolderListModal,
  mealTypeID,
  schedule_date,
  setSearchRecipeData,
  searchRecipeData,
  setSelectRecipe,
  selectRecipe,
  disableButtonRecipe,
  setDisableButtonRecipe,
  bodyRef,
  setIsNewRecipeAdded,
  isNewRecipeAdded,
  disableBackgroundScroll,
  enableBackgroundScroll,
  changeMealTypeId,
  changeScheduleDate,
}: any) => {
  const gigyaToken = useGigyaAccountInfo();
  const dispatch = useAppDispatch();
  const isOnline = useNetwork();
  const [search, setSearch] = useState<string>("");
  const [scheduleDate, setScheduleDate] = useState<any>(schedule_date);
  const [isScheduleDateSelected, setIsScheduleDateSelected] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mealTypeIdVal, setMealTypeId] = useState<string | null>(mealTypeID);
  const [loading, setLoading] = useState(false);
  const [noResultFound, setNoResultFound] = useState(false);
  const [limitOver, setLimit] = useState(false);
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );
  const {
    aemMealPlanData: aemMealPlanData,
    aemMealPlanPopupData: aemMealPlanPopupData,
  } = useAppSelector((state) => state.AemModalSlice);

  const { messages } = useAppSelector((state) => state.messageSlice);
  const [validationError, setValidationError] = useState("");
  const mealPlanData: any = useAppSelector((state) => state.MealPlan);
  const { resetLoginParams } = useGigyaToken();

  const rawMealCategories: any =
    aemMealPlanData?.mealCategories ??
    mealPlanPageData[0]?.mealCategories ??
    [];
  const options = rawMealCategories.map((name: any, index: any) => ({
    optionname: name,
    optionval: String(index + 1),
  }));
  /**
   * Removes a selected recipe.
   */
  const deleteSelectRecipe = (objectID: string) => {
    if (selectRecipe.length == 1) {
      setIsNewRecipeAdded(false);
    }
    setSelectRecipe((prev: any) => {
      const updated = prev.filter((item: any) => item?.objectID !== objectID);

      const countForDate =
        (mealPlanData?.mealplanRecipeList ?? []).filter((recipe: any) => {
          return formatMealPlanDate(recipe?.schedule_date) === schedule_date;
        }).length + updated.length;

      if (countForDate < MEALS_LIMIT) {
        setLimit(false);
      }
      return updated;
    });
  };
  /**
   * Handles recipe search from algolia with a debounce mechanism.
   */

  let debounceTimeout: NodeJS.Timeout | null = null;

  const searchRecipe = async (e: any) => {
    setSearch(e.target.value);
    setNoResultFound(false);
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }
    debounceTimeout = setTimeout(async () => {
      if (e.target.value) {
        const query: AlgoliaSingleIndexType = {
          indexName: algoliaConfig.indexNames.recipes,
          searchParams: {
            query: e.target.value,
            filters: DEFAULT_RECIPE_FILTER,
          },
        };
        const response = await searchBySingleIndex(query);
        if (response?.hits) {
          setSearchRecipeData(response.hits);
          setNoResultFound(response.hits.length === 0);
        } else {
          setSearchRecipeData([]);
          setNoResultFound(true);
        }
      } else {
        setSearchRecipeData([]);
        setNoResultFound(true);
      }
    }, 600);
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
      const recipe_ids = selectRecipe?.map((item: any) => item?.objectID);

      mealPlanObject.type = "Add";
      mealPlanObject.meal_type_id = Number(mealTypeIdVal);
      mealPlanObject.recipe_ids = recipe_ids;
      mealPlanObject.schedule_date = scheduleDate;
      mealPlanObject.token = token;

      const recipes = recipe_ids?.map((item: any) => ({ recipe_id: item }));

      const data: any = await fetchDataFromAlgolia(recipes);

      const mealTypeName = getMealCategoryName(
        Number(mealTypeIdVal),
        rawMealCategories
      );
      data?.forEach((item: any) => {
        addRecipeToMealPlan({
          event: "add_recipe_to_meal_plan",
          recipe_name: item?.title,
          recipe_url:
            process.env.NEXT_PUBLIC_BASE_URL + "recipes/" + item?.pageSlug,
          recipe_meal_category: `${scheduleDate} (${mealTypeName})`,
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
        await fetchAndUpdateMealData(
          data,
          dispatch,
          mealPlanData?.mealplanRecipeList
        );

        dispatch(
          setToastMessage({
            message: `${MESSAGE?.MEAL_PLAN_ADDED ?? mealPlanDefautMessage[0]?.mealPlanAdded}`,
            status: "success",
            messageOf: "meal",
          })
        );
      } else if (result?.payload?.status == 409) {
        setValidationError(
          `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_ALREADY_EXIST ?? mealPlanDefautMessage[0]?.mealPlanAlreadyExists}`
        );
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
            color: "error",
            messageOf: "meal",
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
      setIsModalOpen(false);
      setSearch("");
      setSelectRecipe([]);
      setSearchRecipeData([]);
      closeModal();
      mealCategoryClose();
      enableBackgroundScroll();
      const body = document.body;
      body.style.touchAction = "";
    }
  };

  /**
   * Closes the meal plan modal and resets relevant states.
   * - Clears the search query and selected recipes.
   * - Enables background scrolling.
   */
  const closeModelFunc = () => {
    setLimit(false);
    closeModal();
    mealCategoryClose();
    clearQuery();
    setSelectRecipe([]);
    setSearchRecipeData([]);
    enableBackgroundScroll();
    const body = document.body;
    body.style.touchAction = "";
  };

  /**
   * Clears the search query and resets search results.
   */

  const clearQuery = () => {
    if (!search) return;
    setSearch("");
    setSearchRecipeData([]);
  };
  const onFocus = () => {
    setSearchRecipeData([]);
    // Restrict background Scrolling
    disableBackgroundScroll();
  };

  /**
   * Adds a recipe to the selected list while ensuring no duplicates.
   */
  const addRecipe = (recipe: any) => {
    setSelectRecipe((prev: any[]) => {
      const alreadyExists = prev?.some(
        (item) => item?.objectID === recipe?.objectID
      );

      if (alreadyExists) {
        setError(
          `${messages?.ERROR_MESSAGE?.RECIPE_ALREADY_EXIST ?? mealPlanDefautMessage[0]?.recipeAlreadyExists}`
        );
        return prev;
      }

      const updated = [...prev, recipe];

      const countForDate =
        (mealPlanData?.mealplanRecipeList ?? []).filter(
          (r: any) => formatMealPlanDate(r?.schedule_date) === schedule_date
        ).length + updated.length;

      if (countForDate >= MEALS_LIMIT) {
        setLimit(true);

        if (countForDate > MEALS_LIMIT) {
          dispatch(
            setToastMessage({
              message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_LIMIT_EXCEED ?? mealPlanDefautMessage[0]?.limitExceededMessage}`,
              status: "other",
              color: "error",
            })
          );
        }

        return updated;
      }

      setError(null);
      return updated;
    });

    setIsNewRecipeAdded(true);
    setSearchRecipeData((prev: any[]) =>
      prev.filter((item) => item?.objectID !== recipe?.objectID)
    );
  };
  const handleScheduleDateChange = (selectedDate: {
    startDate: Date | null;
  }) => {
    if (!selectedDate?.startDate) {
      setIsScheduleDateSelected(false);
      return;
    }
    const selectedDateVal = selectedDate?.startDate?.toLocaleDateString(
      MEAL_PLAN_TIME_ZONE_LOCALE
    );
    setScheduleDate(selectedDateVal);
    changeScheduleDate(selectedDateVal);
    setIsScheduleDateSelected(true);
  };

  return (
    <Dialog
      isOpen={isModalOpen}
      onClose={closeModelFunc}
      className={`max-w-full md:max-w-[708px] rounded-none md:rounded-lg px-0 py-4 gap-4 flex flex-col`}
      positionClass="items-end md:items-center"
      closeOnOverlayClick={false}
    >
      <DialogHeader className="px-6 flex-col">
        <Box as="div" className="flex gap-2 w-full justify-between pb-[1px]">
          <Text as="span" className="text-[14px]">
            {aemMealPlanPopupData?.youArePlanningText ??
              mealPlanPopupData[0]?.youArePlanningText}
          </Text>

          <Button
            className="text-grey950 font-bold text-lg rounded-none flex justify-end"
            onClick={closeModelFunc}
            aria-label={
              aemMealPlanPopupData?.closeModalAriaLabel ??
              mealPlanPopupData[0]?.closeModalAriaLabel
            }
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="demo-icon icon-close text-black text-[14px] w-6 h-6 flex items-center justify-center md:justify-end"
            ></Text>
          </Button>
        </Box>

        <Box className="flex justify-between w-full flex-col md:flex-row items-end gap-4 md:gap-[30px] mt-2 md:mt-0">
          <Select
            options={options}
            defaultValue={
              options.find(
                (option: any) => option.optionval === String(mealTypeID)
              )?.optionval || "1"
            }
            defaultLabel={
              options.find(
                (option: any) => option.optionval === String(mealTypeID)
              )?.optionname || rawMealCategories[0]
            }
            onChange={(selectedValue: string) => {
              setMealTypeId(selectedValue);
              changeMealTypeId(selectedValue);
            }}
            className="[&_button]:text-[16px] [&_button]:px-4 [&_button]:py-[15px] [&_span:nth-child(2)]:right-3 relative w-full md:w-[196px] [&>button]:rounded-[4px] [&>button]:pr-[15px] bg-white [&>button>span]:text-black [&>button>span]:leading-normal md:flex [&>button]:py-[0px] [&_.icon-down-arrow]:text-[9px] [&_.icon-down-arrow]:w-6 [&_.icon-down-arrow]:h-6 [&_.icon-down-arrow]:flex [&_.icon-down-arrow]:items-center [&_.icon-down-arrow]:justify-center [&_.icon-up-arrow]:text-[9px] [&_.icon-up-arrow]:w-6 [&_.icon-up-arrow]:h-6 [&_.icon-up-arrow]:flex [&_.icon-up-arrow]:items-center [&_.icon-up-arrow]:justify-center [&>ul]:z-[99999]"
          />

          <Box as="div" className="w-full md:max-w-sm md:relative">
            <DatePicker
              range={false}
              disabledDates={isDateOutOfMealPlanRange}
              onDateChange={handleScheduleDateChange}
              defaultDate={schedule_date}
              datePickerClassName="!static [&>button>span:last-child]:order-first  [&>button>div:last-child]:order-first [&>button]:justify-start !min-w-[188px] md:min-w-[320px] md:[&>button]:w-[189px]  [&>button>span]:text-[14px] [&>button]:h-auto [&>button]:py-2 md:[&>button]:py-1 [&>button]:px-2 [&>button_.icon-close]:text-[6px] [&>button_.icon-month-calendar]:text-[18px] [&>button]:bg-[#7A7A7A1F] [&>button]:min-w-full 2xs:[&>button]:[min-width:unset] [&>button]:border-none
              justify-start 2xs:justify-end md:flex !max-w-full md:max-w-sm "
              className="relative md:absolute z-[99999] md:!w-[270px] md:right-0 !top-[5px] md:!top-[34px] "
            />
          </Box>
        </Box>
      </DialogHeader>

      <DialogBody className="px-6 py-0">
        {selectRecipe && selectRecipe?.length > 0 && (
          <Box
            as="div"
            className="px-0 mb-4 max-h-[200px] md:max-h-[160px] custom-scroll"
          >
            <Box as="div" className="grid grid-cols-1 gap-2 w-[100%]">
              {selectRecipe?.map((item: any, index: any) => (
                <Card
                  key={item?.title + index}
                  className="relative flex gap-3 w-full shadow-none rounded-[12px] border border-grey350 bg-white"
                >
                  <Box
                    as="div"
                    className="relative bg-grey300 min-h-[72px] overflow-hidden pl-[80px] 3xs:pl-[100px] xs:pl-[128px]"
                  >
                    <ImageWrapper
                      src={`${RecipeImage + item?.featuredImage || item?.featuredImage}`}
                      alt={
                        item?.title
                          ? `${item.title} ${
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
                  </Box>
                  <CardHeader className="border-none w-full py-2 xs:py-0 gap-1 xs:gap-3 flex flex-col xs:flex-row items-start xs:items-center justify-center xs:justify-between px-0 pr-2">
                    <Box
                      as="div"
                      className="text-[14px] font-normal [&>strong]:font-bold line-clamp-1 xs:line-clamp-2"
                    >
                      {decodeHtml(item?.title || "")}
                    </Box>
                    <Text as="ul" className="flex items-center">
                      <Text
                        as="li"
                        className="flex items-center w-full justify-start xs:justify-end xs:min-w-[100px]"
                      >
                        <Text
                          as="span"
                          className="demo-icon icon-clock text-[19px] font-light flex items-center"
                        ></Text>
                        <Text as="span" className="py-0 px-2 text-[14px]">
                          {minToHourConverter(item?.cooking?.totalTime)}
                        </Text>
                      </Text>
                      <Text as="span">|</Text>
                      <Button
                        onClick={() => deleteSelectRecipe(item?.objectID)}
                        className="text-grey950 font-bold text-lg rounded-none"
                        aria-label={`${
                          aemMealPlanPopupData?.deleteRecipeAriaLabel ??
                          mealPlanPopupData[0]?.deleteRecipeAriaLabel
                        } :  ${item?.title}`}
                        variant="icon"
                        size="none"
                      >
                        <span className="demo-icon icon-bin text-[20px] text-brandSecondary min-w-[48px] min-h-[20px] xs:min-h-[48px] flex items-center justify-center"></span>
                      </Button>
                    </Text>
                  </CardHeader>
                </Card>
              ))}
            </Box>
          </Box>
        )}

        <Box className="relative flex flex-col" ref={bodyRef}>
          <AutoComplete
            submitLabel={
              aemMealPlanPopupData?.searchRecipesListLabel ??
              mealPlanPopupData[0]?.searchRecipesListLabel
            }
            closeLabel={
              aemMealPlanPopupData?.closeSearchBarLabel ??
              mealPlanPopupData[0]?.closeSearchBarLabel
            }
            placeHolderText={
              aemMealPlanPopupData?.searchPlaceholder ??
              mealPlanPopupData[0]?.searchPlaceholder
            }
            autoComplete="off"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // Prevent the default form submission behavior
              }
            }}
            autoSuggestion={false}
            onChange={searchRecipe}
            value={search}
            handleClose={clearQuery}
            onFocus={onFocus}
            className={`
              [&_input]:h-[40px] [&_input]:z-[9999] [&_input]:text-[16px] !static [&_input]:w-full  [&_input]:pl-[16px] [&_input]:pr-[40px] [&_.dropDown]:rounded-[0_0_8px_8px]  [&_.dropDown]:!p-0 [&_.dropDown]:pb-4 [&_input]:border-solid [&_input]:border-[1px] [&_input]:border-grey350 [&_input]:rounded [&_.search-input]:outline-none [&_.dropDown]:relative md:[&_.dropDown]:absolute ${noResultFound ? "[&_.dropDown]:shadow-xl" : ""}
              
              `}
            handleSubmit={(e) => {
              e.preventDefault();
              void searchRecipe(e);
            }}
          >
            {searchRecipeData.length ? (
              <Box as="div" className="mt-2 m-0 max-h-[180px] custom-scroll ">
                <Box as="div" className="grid grid-cols-1 gap-2 w-[100%]">
                  {searchRecipeData &&
                    searchRecipeData.length > 0 &&
                    searchRecipeData.map((item: any, index: number) => {
                      const alreadyExist =
                        (mealPlanData?.mealplanRecipeList ?? []).some(
                          (recipe: any) => {
                            return (
                              recipe?.recipe_id == item?.objectID &&
                              recipe?.meal_type_id == mealTypeIdVal &&
                              formatMealPlanDate(recipe?.schedule_date) ==
                                scheduleDate
                            );
                          }
                        ) ||
                        selectRecipe.some(
                          (recipe: any) => recipe?.objectID == item?.objectID
                        );

                      return (
                        <Card
                          key={item?.title + index}
                          className="relative flex w-full shadow-none rounded-[12px] border border-grey350 bg-white"
                        >
                          <Box
                            as="div"
                            className="relative bg-grey300 min-h-[72px] overflow-hidden pl-[80px] 3xs:pl-[100px] xs:pl-[128px]"
                          >
                            <ImageWrapper
                              src={`${RecipeImage + item?.featuredImage || item?.featuredImage}`}
                              alt={
                                item?.title
                                  ? `${item.title} ${
                                      aemMealPlanPopupData?.deliciousRecipeAltText ??
                                      mealPlanPopupData[0]
                                        ?.deliciousRecipeAltText
                                    }`
                                  : (aemMealPlanPopupData?.recipeFromOurCollectionAltText ??
                                    mealPlanPopupData[0]
                                      ?.recipeFromOurCollectionAltText)
                              }
                              fill
                              className="absolute top-0 left-0 object-cover"
                            />
                          </Box>
                          <CardHeader
                            className={`border-none w-full py-2 xs:py-0 gap-1 xs:gap-3 flex flex-col xs:flex-row items-start xs:items-center justify-center xs:justify-between px-0 pr-2 pl-3 ${alreadyExist ? "bg-grey100" : ""}`}
                          >
                            <Box
                              as="div"
                              className="text-[14px] font-normal [&>strong]:font-bold line-clamp-1 xs:line-clamp-2"
                            >
                              <HighlightText
                                text={item?.title ?? ""}
                                query={search ?? ""}
                              />
                            </Box>
                            <Text as="ul" className="flex items-center">
                              <Text
                                as="li"
                                className="flex items-center w-full justify-start xs:justify-end xs:min-w-[110px]"
                              >
                                <Text
                                  as="span"
                                  className="demo-icon icon-clock text-[19px] font-light flex items-center"
                                ></Text>
                                <Text
                                  as="span"
                                  className="py-0 px-2 text-[14px]"
                                >
                                  {minToHourConverter(item?.cooking?.totalTime)}
                                </Text>
                              </Text>
                              <Text as="span">|</Text>
                              {alreadyExist ? (
                                <Link
                                  href={`/recipes/${item?.pageSlug}`}
                                  target="_blank"
                                  className="min-w-[40px] min-h-[30px] xs:min-w-[48px] xs:min-h-[48px] flex items-center justify-center"
                                  aria-label={
                                    aemMealPlanPopupData?.goToRecipeDetailPage ??
                                    mealPlanPopupData[0]?.goToRecipeDetailPage
                                  }
                                >
                                  <Text
                                    as="span"
                                    className={`demo-icon icon-forward-arrow text-[12px] xs:text-[14px] text-brandSecondary min-w-[30px] min-h-[30px] xs:min-w-[40px] xs:min-h-[40px] flex items-center justify-center rounded-full ${alreadyExist ? "bg-white pr-1" : ""}`}
                                  ></Text>
                                </Link>
                              ) : (
                                <Text
                                  tabIndex={0}
                                  aria-label={`${
                                    aemMealPlanPopupData?.addRecipeAriaLabel ??
                                    mealPlanPopupData[0]?.addRecipeAriaLabel
                                  } :  ${item?.title}`}
                                  onClick={() =>
                                    !limitOver
                                      ? addRecipe(item)
                                      : dispatch(
                                          setToastMessage({
                                            message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_LIMIT_EXCEED ?? mealPlanDefautMessage[0]?.limitExceededMessage}`,
                                            status: "error",
                                            color: "error",
                                          })
                                        )
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      if (!limitOver) {
                                        addRecipe(item);
                                      } else {
                                        dispatch(
                                          setToastMessage({
                                            message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_LIMIT_EXCEED ?? mealPlanDefautMessage[0]?.limitExceededMessage}`,
                                            status: "error",
                                            color: "error",
                                          })
                                        );
                                      }
                                    }
                                  }}
                                  as="span"
                                  className={`tab cursor-pointer demo-icon icon-plus  text-[14px] min-w-[48px] min-h-[20px] xs:min-h-[48px] flex items-center justify-center ${!limitOver ? "text-brandBlack" : "text-grey200"}`}
                                ></Text>
                              )}
                            </Text>
                          </CardHeader>
                        </Card>
                      );
                    })}
                </Box>
              </Box>
            ) : null}
            {noResultFound && search != "" && !searchRecipeData.length ? (
              <Box
                as="div"
                className="mx-6 py-6 break-words break-all whitespace-normal"
              >
                {`${aemMealPlanPopupData?.noSearchResult ?? mealPlanPopupData[0]?.noSearchResult} "${search.trim()}"`}
              </Box>
            ) : null}
          </AutoComplete>

          <Box as="div" className="flex mt-4 xs:mt-2 xs:hidden">
            <Button
              asChild
              variant="outline"
              className="gap-3 flex text-[14px] font-normal group"
            >
              <Link href="/recipes" className="text-[14px] font-normal w-full">
                {aemMealPlanPopupData?.browseRecipesButton ??
                  mealPlanPopupData[0]?.browseRecipesButton}
              </Link>
            </Button>
          </Box>
        </Box>

        <Box
          as="div"
          className="flex flex-col xs:flex-row w-full justify-center gap-2 md:px-6 mt-4"
        >
          <Box as="div" className="hidden xs:flex w-full md:w-auto">
            <Button
              asChild
              variant="primary"
              className="gap-3 flex text-[14px] font-normal group test1"
            >
              <Link
                href="/recipes"
                className="text-[14px] font-normal w-full md:w-[157px] "
              >
                {aemMealPlanPopupData?.browseRecipesButton ??
                  mealPlanPopupData[0]?.browseRecipesButton}
              </Link>
            </Button>
          </Box>

          <Box as="div" className="flex gap-4 w-full md:w-[224px]">
            <Button
              onClick={() => {
                openFolderListModal();
                setSelectRecipe([]);
              }}
              className="gap-3 flex text-[14px] font-normal text-black h-10 group w-full xs:auto"
              variant={!isScheduleDateSelected ? "primary" : "outline"}
              disabled={!isScheduleDateSelected}
            >
              {aemMealPlanPopupData?.addFromMyRecipeLists ??
                mealPlanPopupData[0]?.addFromMyRecipeLists}
            </Button>
          </Box>
        </Box>
      </DialogBody>

      <DialogFooter>
        <Box
          as="div"
          className="flex flex-col md:flex-row w-full justify-end gap-2 px-6"
        >
          <Box as="div" className="hidden md:flex">
            <Button
              asChild
              variant="icon"
              className="gap-3 flex text-[14px] group hover:underline font-bold px-2 w-[63px] text-brandSecondary"
              onClick={closeModelFunc}
            >
              {aemMealPlanPopupData?.cancelButton ??
                mealPlanPopupData[0]?.cancelButton}
            </Button>
          </Box>

          <Box as="div" className="flex gap-4">
            <Button
              variant={
                !isNewRecipeAdded ||
                !isScheduleDateSelected ||
                !!validationError
                  ? "primary"
                  : "primary"
              }
              className="px-6 flex text-[14px] font-normal h-10 group w-full md:w-[86px]"
              onClick={async () => {
                await saveMealPlan();
                setSearch("");
              }}
              disabled={
                !!validationError ||
                !selectRecipe?.length ||
                //disableButtonRecipe ||
                !isNewRecipeAdded ||
                !isScheduleDateSelected ||
                loading
              }
            >
              {loading
                ? (aemMealPlanPopupData?.savingButton ??
                  mealPlanPopupData[0]?.savingButton)
                : (aemMealPlanPopupData?.saveButton ??
                  mealPlanPopupData[0]?.saveButton)}
            </Button>
          </Box>
        </Box>
      </DialogFooter>
    </Dialog>
  );
};

export default MealPlanAddRecipePopup;
