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
import {
  getRecipeListAction,
  mergeRecipeListsAction,
} from "@/utils/redux/recipes/addtolistSlice/actions";
import { Box } from "@dxp-feed/ui/Box";
import { Input } from "@dxp-feed/ui/Input";
import useValidation from "../common/validation";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useNetwork from "../common/commonRecipeFunctions/useNetwork";
import { useGigyaToken } from "../common/commonRecipeFunctions/getGigyaToken";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { setModifiedRecipeList, setOriginalRecipeList } from "@/utils/redux/recipes/addtolistSlice";
import { mealPlanDefautMessage, recipeModalData } from "@/utils/aemDefaultData";

const MergeRecipeLists = ({
  selectedList,
  resetTheSelectedList,
  aemRecipeModelData,
}: {
  selectedList: any;
  resetTheSelectedList: any;
  aemRecipeModelData?: any;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recipeListName, setRecipeListName] = useState("");
  const [validationError, setValidationError] = useState({
    error: "",
    isExist: false,
  });
  const dispatch = useAppDispatch();
  const { getAccountInfo, resetLoginParams } = useGigyaToken();
  const gigyaToken = useGigyaAccountInfo();
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { modifiedRecipeList, originalRecipeList } = useAppSelector((state) => state.RecipeToList);
  const isOnline = useNetwork();
  const { validateInput, valueWithoutInitalSpace } = useValidation();

  const openModal = () => {
    if (selectedList.length > 1) {
      setIsModalOpen(true);
    }
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setValidationError({
      error: "",
      isExist: false,
    });
    setRecipeListName("");
  };

  const mergeRecipListsFun = async () => {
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
    const recipe_list = selectedList?.map((item: any) => item.id);
    const { idToken: token } = await gigyaToken();
    const result = await dispatch(
      mergeRecipeListsAction({
        recipe_list: recipe_list,
        list_name: recipeListName,
        token,
      })
    );
    if (result?.payload?.status == 401) {
      resetLoginParams();
      return;
    }
    if (result.payload && result.payload.status == 409) {
      setValidationError({
        error: MESSAGE?.LIST_NAME_EXIST ?? mealPlanDefautMessage[0]?.listNameExist,
        isExist: false,
      });
    } else {
      dispatch(
        setToastMessage({
          message: MESSAGE?.MERGE_SUCCESSFULL ?? mealPlanDefautMessage[0]?.recipeListMerge,
          status: "",
        })
      );
      //---- Need refactor -----
      const combinedRecipes = modifiedRecipeList
        .filter((list) => recipe_list.includes(list.id))
        .flatMap((list) => list.recipes);

      const uniqueRecipes = Array.from(
        new Map(combinedRecipes.map((item) => [item.objectID, item])).values()
      );
      const updatedRecipeList = [
        ...modifiedRecipeList.filter((list) => !recipe_list.includes(list.id)),
        {
          id: result.payload?.id,
          list_name: recipeListName,
          created_at: result.payload?.created_at,
          recipes: uniqueRecipes,
        },
      ];

      const combinedOriginalRecipes = originalRecipeList
        .filter((list) => recipe_list.includes(list.id))
        .flatMap((list) => list.recipes);

      const uniqueOriginalRecipes = Array.from(
        new Map(
          combinedOriginalRecipes.map((item) => [item.objectID, item])
        ).values()
      );
      const updatedOriginalRecipeList = [
        ...originalRecipeList.filter((list) => !recipe_list.includes(list.id)),
        {
          id: result.payload?.id,
          list_name: recipeListName,
          created_at: result.payload?.created_at,
          recipes: uniqueOriginalRecipes,
        },
      ];

      dispatch(setModifiedRecipeList(updatedRecipeList));
      dispatch(setOriginalRecipeList(updatedOriginalRecipeList));
      // ------------
      setIsModalOpen(false);
      resetTheSelectedList();
    }
    setRecipeListName("");
    const resultList = await dispatch(getRecipeListAction({ token }));
    if (resultList?.payload?.status == 401) {
      resetLoginParams();
      return;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      value,
      error: { regError, initialSpaceError },
    } = valueWithoutInitalSpace(e.target.value);
    setRecipeListName(value);
    const error = validateInput(value, regError, initialSpaceError);
    setValidationError({ error, isExist: false });
  };
  return (
    <>
      {/* Button to open modal */}
      <Button
        disabled={selectedList.length <= 1}
        variant={selectedList.length <= 1 ? "primary" : "outline"}
        onClick={openModal}
        aria-label={`${aemModalData?.merge ?? recipeModalData[0]?.merge}
        ${selectedList.length > 1 && ` (${selectedList.length})`}`}
        className={`gap-3 flex flex-row 3xs:flex-col md:flex-row text-[14px] font-normal text-brandBlack h-auto md:h-10 group flex-1 md:flex-none rounded-[8px]  md:rounded-full ${selectedList.length <= 1 ? "" : "hover:text-brandWhite"}`}
      >
        <Text
          as="span"
          className={`RecipesList-icon icon-merge text-[20px] w-6 h-6 text-brandSecondary flex items-center justify-center   ${selectedList.length <= 1 ? "" : "group-hover:text-brandWhite group-focus:text-brandWhite"}`}
        ></Text>
        {aemModalData?.merge ?? recipeModalData[0]?.merge}
        {selectedList.length > 1 && ` (${selectedList.length})`}
      </Button>

      <Dialog
        isOpen={isModalOpen}
        onClose={closeModal}
        className="max-w-[90%] md:max-w-[432px] p-0 "
      >
        <DialogHeader className="border-grey250 border-b-2 p-4 ">
          <Box as="div" className="relative flex items-start">
            <Box as="div" className="flex flex-col">
              <Text as="h2" className="font-bold mb-2">
                {aemRecipeModelData?.mergeTitle}
                {/* Are you sure to Merge these recipe list?{""} */}
              </Text>
              <label htmlFor="Type here" className="sr-only">
                {aemRecipeModelData?.placeholderText}
              </label>
              <Input
                id="Type here"
                type="text"
                autoComplete="off"
                value={recipeListName}
                onChange={handleInputChange}
                className="w-full border-grey350 rounded py-1 px-2 min-w-[170px] max-w-[170px] min-h-[40px] text-brandBlack placeholder-grey900 placeholder:font-normal placeholder:italic placeholder:text-[16px]"
                placeholder={`${aemRecipeModelData?.placeholderText}...`}
              />
              {validationError && (
                <Text
                  role="alert"
                  aria-live="assertive"
                  className="text-[12px] pt-[2px] text-red300 min-w-[170px] max-w-[170px]"
                >
                  {validationError.error}
                </Text>
              )}
            </Box>
          </Box>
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
                <Text as="span" className="flex items-center text-[14px]">
                  <Text as="span">
                    {item?.list_name} {`(${item.recipes.length})`}
                  </Text>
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
        <DialogFooter className="border-grey250 border-t-2 p-4">
          <Box as="div" className="flex w-full justify-end gap-2">
            <Button
              variant="primary"
              className="border-0 bg-transparent text-[#003D2A] underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-sm md:text-base "
              onClick={closeModal}
              aria-label={aemRecipeModelData?.cancel}
            >
              {aemRecipeModelData?.cancel}
              {/* Cancel */}
            </Button>
            <Box as="div" className="flex ">
              <Button
                variant="primary"
                className="text-[14px] font-normal"
                onClick={mergeRecipListsFun}
                aria-label={aemRecipeModelData?.sureMessage}
                disabled={!!validationError.error || !recipeListName}
              >
                {aemRecipeModelData?.sureMessage}
                {/* {" Yes, I'm sure "} */}
              </Button>
            </Box>
          </Box>
        </DialogFooter>
      </Dialog>
    </>
  );
};

export default MergeRecipeLists;
