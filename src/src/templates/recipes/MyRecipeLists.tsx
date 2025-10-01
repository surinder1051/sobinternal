// javascript-obfuscator:disable
"use client";
import React from "react";
import dynamic from "next/dynamic";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { Badge } from "@dxp-feed/ui/Badge";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { Checkbox } from "@dxp-feed/ui/Checkbox";
import { Separator } from "@dxp-feed/ui/Separator";
import { Text } from "@dxp-feed/ui/Text";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  createRecipeListAction,
  getRecipeListAction,
} from "@/utils/redux/recipes/addtolistSlice/actions";
import { Input } from "@dxp-feed/ui/Input";
import Loader from "@/components/Loader";
import { SiteContainer } from "@/components/Container";
import useAccessibility from "./common/commonRecipeFunctions/accessibility";
import useValidation from "./common/validation";
import { RecipeItem, RecipeList } from "@/utils/types/recipes";
import useScrollBlocker from "./common/commonRecipeFunctions/useScrollBlocker";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setAemData } from "@/utils/redux/recipes/aemContentSlice";
import { useOverflow } from "@/utils/hooks/useOverflow";
import FavouriteListCard from "./UI/Cards/FavouriteListCard";
import useNetwork from "./common/commonRecipeFunctions/useNetwork";
import { FAVOURITES, RECIPE_NOT_EXIST_DATA } from "@/utils/constant";
import { useGigyaToken } from "./common/commonRecipeFunctions/getGigyaToken";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

import {
  setModifiedRecipeList,
  setOriginalRecipeList,
 setSearchRecipe,
  setSort,
} from "@/utils/redux/recipes/addtolistSlice";
import useRecipes from "./common/commonRecipeFunctions/getRecipes";
import { getSortedList, updateListName } from "./common/commonRecipeFunctions";
import ToastMessage from "../common/ToastMessage";
import RecipeHeader from "./UI/header";
import { mealPlanDefautMessage, recipeModalData } from "@/utils/aemDefaultData";

const CreateNewList = dynamic(() => import("./_components/CreateNewList"), {
  ssr: false,
});
const DeleteRecipeList = dynamic(
  () => import("./_components/DeleteRecipeList"),
  {
    ssr: false,
  }
);
const MergeRecipeLists = dynamic(
  () => import("./_components/MergeRecipeLists"),
  {
    ssr: false,
  }
);
const DeleteRecipe = dynamic(() => import("./_components/DeleteRecipe"), {
  ssr: false,
});
const LoginBanner = dynamic(() => import("./common/_components/loginBanner"), {
  ssr: false,
});
const RecipesPanel = dynamic(() => import("./UI/RecipesPanel"), {
  ssr: false,
});

const breadcrumbList: any = [
  { text: "Home", href: "/" },
  { text: "Recipes", href: "/recipes" },
  { text: "My Recipe Lists" },
];

const options = [
  { optionname: "Alphabetical A-Z", optionval: "alphabetical_asc" },
  { optionname: "Alphabetical Z-A", optionval: "alphabetical_desc" },
  { optionname: "Recently Added", optionval: "latest_to_oldest" },
];

