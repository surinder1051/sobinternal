"use client";
import React from "react";
import {
  Text,
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
} from "@dxp-feed/ui";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { renameProductCategories } from "@/utils/redux/manageList/actions";
import { renameMangementList } from "@/utils/redux/manageList";
import { useRouter } from "next/navigation";
import { listSlug } from "@/helpers/shoppingListHelper";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { updateListName } from "@/utils/redux/shoppingList";

const RenameManageList = ({
  onStatusChange,
  name,
  listID,
  loggedInStatus,
  userID,
  reloadList,
  disclaimerData
}: any) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(onStatusChange.status);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    onStatusChange.status = false;
    setIsModalOpen(false);
  };
  const [listName, setListName] = useState(name);
  const [isButtonClicked, setIsButtonClicked] = useState(false);
  const [error, setError] = useState(false);
  const [message, setmessage] = useState("");
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );
  const dispatch = useAppDispatch();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    const listNameExists = managementListData?.itemsList?.find(
      (item: any) => item.name == value.trim()
    );
    const wordCount = value.trim().length;
    const regex = /^[\p{L}\p{N}\s]*$/u;

    if (listNameExists) {
      setError(true);
      setmessage(
        "A list with the same name already exists! Please try a different name."
      );
    } else if (!regex.test(value.trim())) {
      setError(true);
      setmessage("Enter a valid input.");
    } else if (wordCount >= 50) {
      setError(true);
      setmessage("Character count should be less than 50 characters!");
    } else {
      setError(false);
    }

    setListName(value);
  };

  useEffect(() => {
    if (onStatusChange.status) {
      openModal();
    }
    setmessage("")
    setError(false)
  }, [onStatusChange.status]);

  const gigyaToken = useGigyaAccountInfo();

  // const { shoppingListAemData }: any = useAppSelector(
  //   (state) => state?.getShoppingListDataSlice
  // );
  const shoppingListAemData = disclaimerData?.data?.shoppingListModelList;


  const renameManagementList = async (id: number) => {
    try {
      setIsButtonClicked(true);
      const data = {
        id,
        name: listName,
        userToken: "",
      };
      if (loggedInStatus) {
        const response = await gigyaToken();

        if (response.idToken) {
          data.userToken = response.idToken;
          const result = await dispatch(renameProductCategories(data));
          if(result.type == "rename_managelist/fulfilled"){
            dispatch(updateListName(listName))
          }
        } else {
          console.log("No ID token found");
        }
      } else {
        dispatch(renameMangementList(data));
        dispatch(updateListName(listName))
      }
      // onStatusChange.status = false;
      // closeModal();
    } catch (err: any) {
      console.log("Error", err);
    } finally {
      onStatusChange.status = false;
      closeModal();
      // if (typeof window !== "undefined" && userID != "" && reloadList) {
      //   window.location.reload();
      // }
      setIsButtonClicked(false);
      document.body.style.touchAction = "";
      if (!reloadList) {
        const slug = listSlug(`${encodeURIComponent(listName)}_${id}`);
        router.replace(`/manage-list/${slug}`);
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
          <label htmlFor="renameListInput">
            {shoppingListAemData?.items?.[0]?.renameListPrompt ||
              "Rename this shopping list?"}
          </label>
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
        <Input
          id="renameListInput"
          name="renameListInput"
          defaultValue={name}
          onChange={handleInputChange}
          type="text"
          placeholder="Enter your list name"
          className="w-full h-14 border-grey350 rounded py-1 placeholder:text-brandBlack focus-visible:outline-brandBlack "
        />
        {error && <p className="text-red-500 text-sm">{message}</p>}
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
          onClick={() => renameManagementList(Number(listID))}
          className="w-auto h-[40px] !text-body text-brandWhite font-normal !px-[25.5px] !rounded-[100px] flex-auto sm:flex-none
          hover:disabled:text-brandWhite"
          aria-label="Click here to rename the list"
          disabled={
            name == listName?.trim() ||
            listName?.trim()?.length == 0 ||
            error ||
            isButtonClicked
          }
        >
          {shoppingListAemData?.items?.[0]?.renameLabel || "Rename"}
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default RenameManageList;
