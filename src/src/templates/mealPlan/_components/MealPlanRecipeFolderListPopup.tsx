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
import { Separator } from "@dxp-feed/ui/Separator";
import { Box } from "@dxp-feed/ui/Box";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { fetchDataFromAlgoliaById } from "@/services/algolia";
import { algoliaConfig } from "@/services/algolia/config";
import { selectedListRecipesAction } from "@/utils/redux/mealPlan/mealPlanSlice";
import Loader from "@/components/Loader";
import MealPlanFavouriteList from "./mealPlanFavouriteList";
import { mealPlanDefautMessage, mealPlanPopupData } from "@/utils/aemDefaultData";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { RECIPE_NOT_EXIST_DATA } from "@/utils/constant";

const MealPlanRecipeFolderListPopup = ({
  closeFolderListModal,
  isFolderListModalOpen,
  openListModal,
  mealCategoryClose,
  goBack,
}: any) => {
  const [loader, setLoder] = useState(false);

  const { recipeList, favourite } = useAppSelector(
    (state) => state.RecipeToList
  );

  const isOnline = useNetwork();
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );
  const { aemMealPlanPopupData: aemMealPlanPopupData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const dispatch = useAppDispatch();

  /**
   * Handles the click event for the recipe list label to retrieve and display its recipes.
   */
  const handleLabelClick = async (e: any, item: any, index: number) => {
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
    const payload = item?.recipes?.map((recipeItem: any) => ({
      indexName: algoliaConfig?.indexNames?.recipes,
      objectID: recipeItem?.recipe_id,
    }));
    const data: any = await fetchDataFromAlgoliaById(payload);

    const recipes = payload.map((payloadItem: any, index: number) => {
      const result = data?.results?.[index];
      return (
        result ?? {
          title: `${RECIPE_NOT_EXIST_DATA}`,
          objectID: payloadItem.objectID?.replace(/"/g, ""),
          featuredImage: "/content/dam/empire/sobeys/assets/logo/sobeys.svg",
        }
      );
    });
    const recipeData = {
      list_name: item?.list_name,
      recipes: recipes,
    };
    dispatch(selectedListRecipesAction(recipeData));
    openListModal();
  };

  /**
   * Closes the folder list modal and meal category modal.
   */
  const closeModels = () => {
    closeFolderListModal();
    mealCategoryClose();
  };

  return (
    <>
      {/* Dialog (Modal) */}

      <Dialog
        isOpen={isFolderListModalOpen}
        onClose={closeModels}
        positionClass="items-end md:items-center"
        className={`max-w-full md:max-w-[708px] rounded-none md:rounded-lg px-0 py-4 gap-4 flex flex-col ${isFolderListModalOpen}`}
        closeOnOverlayClick={false}
      >
        <DialogHeader className="py-0 px-6 gap-4 items-start">
          <Box className="flex flex-col gap-2">
            <Text as="h2" className="font-bold">
              {aemMealPlanPopupData?.myRecipeListsHeading ??
                mealPlanPopupData[0]?.myRecipeListsHeading}
            </Text>
            <Text as="p" className="text-[14px]">
              {aemMealPlanPopupData?.chooseRecipeListDescription ??
                mealPlanPopupData[0]?.chooseRecipeListDescription}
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
              className="demo-icon icon-close text-brandBlack text-[14px] w-6 h-6 flex items-center justify-center"
            ></Text>
          </Button>
        </DialogHeader>

        <DialogBody className="px-6 py-0 max-h-[270px] custom-scroll">
          {loader ? (
            <Loader className="!min-h-[100px]" />
          ) : (
            <>
              <MealPlanFavouriteList
                favourite={favourite}
                handleLabelClick={handleLabelClick}
                recipeList={recipeList}
              />
              <Separator
                orientation="horizontal"
                color="grey100"
                className="bg-grey250 !h-[2px] my-2"
              />

              {recipeList && recipeList.length > 0 && (
                <>
                  {recipeList.map((item: any, index) => (
                    <React.Fragment key={`my-recipe-${index}`}>
                      <Box className="flex justify-between pl-4">
                        <Text
                          as="span"
                          className="flex items-center justify-between text-[14px]"
                        >
                          {`${item?.list_name} (${item?.recipes?.length ?? 0})`}
                        </Text>
                        <Box
                          as="div"
                          className={`${
                            item?.recipes?.length
                              ? "cursor-pointer"
                              : "cursor-not-allowed"
                          }`}
                        >
                          <Text
                            as="span"
                            tabIndex={0}
                            role="button"
                            onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                              handleLabelClick(e, item, index)
                            }
                            onKeyDown={(e) =>
                              e.key === "Enter" &&
                              handleLabelClick(e, item, index)
                            }
                            aria-label={`${item?.list_name} (${item?.recipes?.length ?? 0})`}
                            className={`demo-icon icon-next-arrow w-12 h-12 text-[12px] flex items-center justify-center ${
                              item?.recipes?.length ? "" : "pointer-events-none"
                            } `}
                          ></Text>
                        </Box>
                      </Box>
                      <Separator
                        orientation="horizontal"
                        color="grey100"
                        className="bg-grey250 !h-[2px] my-2"
                      />
                    </React.Fragment>
                  ))}
                </>
              )}
            </>
          )}
        </DialogBody>

        <DialogFooter className="hidden flex-col md:flex-row justify-between py-4 px-6 shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] gap-2">
          <Button
            variant="outline"
            className="px-6 flex text-[14px] font-normal h-10 group w-full md:auto"
            onClick={goBack}
          >
            {aemMealPlanPopupData?.backToListButton ??
              mealPlanPopupData[0]?.backToListButton}
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
};

export default MealPlanRecipeFolderListPopup;