const MyRecipeLists = ({ aemServerData }: { aemServerData: any }) => {
  const [showRecipesList, setShowRecipesList] = useState(false);
  const [selectedList, setSelectedList] = useState<Array<object>>([]);
  const { uid: Uid, isLoading } = useAppSelector((state) => state.gigyaslice);
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const [recipeByListId, setRecipeByListId] = useState<any>([]);
  const [selectedRecipeList, setSelectedRecipeList] = useState<RecipeList>({
    id: null,
  });
  const [selectRecipe, setSelectRecipe] = useState<RecipeItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [disableButtonsFolder, setDisableButtonsFolder] = useState(true);
  const [recipeListName, setRecipeListName] = useState("");
  const [validationError, setValidationError] = useState("");
  const [type, setType] = useState<string | null>("Add");
  const [favouriteOpen, setFavouriteOpen] = useState(false);
  const { leftColumnRef, rightColumnRef, handleTab } = useAccessibility();
  const { validateInput, valueWithoutInitalSpace } = useValidation();
    const [IsMealPlanModalOpen, setIsMealPlanModalOpen] = useState(false);
  const windowWidth = useMediaQuery();
  const { resetLoginParams } = useGigyaToken();
  const isMobile = windowWidth !== null && windowWidth <= 767;
  const isTablet =
    windowWidth !== null && windowWidth >= 768 && windowWidth <= 1199;
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const isOnline = useNetwork();
  const { bodyRef, disableBackgroundScroll, enableBackgroundScroll } =
    useScrollBlocker();
  const gigyaToken = useGigyaAccountInfo();
  const dispatch = useAppDispatch();
  const {
    loader,
    recipeList,
    originalRecipeList,
    modifiedFavourite,
    originalFavourite,
    searchRecipe,
    sort,
    isFavouriteUpdated,
    setIsFavouriteUpdated,
  } = useRecipes();

  const hasFetchedAEM = useRef(false);
  const favouriteDefaultOpen = useRef(false);
  useEffect(() => {
    const displayDefaultList = async () => {
      if (favouriteDefaultOpen.current) return;
      dispatch(setSearchRecipe(""));
      await handleLabelClick("", originalFavourite, 0);
      favouriteDefaultOpen.current = true;
      setIsFavouriteUpdated(false)
    };

    if (
      originalFavourite &&
      Object.keys(originalFavourite).length > 0 &&
      Uid &&
      isFavouriteUpdated
    ) {
      void displayDefaultList();
    }

    if (hasFetchedAEM.current) return;
    const getAllData = async () => {
      dispatch(setToastMessage({ message: "", status: "" }));
      dispatch(setMessages(aemServerData?.successAndErrorMessages));
      dispatch(setAemData(aemServerData?.aemData));
      hasFetchedAEM.current = true;
    };
    void getAllData();
  }, [Uid, originalFavourite]);

  useEffect(() => {
    if (showRecipesList && rightColumnRef.current) {
      const firstRightItem = rightColumnRef.current;
      if (firstRightItem) firstRightItem.focus();
    }
    if (isMobile || isTablet) {
      if (showRecipesList) {
        disableBackgroundScroll();
      } else {
        enableBackgroundScroll();
      }
    }
  }, [showRecipesList]);

  const closeShowRecipesList = () => {
    const focusElement: any = leftColumnRef.current?.getElementsByClassName(
      `leftTabCheckbox-${(selectedRecipeList.index ?? 0) + 1}`
    )[0];
    if (focusElement) {
      focusElement.focus();
    }
    setShowRecipesList(false);
    setIsEditing(false);
    setValidationError("");
    setSelectedRecipeList({ id: null });
    setSelectRecipe([]);
    //setIsMealPlanModalOpen(false)
  };

  const handleLabelClick = async (e: any, item: any, index: number) => {
    /** Check if User is online */
    if (!isOnline) {
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
          status: "",
        })
      );
      return;
    }
    setFavouriteOpen(item.list_name === FAVOURITES);
    setSelectedRecipeList({ ...item, index });
    setRecipeListName(item.list_name);
    setSelectRecipe([]);
    if (item.list_name == FAVOURITES) {
      setRecipeByListId(item.recipes);
    } else {
      setRecipeByListId(item.recipes);
    }
    setShowRecipesList(true);
    //Reset States
    setIsEditing(false);
    setValidationError("");
  };

  const handleCheckboxClick = async (
    item: any,
    e: React.MouseEvent<HTMLInputElement>
  ): Promise<void> => {
    e.stopPropagation();
    if ((e.target as HTMLInputElement).checked) {
      setSelectedList((prevSelectedList) => [...prevSelectedList, item]);
    } else {
      setSelectedList((prevSelectedList) =>
        prevSelectedList.filter(
          (selectedItem: any) => selectedItem.id !== item.id
        )
      );
    }
  };

  const handleCheckboxRecipeClick = async (
    item: any,
    e: React.MouseEvent<HTMLInputElement>
  ): Promise<void> => {
    e.stopPropagation();
    const data = {
      title: item?.title,
      recipe_id: item.objectID,
      list_id: selectedRecipeList.id,
      //ingredients: item?.ingredients
    };

    if ((e.target as HTMLInputElement).checked) {
      setSelectRecipe((prevSelectedList: RecipeItem[]) => [
        ...prevSelectedList,
        data,
      ]);
    } else {
      setSelectRecipe((prevSelectedList) =>
        prevSelectedList.filter(
          (selectedItem) => selectedItem.recipe_id !== data.recipe_id
        )
      );
    }
  };

  const updaterecipeByListId = (ids: any) => {
    setRecipeByListId((recipeByListId: any) =>
      recipeByListId
        ?.filter(Boolean)
        .filter((obj: any) => !ids.includes(obj.objectID))
    );

    setSelectedRecipeList((prev: any) => ({
      ...prev,
      recipes: [
        ...prev.recipes.filter((itm: any) => !ids.includes(itm.recipe_id)),
      ],
    }));
  };

  const addedRecipetoList = (recipes: any) => {
    setRecipeByListId((prevState: any) => [...prevState, ...recipes]);
    setSelectedRecipeList((prev: any) => ({
      ...prev,
      recipes: [
        ...prev.recipes,
        ...recipes.map((itm: any) => ({ recipe_id: itm.objectID })),
      ],
    }));
  };
  /** Reset Selected Recipe */
  const resetTheSelectedRecipe = () => {
    setSelectRecipe([]);
  };
  /** Reset Selected Recipe list */
  const resetTheSelectedList = () => {
    setSelectedList([]);
    setShowRecipesList(false);
  };

  const updatedListNameFun = (_item: string) => {
    // console
    setIsEditing(false);
    setRecipeListName(_item);
    setSelectedRecipeList((prev) => ({ ...prev, list_name: _item }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      value,
      error: { regError, initialSpaceError },
    } = valueWithoutInitalSpace(e.target.value);
    setRecipeListName(value);
    const error = validateInput(value, regError, initialSpaceError);
    setValidationError(error);
    if (value !== recipeListName) setDisableButtonsFolder(!!error);
  };
  const toggleEditMode = () => {
    setIsEditing(true);
    setType("Edit");
    setDisableButtonsFolder(false);
  };
  /** Saving Recipe list name */
  const saveRecipeListName = async () => {
    const { idToken: token } = await gigyaToken();
    const payload = {
      list_name: recipeListName,
      id: selectedRecipeList.id,
      type: type,
      token,
    };
    const result: any = await dispatch(createRecipeListAction(payload));

    if (result?.payload?.status == 401) {
      void resetLoginParams();
      return;
    }

    if (result?.payload && result?.payload?.status == 409) {
      setValidationError(
        MESSAGE?.ERROR_MESSAGE?.RECIPE_LIST_ALREADY_EXIST ??
          mealPlanDefautMessage[0]?.recipeListAlreadyExist
      );
    } else {
      setIsEditing(false);
      //------- Refactor needed -----------
      dispatch(
        setOriginalRecipeList(
          updateListName(originalRecipeList, result?.payload?.data)
        )
      );
      const enrichedList = updateListName(recipeList, result?.payload?.data);
      dispatch(setModifiedRecipeList(enrichedList));
      //---------------------------------------
      const resultGetList = await dispatch(getRecipeListAction({ token }));
      if (resultGetList?.payload?.status == 401) {
        resetLoginParams();
        return;
      }
      setSelectedRecipeList((prev) => ({
        ...prev,
        list_name: recipeListName,
      }));
    }
  };

  const closeAfterSearch = () => {
    setShowRecipesList(false);
    setIsEditing(false);
    setValidationError("");
    setSelectedRecipeList({ id: null });
    setSelectRecipe([]);
  };

  const mobileClass = `fixed top-0 left-0 w-full h-full z-[9999] transition-all duration-700 ease-in-out bg-[rgba(76,76,76,0.5)] ${showRecipesList ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-full"}`;
  const tabletClass = `fixed top-0 bottom-0 flex items-center left-0 w-full h-full z-[9999] transition-all duration-700 ease-in-out bg-[rgba(76,76,76,0.5)] ${showRecipesList ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-full"}`;
  const desktopClass =
    "ml-6 flex-1 w-[calc(100%-560px)] border-l border-grey350";
  let responsiveClass;
  if (isMobile) {
    responsiveClass = mobileClass;
  } else if (isTablet) {
    responsiveClass = tabletClass;
  } else {
    responsiveClass = desktopClass;
  }

  const overflowitems = useOverflow([".div1"], [360]);
  return (
    <>
      {loader || isLoading ? (
        <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
      ) : (
        <SiteContainer>
          <ToastMessage />
          <BreadcrumbWrapper breadcrumbList={breadcrumbList} />
          <RecipeHeader
            title={
              aemModalData?.myRecipeListTitle ??
              recipeModalData[0]?.myRecipeListTitle
            }
            showRecipesList={showRecipesList}
            resetTheSelectedList={closeAfterSearch}
            options={options}
          />
          <LoginBanner aemModalData={aemModalData} />
          <Box
            as="div"
            className={`flex mb-3 md:mb-12 ${showRecipesList ? "w-full" : "2lg:max-w-[952px]"}`}
          >
            {/* Left Column */}
            <Box
              as="div"
              ref={bodyRef}
              className={showRecipesList ? "w-full 2lg:w-[342px]" : "flex-1"}
            >
              <Text
                as="div"
                className="flex flex-col md:flex-row justify-between items-start md:items-center py-3 gap-6 "
              >
                <CreateNewList
                  buttonDisabled={!selectRecipe?.length}
                  updatedListName={updatedListNameFun}
                  closeAfterSearch={closeAfterSearch}
                />
                <Text
                  as="div"
                  className={`gap-2 justify-start md:justify-end  ${showRecipesList ? "hidden" : "flex flex-col 3xs:flex-row min-w-full md:min-w-[240px]"}`}
                  id="add_delete_merged_recipeList"
                >
                  <DeleteRecipeList
                    selectedList={selectedList}
                    resetTheSelectedList={resetTheSelectedList}
                  />
                  <MergeRecipeLists
                    selectedList={selectedList}
                    resetTheSelectedList={resetTheSelectedList}
                    aemRecipeModelData={aemModalData}
                  />
                </Text>
              </Text>
              <Separator
                orientation="horizontal"
                color="grey100"
                className="!bg-grey350 !h-[2px] mb-3"
              />
              <Box
                as="div"
                data-testid="recipe-lists"
                className={`max-h-[360px] custom-scroll div1 ${overflowitems[".div1"] ? "scroll-active pr-3" : "!pr-0"}`}
                ref={leftColumnRef}
              >
                <FavouriteListCard
                  favourite={modifiedFavourite}
                  selectedRecipeList={selectedRecipeList}
                  handleLabelClick={handleLabelClick}
                />
                {recipeList &&
                  recipeList?.length > 0 &&
                  getSortedList(recipeList, sort?.optionval)?.map(
                    (item: any, index: any) => (
                      <Box key={`${item.id} + ${index}`}>
                        <Text
                          as="span"
                          className={`flex items-center justify-between left-${item.id}-${index}  ${
                            selectedList.some(
                              (list: any) => list.id === item.id
                            ) || selectedRecipeList.id === item.id
                              ? "bg-grey150 rounded-[8px]"
                              : ""
                          }`}
                        >
                          <Text
                            as="label"
                            className="flex items-center text-[14px] cursor-pointer"
                          >
                            <Text
                              as="span"
                              className="w-10 3xs:w-12 h-12 flex items-center justify-center"
                            >
                              <Checkbox
                                onClick={(
                                  e: React.MouseEvent<HTMLInputElement>
                                ) => handleCheckboxClick(item, e)}
                                className={`leftTabCheckbox-${index}`}
                                checked={
                                  !!(
                                    selectedList?.length > 0 &&
                                    selectedList?.find(
                                      (list: any) => list.id === item.id
                                    )
                                  )
                                }
                                readOnly
                              />
                            </Text>
                            <Text as="span">
                              {`${item.list_name} (${item?.recipes?.length ?? 0})`}
                              {item.badge && (
                                <Badge
                                  variant="secondary"
                                  className="ml-3 bg-grey100 rounded-md text-[12px] !text-brandBlack py-[6px] px-3"
                                >
                                  {item.badge}
                                </Badge>
                              )}
                            </Text>
                          </Text>
                          <Box
                            as="div"
                            className="w-12 h-12 flex items-center justify-center"
                          >
                            <Text
                              as="span"
                              tabIndex={0}
                              onClick={(
                                e: React.MouseEvent<HTMLInputElement>
                              ) => handleLabelClick(e, item, index)}
                              onKeyDown={(e) =>
                                e.key === "Enter" &&
                                handleLabelClick(e, item, index)
                              }
                              className={`tab leftTab-${item.id} icon-sidepanel cursor-pointer text-[24px] w-10 h-10 text-brandSecondary flex items-center justify-center ${selectedRecipeList.id == item.id ? " bg-brandWhite rounded-[200px]" : ""}`}
                            >
                              <span className="sr-only">{`${item.list_name} (${item?.recipes?.length ?? 0}) Open My Recipe List`}</span>
                            </Text>
                          </Box>
                        </Text>
                        <Separator
                          orientation="horizontal"
                          className={`bg-grey250 !h-[2px] ${index === recipeList.length - 1 ? "mt-3 mb-0" : "my-3"}`}
                        />
                      </Box>
                    )
                  )}
              </Box>
            </Box>

            {/* Right Column */}
            {Uid && showRecipesList && (
              <Box
                ref={rightColumnRef}
                data-testid={`right-list-${selectedRecipeList?.id}`}
                id={`right-list-${selectedRecipeList?.id}`}
                as="div"
                tabIndex={-1}
                onKeyDown={handleTab}
                className={`tab right-list-${selectedRecipeList?.id} ${responsiveClass}`}
              >
                <Box
                  as="div"
                  className={`${
                    isMobile
                      ? "flex flex-col fixed bg-brandWhite right-0 bottom-0 w-full z-[99] transition-all duration-700 ease-in-out"
                      : isTablet &&
                        "bg-brandWhite max-w-[738px] mx-auto min-w-[738px] rounded-[8px]" // Tablet-specific inner styles
                  } ${
                    showRecipesList
                      ? "translate-y-0 opacity-100"
                      : "translate-y-full opacity-0"
                  }`}
                >
                  <Box
                    as="div"
                    className="flex justify-between items-center border-grey250 border-b-2 px-6 py-4"
                  >
                    <Box as="div" className="flex flex-col">
                      {!favouriteOpen && (
                        <Text as="span" className="text-[14px]">
                          {aemModalData?.myRecipeList ??
                            recipeModalData[0]?.myRecipeList}
                        </Text>
                      )}
                      {isEditing && !favouriteOpen ? (
                        <Box as="div" className="relative flex items-start">
                          <Box as="div" className="flex flex-col">
                            <label htmlFor="Type here" className="sr-only">
                              {aemModalData?.placeholderText ??
                                recipeModalData[0]?.placeholderText}
                            </label>
                            <Input
                              id="Type here"
                              autoComplete="off"
                              type="text"
                              value={recipeListName}
                              onChange={handleInputChange}
                              className="w-full border-neutral200 rounded py-1 px-2 min-w-[100px] 3xs:min-w-[120px] 2xs:min-w-[170px] max-w-[100px]  3xs:max-w-[120px] 2xs:max-w-[170px]  min-h-[40px] placeholder-neutral800 text-black"
                              placeholder={`${aemModalData?.placeholderText ?? recipeModalData[0]?.placeholderText}`}
                            />
                            {validationError && (
                              <Text
                                role="alert"
                                aria-live="assertive"
                                className="text-[12px] pt-[2px] text-red300 min-w-[100px] 3xs:min-w-[120px] 2xs:min-w-[170px] max-w-[100px]  3xs:max-w-[120px] 2xs:max-w-[170px]"
                              >
                                {validationError}
                              </Text>
                            )}
                          </Box>
                          <Button
                            variant="primary"
                            className="ml-2 text-[14px] font-light h-10"
                            onClick={saveRecipeListName}
                            aria-label={
                              aemModalData?.save ?? recipeModalData[0]?.save
                            }
                            disabled={disableButtonsFolder}
                          >
                            {aemModalData?.save ?? recipeModalData[0]?.save}
                          </Button>
                        </Box>
                      ) : (
                        <Text
                          as="h2"
                          className="font-bold text-[20px]"
                          aria-label={recipeListName}
                        >
                          {recipeListName}
                          <Button
                            variant="icon"
                            size="none"
                            onClick={toggleEditMode}
                            aria-label="Edit My Recipe List"
                          >
                            {!favouriteOpen && (
                              <Text
                                as="span"
                                className="demo-icon icon-edit pl-2 text-[18px] min-w-5 min-h-5 text-brandSecondary cursor-pointer"
                              ></Text>
                            )}
                          </Button>
                        </Text>
                      )}
                    </Box>
                    <Box as="div" className="flex items-center">
                    {/* <Button
                        variant="outline"
                        className={`gap-3 mr-3 flex text-[14px] font-normal h-10 max-w-10 2lg:max-w-full group w-full 2xs:w-auto border-[1px] 
                            ${selectRecipe?.length === 0 ? " text-grey900 hover:text-grey900 before:bg-transparent bg-transparent hover:bg-transparent hover:border-grey350 border-grey350" : "before:bg-brandSecondary hover:border-brandSecondary focus:border-brandSecondary focus:bg-brandSecondary"} `}
                        id="add_meal_to_shopingList"
                        onClick={(event:any) => {
                            event.stopPropagation();
                            setIsMealPlanModalOpen(true);
                           
                        }}
                        disabled={selectRecipe?.length === 0}
                    >
                    <Text
                      as="span"
                      className={`icon-add-list text-[20px] w-5 h-5 flex items-center justify-center   ${selectRecipe?.length === 0 ? "" : "text-brandSecondary group-hover:text-brandWhite group-focus:text-brandWhite"}`}
                    ></Text>
                    <Box as="div" className="hidden 2lg:flex">
                      {aemModalData?.addToShoppingList ??
                          mealPlanPageData[0]?.addToShoppingList} {" "}
                      {/* {selectRecipe?.length > 0 &&
                        `(${selectRecipe.length})`} */}
                    {/* </Box>
                    <Box as="div" className="hidden 2lg:flex">
                      {selectRecipe?.length > 0 &&
                      `(${selectRecipe.length})`}
                    </Box>
                    </Button> 
                    {selectRecipe?.length > 0 && <Text as="span" className={`2lg:hidden absolute right-[-5px] top-[-5px] z-[1] bg-brandSecondary ${selectRecipe?.length > 99 ? "text-[10px]" : "text-[12px]"} text-white w-5 h-5 flex justify-center items-center rounded-[50px]`}> {selectRecipe?.length > 0 &&
                      `${selectRecipe.length}`}</Text>}
                      {IsMealPlanModalOpen && 
                        <MealProductItemModal
                          modalHeading={"Add the following ingredients to your shopping list"}
                          isOpen={IsMealPlanModalOpen}
                          onClose={() => setIsMealPlanModalOpen(false)}
                          buttonText={`Done`}
                          selectedMealPlans={Array.from(
                              new Map(selectRecipe.map((item:any) => [item.recipe_id, item])).values()
                          )}          
                        />}  */}
                      {" "}
                      {!favouriteOpen && (
                        <DeleteRecipeList
                          selectedList={[selectedRecipeList]}
                          resetTheSelectedList={resetTheSelectedList}
                          showCount={false}
                          disable={isEditing}
                        />
                      )}
                      <Separator
                        color="grey"
                        orientation="vertical"
                        className="!h-[28px] mx-[18px]"
                      />
                      <Button
                        className="text-brandSecondary font-bold text-lg"
                        onClick={closeShowRecipesList}
                        onKeyDown={(e) =>
                          e.key === "Enter" && closeShowRecipesList()
                        }
                        aria-label="Close modal"
                        variant="icon"
                        size="none"
                      >
                        <Text
                          as="span"
                          className="demo-icon icon-close text-brandBlack text-[13px] "
                        ></Text>
                      </Button>
                    </Box>
                  </Box>
                  {/* Right Side Recipes panel */}
                  <RecipesPanel
                    recipeByListId={recipeByListId?.filter(Boolean)}
                    handleCheckboxRecipeClick={handleCheckboxRecipeClick}
                    selectRecipe={selectRecipe}
                    aemData={aemModalData}
                    selectedRecipeList={selectedRecipeList}
                    addedRecipetoList={addedRecipetoList}
                    updatedListNameFun={updatedListNameFun}
                  />
                  <Box as="div" className="border-grey250 border-t-2 px-6 py-4">
                    <Box
                      as="div"
                      className="flex flex-col xs:flex-row w-full justify-center xs:justify-between gap-6"
                    >
                      <Box
                        as="div"
                        className="hidden md:flex justify-center xs:justify-start "
                      >
                        {!searchRecipe && (
                          <CreateNewList
                            addRecipeToList={true}
                            selectedRecipeList={selectedRecipeList}
                            recipeByListId={recipeByListId?.filter(Boolean)}
                            addedRecipetoList={addedRecipetoList}
                            updatedListName={updatedListNameFun}
                            buttonDisabled={!selectRecipe?.length}
                            favouriteOpen={favouriteOpen}
                          />
                        )}
                      </Box>
                      <Box
                        as="div"
                        className="flex flex-col md:flex-row justify-center xs:justify-end gap-4  w-full md:w-auto"
                      >
                        <DeleteRecipe
                          updaterecipeByListId={updaterecipeByListId}
                          selectedList={selectRecipe}
                          resetTheSelectedRecipe={resetTheSelectedRecipe}
                          selectedRecipeList={selectedRecipeList}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </SiteContainer>
      )}
    </>
  );
};

export default MyRecipeLists;
