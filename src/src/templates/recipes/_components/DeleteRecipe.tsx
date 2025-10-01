"use client";
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";
import { Separator } from "@dxp-feed/ui/Separator";
import { deleteRecipeAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import { Box } from "@dxp-feed/ui/Box";
import { getfetchFavouritesRecipes } from "@/utils/redux/recipes/recipeSlice/actions";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useNetwork from "../common/commonRecipeFunctions/useNetwork";
import { addRecipeToListDataLeyarFun } from "../common/commonRecipeFunctions/dataLayer";
import { useGigyaToken } from "../common/commonRecipeFunctions/getGigyaToken";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import {
  setFavourites,
  setModifiedFavourite,
  setModifiedRecipeList,
  setOriginalFavourite,
  setOriginalRecipeList,
} from "@/utils/redux/recipes/addtolistSlice";
import { FAVOURITES } from "@/utils/constant";
import { mealPlanDefautMessage, recipeModalData } from "@/utils/aemDefaultData";

const DeleteRecipe = ({
  updaterecipeByListId,
  selectedList,
  resetTheSelectedRecipe,
  selectedRecipeList,
}: {
  updaterecipeByListId: any;
  selectedList: any;
  resetTheSelectedRecipe: any;
  selectedRecipeList: any;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useAppDispatch();
  const isOnline = useNetwork();
  const { resetLoginParams } = useGigyaToken();
  const gigyaToken = useGigyaAccountInfo();
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const {
    modifiedRecipeList,
    originalRecipeList,
    favourite,
    originalFavourite,
    modifiedFavourite,
  } = useAppSelector((state) => state.RecipeToList);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const deleteRecipeFun = async () => {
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
    const toBeDeletedRecipes = selectedList?.map((item: any) => item.recipe_id);
    const { idToken: token } = await gigyaToken();
    const payload = {
      recipeIds: toBeDeletedRecipes,
      recipeList: selectedRecipeList.id,
      token,
    };

    const datalayer = selectedList?.map((item: any, _idx: number) => ({
      ...item,
      event: "remove_recipe_from_list",
      recipe_name: item.title,
      list_name: "My Recipe List",
      recipe_list_name: selectedRecipeList.list_name,
      page_title: document.title,
    }));
    addRecipeToListDataLeyarFun(datalayer);
    const result = await dispatch(deleteRecipeAction(payload));
    if (result?.payload?.status == 200) {
      dispatch(
        setToastMessage({
          message:
            MESSAGE?.RECIPE_DELETED ?? mealPlanDefautMessage[0]?.recipeDeleted,
          status: "",
        })
      );
      const enrichedList = (modifiedRecipeList ?? []).map((list) =>
        list.id === selectedRecipeList.id
          ? {
              ...list,
              recipes: list.recipes.filter(
                (recipe: any) => !toBeDeletedRecipes.includes(recipe.objectID)
              ),
            }
          : list
      );
      const enrichedOriginalList = (originalRecipeList ?? []).map((list) =>
        list.id === selectedRecipeList.id
          ? {
              ...list,
              recipes: list.recipes.filter(
                (recipe: any) => !toBeDeletedRecipes.includes(recipe.objectID)
              ),
            }
          : list
      );

      if (selectedRecipeList.list_name == FAVOURITES) {
        const enrichedFavourites = {
          ...selectedRecipeList,
          recipes: selectedRecipeList.recipes
            .filter(
              (recipe: any) => !toBeDeletedRecipes.includes(recipe.recipe_id)
            )
            ?.map((recipe: any) => recipe.recipe_id),
        };

        const enrichedModifiedFavourites = {
          ...selectedRecipeList,
          recipes: modifiedFavourite.recipes.filter(
            (recipe: any) => !toBeDeletedRecipes.includes(recipe.recipe_id)
          ),
        };

        const enrichedOriginalFavourites = {
          ...selectedRecipeList,
          recipes: originalFavourite.recipes.filter(
            (recipe: any) => !toBeDeletedRecipes.includes(recipe.recipe_id)
          ),
        };

        dispatch(setFavourites(enrichedFavourites));
        dispatch(setOriginalFavourite(enrichedOriginalFavourites));
        dispatch(setModifiedFavourite(enrichedModifiedFavourites));
      } else {
        dispatch(setModifiedRecipeList(enrichedList));
        dispatch(setOriginalRecipeList(enrichedOriginalList));
      }

      updaterecipeByListId(toBeDeletedRecipes);
      const resultFav = await dispatch(getfetchFavouritesRecipes({ token }));
      if (resultFav?.payload?.status == 401) {
        resetLoginParams();
        return;
      }
      setIsModalOpen(false);
      resetTheSelectedRecipe();
    } else if (result?.payload?.status == 401) {
      resetLoginParams();
      return;
    } else if (result?.payload?.status == 500) {
      dispatch(
        setToastMessage({
          message: "Something went wrong",
          status: "",
        })
      );
      const resultFav = await dispatch(getfetchFavouritesRecipes({ token }));
      if (resultFav?.payload?.status == 401) {
        resetLoginParams();
        return;
      }
      setIsModalOpen(false);
      resetTheSelectedRecipe();
    }
  };
  return (
    <>
      {/* Button to open modal */}
      {selectedRecipeList?.recipes?.length ? (
        <Button
          disabled={!selectedList?.length}
          variant={!selectedList?.length ? "primary" : "outline"}
          onClick={openModal}
          aria-label={`Delete your ${selectedList?.length > 0 && `${selectedList?.length}`} selected recipes from the ${selectedRecipeList?.list_name} list`}
          className="gap-3 flex text-[14px] font-normal text-brandBlack h-auto md:h-10 group flex-1 md:flex-auto rounded-full"
        >
          <Text
            as="span"
            className={`demo-icon icon-bin text-[20px] w-6 h-6 text-brandSecondary flex items-center justify-center 
        ${!selectedList?.length ? "" : "group-hover:text-brandWhite group-focus:text-brandWhite"}
        `}
          ></Text>
          {/* {aemRecipeModelData?.} */}
          {aemModalData?.deleteRecipe ?? recipeModalData[0]?.deleteRecipe}
          {selectedList?.length > 0 && ` (${selectedList?.length})`}
        </Button>
      ) : (
        <></>
      )}

      <Dialog
        isOpen={isModalOpen}
        onClose={closeModal}
        className="max-w-[90%] md:max-w-[432px] p-0 "
      >
        <DialogHeader className="border-grey250 border-b-2 p-6 gap-4">
          <Text as="span" className="font-bold">
            {aemModalData?.recipeDeleteTitle ??
              recipeModalData[0]?.recipeDeleteTitle}
          </Text>
          <Button
            className="text-brandSecondary font-bold text-lg rounded-none"
            onClick={closeModal}
            aria-label="Close modal"
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="demo-icon icon-close text-brandBlack text-[14px] "
            ></Text>
          </Button>
        </DialogHeader>
        <DialogBody className="px-6 py-4 max-h-[325px] custom-scroll">
          {selectedList.map((item: any, index: any) => (
            <React.Fragment key={item.list_name + index}>
              <Text as="span" className="flex items-center justify-between">
                <Text as="label" className="flex items-center text-[14px]">
                  <Text as="span"> {item?.title}</Text>
                </Text>
              </Text>
              {index < selectedList.length - 1 && (
                <Separator
                  orientation="horizontal"
                  className="bg-grey250 !h-[2px] my-4"
                />
              )}
            </React.Fragment>
          ))}
        </DialogBody>
        <DialogFooter className="border-grey250 border-t-2 p-6">
          <Box as="div" className="flex w-full justify-end gap-2">
            <Button
              variant="primary"
              className="border-0 bg-transparent text-[#003D2A] underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-sm md:text-base "
              onClick={closeModal}
              aria-label="Close modal"
            >
              {aemModalData?.cancel ?? recipeModalData[0]?.cancel}
              {/* Cancel */}
            </Button>
            <Box as="div" className="flex ">
              <Button
                variant="primary"
                className="text-[14px] font-normal"
                onClick={deleteRecipeFun}
              >
                {aemModalData?.sureMessage ?? recipeModalData[0]?.sureMessage}
                {/* Yes, I&apos;m sure */}
              </Button>
            </Box>
          </Box>
        </DialogFooter>
      </Dialog>
    </>
  );
};

export default DeleteRecipe;
