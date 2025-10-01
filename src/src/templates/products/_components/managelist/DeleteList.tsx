"use client";
import React from "react";
import {
  Text,
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { deleteProductCategories } from "@/utils/redux/manageList/actions";
import { deleteManageList } from "@/utils/redux/manageList";
import { resetShoppingList } from "@/utils/redux/shoppingList";
import { useRouter } from "next/navigation";
import { formatDate } from "@/helpers/shoppingListHelper";
import { resetCartProductList } from "@/utils/redux/cartProduct";
import { useGigya } from "@dxp-feed/gigya";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { deleteOffersFromList } from "@/services/mulesoft";

const DeleteManageList = ({
  onStatusChange,
  name,
  listID,
  loggedInStatus,
  updatedDate,
  reloadList = false,
  disclaimerData
}: any) => {
  const [isModalOpen, setIsModalOpen] = useState(onStatusChange.status);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    onStatusChange.status = false;
    setIsModalOpen(false);
  };
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isButtonClicked, setIsButtonClicked] = useState(false);

  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );

  const activeList = managementListData?.itemsList?.filter(
    (item: { is_active: number }) => item.is_active === 1
  );
  const gigyaToken = useGigyaAccountInfo();

  // const { shoppingListAemData }: any = useAppSelector(
  //   (state) => state?.getShoppingListDataSlice
  // );

  const shoppingListAemData = disclaimerData?.data?.shoppingListModelList;

  useEffect(() => {
    if (onStatusChange.status) {
      openModal();
    }
  }, [onStatusChange.status]);
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const deleteManagementList = async (id: number) => {
    // try {
    //   setIsButtonClicked(true)
    //   sendSalesforceInteraction({
    //     name: "listDeleted",
    //     banner: process?.env?.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
    //     isAnonymous: Uid ? 0 :  1,
    //     gigyaUid: Uid,
    //     listName: name,
    //     screenName: window.location.href,
    //     screenClass: document.title,
    //     utmSource: getUTMParameter("utm_source"),
    //     utmMedium: getUTMParameter("utm_medium"),
    //     utmCampaign: getUTMParameter("utm_campaign"),
    //   });
    //   if (loggedInStatus) {
    //     if (isLoaded && gigya) {
    //       gigya.accounts.getAccountInfo({
    //         callback: async (response: any) => {
    //           if (response.id_token) {
    //             console.log('reessss', response)
    //             const data = {
    //               id,
    //               userToken:  response.id_token
    //             };
    //             await dispatch(deleteProductCategories(data));

    //           }
    //         }
    //       })
    //     }
    //   } else {
    //     dispatch(deleteManageList(id));
    //   }
    // } catch (err: any) {
    //   console.log("error", err);
    // }finally {
    //   console.log('aaaa')
    //   onStatusChange.status = false;
    //   closeModal();
    //   dispatch(resetShoppingList())
    //   dispatch(resetCartProductList());
    //   setIsButtonClicked(false)
    //   if (typeof window !== 'undefined' && reloadList && loggedInStatus ) {
    //     window.location.reload();
    //   }else {
    //     router.push("/manage-list");
    //   }
    // }

    try {
      setIsButtonClicked(true);
      sendSalesforceInteraction({
        name: "listDeleted",
        banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
        isAnonymous: Uid ? 0 : 1,
        gigyaUid: Uid,
        listName: name,
        screenName: document.title, //window.location.href,
        screenClass: window.location.href, //document.title,
        utmSource: getUTMParameter("utm_source"),
        utmMedium: getUTMParameter("utm_medium"),
        utmCampaign: getUTMParameter("utm_campaign"),
      });

      if (loggedInStatus) {
        const response = await gigyaToken();

        if (response.idToken) {
          const data = {
            id,
            userToken: response.idToken,
          };
          await dispatch(deleteProductCategories(data));
          const listData = managementListData?.itemsList.filter((itm: any) => itm.name !== "Favourites")

          if (listData?.length === 1) {
            await deleteOffersFromList({
              bulk: true, token: response.idToken
            })
          }
        } else {
          console.log("No ID token found");
        }
      } else {
        dispatch(deleteManageList(id));
      }
    } catch (err) {
      console.error("Error deleting list:", err);
      // Optionally show a user-friendly error message
      alert("Failed to delete the list. Please try again.");
    } finally {
      dispatch(resetShoppingList());
      if (!loggedInStatus) {
        dispatch(resetCartProductList());
      }
      setIsButtonClicked(false); // Reset loading state

      if (
        typeof window !== "undefined" &&
        reloadList &&
        loggedInStatus &&
        activeList?.[0]?.id == id
      ) {
        window.location.reload();
      } else {
        console.log(" loggin checking");
        router.push("/manage-list");
        onStatusChange.status = false;
        closeModal();
        document.body.style.touchAction = "";
      }
    }
  };
  return (
    <Dialog
      isOpen={isModalOpen}
      onClose={closeModal}
      className="px-0 py-4 max-w-[432px] md:max-w-[464px]"
      positionClass="px-5"
    >
      <DialogHeader className="items-start pb-4 px-6 border-0">
        <Text
          as="h2"
          className="text-base font-bold text-brandBlack pr-4 max-w-[300px]"
        >
          {shoppingListAemData?.items?.[0]?.deleteListPrompt ||
            "Are you sure you want to delete the following shopping list?"}
        </Text>
        <Button
          className="text-grey950 font-bold text-lg rounded-none min-w-6 justify-end"
          onClick={closeModal}
          aria-label="Close modal"
          variant="icon"
          size="none"
        >
          <Text
            as="span"
            className="icon-close text-grey950 text-[14px] w-[24px] h-[24px]"
          ></Text>
        </Button>
      </DialogHeader>
      <DialogBody className="py-0 px-6">
        <Text
          as="h2"
          className="text-xl font-sans font-extraBold text-brandBlack break-words"
        >
          {name && name?.length > 50 ? `${name.slice(0, 50)}...` : name}
        </Text>
        <Text as="p" className="text-body text-brandBlack mt-2">
          {shoppingListAemData?.items?.[0]?.lastUpdatedLabel || "Last updated"}{" "}
          {formatDate(updatedDate)}
        </Text>
      </DialogBody>
      <DialogFooter className="border-0 pt-4 px-6">
        <Button
          className="text-body text-brandSecondary font-bold underline mr-5 rounded-none"
          onClick={closeModal}
          aria-label="Click here to cancel"
          variant="icon"
          size="none"
        >
          {shoppingListAemData?.items?.[0]?.cancelLabel || "Cancel"}
        </Button>
        <Button
          onClick={() => deleteManagementList(Number(listID))}
          className="w-auto h-[40px] !text-body text-brandWhite font-normal !px-[23px] !rounded-[100px] flex-auto sm:flex-none"
          aria-label="Click here for confirmation"
          disabled={isButtonClicked}
        >
          {shoppingListAemData?.items?.[0]?.confirmationLabel ||
            "Yes, I'm sure"}
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default DeleteManageList;
