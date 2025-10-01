import React from "react";
import DeleteManageList from "../products/_components/managelist/DeleteList";
import RenameManageList from "../products/_components/managelist/RenameList";
import DuplicateManageList from "../products/_components/managelist/DuplicateList";
import ShareManageList from "../products/_components/managelist/ShareList";
import PrintList from "../products/_components/managelist/PrintList";

const modalComponents: Record<string, React.ElementType> = {
  delete: DeleteManageList,
  rename: RenameManageList,
  duplicate: DuplicateManageList,
  share: ShareManageList,
  print: PrintList,
};

interface ManageListModalsProps {
  openModalType: { status: boolean; type: string };
  shoppingList: any;
  managementListData?: any;
  userLoggedIn: boolean | null;
  Uid: string | null;
  sortedListing: any;
  filterName?: any;
}

const ManageListModals: React.FC<ManageListModalsProps> = ({
  openModalType,
  shoppingList,
  managementListData,
  userLoggedIn,
  Uid,
  sortedListing,
  filterName,
}) => {
  if (!openModalType.status || !modalComponents[openModalType.type]) return null;

  const SelectedModal = modalComponents[openModalType.type];
  return (
    <SelectedModal
      onStatusChange={openModalType}
      name={shoppingList?.listName}
      listID={shoppingList?.listId}
      loggedInStatus={userLoggedIn}
      updatedDate={["delete", "duplicate"].includes(openModalType.type)
        ? (shoppingList?.updatedAt ?? new Date())
        : undefined}
      userID={openModalType.type === "duplicate" || openModalType.type === "rename" ? Uid : undefined}
      products={["share", "print"].includes(openModalType.type) ? sortedListing : undefined}
      custom={["share", "print"].includes(openModalType.type) ? shoppingList?.shoppingListProducts.custom : undefined}
      filterType={undefined}
      shoppingList={["share", "print"].includes(openModalType.type) ? shoppingList : undefined}
      listName={shoppingList?.listName}
    />
  );
};

export default ManageListModals;
