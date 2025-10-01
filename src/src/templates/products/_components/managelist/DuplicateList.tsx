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
import { duplicateProductCategories } from "@/utils/redux/manageList/actions";
import { duplicateManageList } from "@/utils/redux/manageList";
import { formatDate, listSlug } from "@/helpers/shoppingListHelper";
import { useRouter } from "next/navigation";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

const DuplicateManageList = ({
  onStatusChange,
  name,
  listID,
  loggedInStatus,
  updatedDate,
  userID,
  redirectList = true,
  storeId,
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
  const [error, setError] = useState("");

  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );
  const listNameExists = managementListData?.itemsList?.find(
    (item: any) =>
      item.name.toLowerCase() == `Copy of ${name}`.trim().toLowerCase()
  );

  useEffect(() => {
    if (onStatusChange.status) {
      setError("");
      setIsButtonClicked(false);
      openModal();
    }
  }, [onStatusChange.status]);

  const gigyaToken = useGigyaAccountInfo();

  // const { shoppingListAemData }: any = useAppSelector(
  //   (state) => state?.getShoppingListDataSlice
  // );

  const shoppingListAemData = disclaimerData?.data?.shoppingListModelList;
  const duplicateManagementList = async (id: number) => {
    let slug = "";
    try {
      setIsButtonClicked(true);

      if (!listNameExists?.name) {
        const data = {
          id,
          name: `Copy of ${name}`,
          userToken: "",
           storeId
        };
        if (loggedInStatus) {
          const response = await gigyaToken();

          if (response.idToken) {
            data.userToken = response.idToken;
            const apiResponse: Record<string, any> = await dispatch(
              duplicateProductCategories(data)
            );
            if (
              redirectList &&
              apiResponse &&
              apiResponse.type == "duplicate_managelist/fulfilled"
            ) {
              slug = listSlug(
                `${encodeURIComponent(apiResponse?.payload?.data?.name)}_${apiResponse?.payload?.data?.id}`
              );
            }
            if (redirectList) {
              router.push(`/manage-list/${slug}`);
            }
          } else {
            console.log("No ID token found");
          }
        } else {
          dispatch(
            duplicateManageList({
              ...data,
              id: Date.now().toString(),
              updated_at: new Date(),
            })
          );
        }
      } else {
        setError("Copy of this list is aleady exist.");
      }
    } catch (err: any) {
      console.log("Error", err);
    } finally {
      if (!listNameExists) {
        onStatusChange.status = false;
        closeModal();
        setIsButtonClicked(false);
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
        <Text as="h2" className="text-base font-bold text-brandBlack pr-4">
          {shoppingListAemData?.items?.[0]?.duplicateListPrompt ||
            "Duplicate this shopping list?"}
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
          {name?.length > 50 ? `${name.slice(0, 50)}...` : name}
        </Text>
        <Text as="p" className="text-body text-brandBlack mt-2">
          {shoppingListAemData?.items?.[0]?.lastUpdatedLabel || "Last updated"}{" "}
          {formatDate(updatedDate)}
        </Text>
        {isButtonClicked && listNameExists?.name && (
          <p className="text-red-500 text-sm">{error}</p>
        )}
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
          onClick={() => duplicateManagementList(Number(listID))}
          className="w-auto h-[40px] !text-body text-brandWhite font-normal !px-[25.5px] !rounded-[100px] flex-auto sm:flex-none"
          aria-label="Click here to duplicate the list"
          disabled={isButtonClicked}
        >
          {shoppingListAemData?.items?.[0]?.duplicateLabel || "Duplicate"}
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default DuplicateManageList;
