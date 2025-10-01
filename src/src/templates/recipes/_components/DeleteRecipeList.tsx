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
import { deleteRecipeListsAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import { Box } from "@dxp-feed/ui/Box";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useNetwork from "../common/commonRecipeFunctions/useNetwork";
import { useGigyaToken } from "../common/commonRecipeFunctions/getGigyaToken";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import {
  setModifiedRecipeList,
  setOriginalRecipeList,
} from "@/utils/redux/recipes/addtolistSlice";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { mealPlanDefautMessage, recipeModalData } from "@/utils/aemDefaultData";

const DeleteRecipeList = ({
  selectedList,
  resetTheSelectedList,
  showCount = true,
  disable = false,
}: {
  selectedList: any;
  resetTheSelectedList: any;
  showCount?: any;
  disable?: any;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useAppDispatch();
  const isOnline = useNetwork();
  const { resetLoginParams } = useGigyaToken();
  const gigyaToken = useGigyaAccountInfo();
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const { modifiedRecipeList, originalRecipeList } = useAppSelector(
    (state) => state.RecipeToList
  );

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
    const toBeDeletedList = selectedList?.map((item: any) => item.id);
    const { idToken: token } = await gigyaToken();
    const payload = {
      toBeDeletedList,
      token,
    };
    const result = await dispatch(deleteRecipeListsAction(payload));
    if (result?.payload?.status == 200) {
      setIsModalOpen(false);
      resetTheSelectedList();
      // Need Refactor--
      const enrichedList = modifiedRecipeList.filter(
        (list) => !toBeDeletedList.includes(list.id)
      );
      const enrichedOriginalList = originalRecipeList.filter(
        (list) => !toBeDeletedList.includes(list.id)
      );
      dispatch(setModifiedRecipeList(enrichedList));
      dispatch(setOriginalRecipeList(enrichedOriginalList));
      // await setCache(`recipe_list:${Uid}`, enrichedList);
      //---------------
      dispatch(
        setToastMessage({
          message:
            MESSAGE?.RECIPE_LIST_DELETED ??
            mealPlanDefautMessage[0]?.recipeListDeleted,
          status: "",
        })
      );
      selectedList?.forEach((element: any) => {
        sendSalesforceInteraction({
          name: "listDeleted",
          banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
          isAnonymous: Uid ? 0 : 1,
          gigyaUid: Uid,
          listName: element.list_name,
          screenName: document.title,
          screenClass: window.location.href,
          utmSource: getUTMParameter("utm_source"),
          utmMedium: getUTMParameter("utm_medium"),
          utmCampaign: getUTMParameter("utm_campaign"),
        });
      });
    } else if (result?.payload?.status == 401) {
      resetLoginParams();
      return;
    } else if (result?.payload?.status == 500) {
      setIsModalOpen(false);
      resetTheSelectedList();
      dispatch(
        setToastMessage({
          message: "Something went wrong",
          status: "",
        })
      );
    }
  };
  return (
    <>
      {/* Button to open modal */}
      <Button
        disabled={disable || !selectedList?.length}
        variant={!selectedList?.length ? "primary" : "outline"}
        onClick={openModal}
        aria-label="Delete"
        className={`gap-3 flex flex-row 3xs:flex-col md:flex-row text-[14px] font-normal text-brandBlack h-auto md:h-10 group flex-1 md:flex-none rounded-[8px] md:rounded-full ${showCount ? "" : "w-10 h-10 [&>span]:text-[18px] rounded-full"} `}
      >
        <Text
          as="span"
          className={`demo-icon icon-bin text-[20px] w-6 h-6 text-brandSecondary flex items-center justify-center ${!selectedList?.length ? "" : "group-hover:text-brandWhite group-focus:text-brandWhite"}`}
        ></Text>
        {showCount && (
          <>
            {aemModalData?.delete ?? recipeModalData[0]?.delete}
            {selectedList?.length > 0 && ` (${selectedList?.length})`}
          </>
        )}
      </Button>

      <Dialog
        isOpen={isModalOpen}
        onClose={closeModal}
        className="max-w-[90%] md:max-w-[432px] p-0 "
      >
        <DialogHeader className="border-grey250 border-b-2 p-4 gap-4">
          <Text as="h2" className="font-bold max-w-[182px]">
            {aemModalData?.deleteTitle ?? recipeModalData[0]?.deleteTitle}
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
          {selectedList?.map((item: any, index: any) => (
            <React.Fragment key={item.list_name + index}>
              <Text as="span" className="flex items-center justify-between">
                <Text as="span" className="flex items-center text-[14px]">
                  <Text as="span">
                    {item?.list_name} {`(${item?.recipes?.length})`}
                  </Text>
                </Text>
              </Text>
              {index < selectedList?.length - 1 && (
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
              className="border-0 bg-transparent text-[#003D2A] underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-[14px] font-bold "
              onClick={closeModal}
              aria-label="Close modal"
            >
              {aemModalData?.cancel ?? recipeModalData[0]?.cancel}
              {/* Cancel */}
            </Button>
            <Box as="div" className="flex ">
              <Button
                variant="primary"
                className="text-[14px] font-normal px-[22px] font-normal"
                aria-label={
                  aemModalData?.sureMessage ?? recipeModalData[0]?.sureMessage
                }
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

export default DeleteRecipeList;
