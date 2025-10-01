import React, { useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Text,
  Button,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  Box,
  Checkbox,
  Radio,
} from "@dxp-feed/ui";
import OfferCard from "@/components/OfferCard";
import ImageWrapper from "@/components/ImageWrapper";
import { Product } from "@/utils/types/product";
import { useAppDispatch, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { moveShopListItems } from "@/utils/redux/shoppingList/actions";
import { useGigya } from "@dxp-feed/gigya";

const MoveItemsModal = ({
  modalHeading,
  isOpen,
  onClose,
  buttonText,
  customList = [],
  listOfProducts,
  prodSelectedItems,
  moveItemToastObject,
  isMoveToastStatus
}: any) => {
  const [showFirstDialog, setShowFirstDialog] = useState(true);
  const [showSecondDialog, setShowSecondDialog] = useState(false);
  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice);

  const customTotalQuantity = customList?.reduce(
    (sum: number, item: { quantity: number }) => sum + item?.quantity,
    0
  );

  const handleOpenSecondDialog = () => {
    setShowFirstDialog(false);
    setShowSecondDialog(true);
  };

  const handleBackToFirst = () => {
    setShowSecondDialog(false);
    setShowFirstDialog(true);
  };

  const handleCloseAll = () => {
    setSelectedItems([]);
    setShowFirstDialog(true);
    setShowSecondDialog(false);
    onClose();
  };
  

  interface moveItem {
    id: string;
    category_id: string;
    item_id: string;
    type: "Product" | "Custom";
    quantity: number;
    meta: null | { name: string };
    is_favourite: number;
    is_shopped: number;
    is_deleted: number;
    createdAt: string;
    updatedAt: string;
  }

  const [selectedItems, setSelectedItems] = useState<moveItem[]>([]);
  const [selectedList,setSelectedList] = useState<string>("");
  const dispatch = useAppDispatch();
  const { loggedIn: userLoggedIn, uid: Uid } = useAppSelector(
    (state) => state.gigyaslice
  );
  const { gigya } = useGigya();

  const handleCheckboxChange = (itemId: string, type: string) => {
    const customItems = shoppingList?.shoppingListProducts?.custom || [];
    const productItems = shoppingList?.shoppingListProducts?.products || [];

    let moveItem;

    if (type === "Custom") {
      moveItem = customItems.find((item: moveItem) => item.id === itemId);
    } else if (type === "Product") {
      moveItem = productItems.find((item: moveItem) => item.item_id === itemId);
    }


    if (!moveItem) return;

    setSelectedItems((prev) =>
      prev.some((item) =>
        type === "Custom" ? item.id === itemId : item.item_id === itemId
      )
        ? prev.filter((item) =>
            type === "Custom" ? item.id !== itemId : item.item_id !== itemId
          )
        : [...prev, moveItem]
    );
  };

  const onCloseModal = () => {
    setSelectedItems([]);
    onClose();
  };

  const handleMoveItems = async ()=>{
    const data = {
      userToken:"",
      categoryId:selectedList,
      items:selectedItems

    }

    if (userLoggedIn) {
      const userResponse: { id_token: string } = await new Promise(
        (resolve, reject) => {
          gigya.accounts.getAccountInfo({
            callback: (userResponse: any) => {
              if (userResponse.error) {
                reject(
                  new Error(
                    userResponse.errorMessage || "Failed to fetch account info"
                  )
                );
              } else {
                resolve(userResponse);
              }
            },
          });
        }
      );
      if (userResponse.id_token) {
        data.userToken = userResponse.id_token;
        const result = await dispatch(moveShopListItems(data));
        if (result) {
          moveItemToastObject(
            {
              message:result?.payload?.message,
              type:result?.type
            }
          )
          isMoveToastStatus(true)
        }
      }
    }

  }

  return (
    <>
      {/* First Dialog */}
      <Dialog
        isOpen={isOpen && showFirstDialog}
        onClose={onCloseModal}
        className="rounded-none md:rounded-lg px-0 pt-4 pb-0 max-w-full md:max-w-[756px] max-h-[650px] md:max-h-[745px]"
        positionClass="popup1 px-0 md:px-5 items-end md:items-center"
      >
        <DialogHeader className="items-start px-4 3xs:px-6 border-0">
          <Text as="h2" className="text-base font-bold text-brandBlack pr-4">
            {modalHeading}
          </Text>
          <Button
            className="text-grey950 font-bold text-lg rounded-none min-w-6 justify-end"
            onClick={onCloseModal}
            aria-label="Close modal"
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="icon-close text-grey950 text-[14px]"
            ></Text>
          </Button>
        </DialogHeader>

        <DialogBody className="py-0 px-1">
          <Box className="max-h-[534px] md:max-h-[562px] overflow-y-scroll overflow-x-hidden pb-2 px-3 3xs:px-5">
            <Accordion defaultActiveKey="customList" multiplePanelOpen={false}>
              <AccordionItem
                id="customList"
                className='[&[data-open="true"]]:border-b-0'
              >
                <AccordionHeader
                  id="customList"
                  className="font-extrabold text-base !px-0 !py-3 [&_.icon-down-arrow]:text-brandSecondary [&_span]:leading-[30px] [&>span:first-child]:w-full [&>span:last-child]:w-auto [&_span]:flex [&_span]:justify-between"
                >
                  <Text as="span">Custom List Items</Text>
                  <Text as="span" className="text-[14px] font-normal">
                    {customTotalQuantity} item
                    {customTotalQuantity > 1 ? "s" : ""}
                  </Text>
                </AccordionHeader>
                <AccordionPanel
                  id="customList"
                  className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:border-t [&>div]:border-grey250 text-[14px]"
                >
                  <Text as="ul">
                    {customList.map((item: any) => (
                      <Text
                        key={item.itemId}
                        as="li"
                        className="!py-[21.5px] border-b border-grey250"
                      >
                        <label
                          htmlFor={`checkbox-${item.itemId}`}
                          className="flex items-center"
                        >
                          <Box className="flex items-center min-w-[48px] justify-center">
                            <Checkbox
                              checked={selectedItems.some(
                                (moveItem) => moveItem.id === item.id
                              )}
                              onChange={() =>
                                handleCheckboxChange(item.id, "Custom")
                              }
                              id={`checkbox-${item.itemId}`}
                            />
                          </Box>
                          <Text
                            as="div"
                            className="text-body text-brandBlack cursor-pointer break-all"
                          >
                            {item.meta && JSON.parse(item.meta).name}
                          </Text>
                        </label>
                      </Text>
                    ))}
                  </Text>
                </AccordionPanel>
              </AccordionItem>
            </Accordion>

            <Accordion
              defaultActiveKey="categoryList"
              multiplePanelOpen={false}
            >
              {Object.entries(listOfProducts).map(
                ([categoryName, products], index) => {
                  const productList = products as Product[];

                  return (
                    <AccordionItem id={`category-${index}`} key={index}>
                      <AccordionHeader
                        id={`category-${index}`}
                        className="font-extrabold text-base !px-0 !py-3 [&_.icon-down-arrow]:text-brandSecondary [&_span]:leading-[30px] [&>span:first-child]:w-full [&>span:last-child]:w-auto [&_span]:flex [&_span]:justify-between"
                      >
                        <Text as="span">{categoryName}</Text>
                        <Text as="span" className="text-[14px] font-normal">
                          {productList.length} items
                        </Text>
                      </AccordionHeader>

                      <AccordionPanel
                        id={`category-${index}`}
                        className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:border-t [&>div]:border-grey250 text-[14px]"
                      >
                        <Box className="py-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                          {productList.map((item, idx) => (
                            <OfferCard
                              key={item?.objectID || idx}
                              item={item}
                              isShopped={true}
                              checked={false}
                              clickedFrom="moveItemPage"
                              onCheckboxClick={() => {
                                handleCheckboxChange(
                                  item?.objectID,
                                  "Product"
                                );
                              }}
                              showAddToCartButton={false}
                              showFavoriteButton={false}
                            />
                          ))}
                        </Box>
                      </AccordionPanel>
                    </AccordionItem>
                  );
                }
              )}
            </Accordion>
          </Box>
        </DialogBody>

        <DialogFooter className="border-0 py-4 px-4 3xs:px-6 shadow-[0_0_4px_0_rgba(0,0,0,0.25)]">
          <Button
            onClick={onCloseModal}
            className="text-[14px] text-brandSecondary font-bold underline rounded-none"
            variant="icon"
            size="none"
          >
            Cancel
          </Button>
         <Button
            onClick={handleOpenSecondDialog}
            className="text-[14px] px-3 3xs:px-6 ml-5"
            aria-label="Click here for confirmation"
            disabled={selectedItems?.length<=0}
          >
            {buttonText}
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Second Dialog */}
      <Dialog
        isOpen={isOpen && showSecondDialog}
        onClose={handleCloseAll}
        className="rounded-none md:rounded-lg px-0 pt-4 pb-0 max-w-full md:max-w-[756px] max-h-[577px]"
        positionClass="popup2 px-0 md:px-5 items-end md:items-center"
      >
        <DialogHeader className="items-start px-4 3xs:px-6 border-0">
          <Text as="h2" className="text-base font-bold text-brandBlack pr-4">
            Move to List
          </Text>
          <Button
            className="text-grey950 font-bold text-lg rounded-none min-w-6 justify-end"
            onClick={handleCloseAll}
            aria-label="Close modal"
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="icon-close text-grey950 text-[14px]"
            ></Text>
          </Button>
        </DialogHeader>
        <DialogBody className="py-0 px-1">
          <Box className="max-h-[461px] overflow-y-scroll overflow-x-hidden pb-2 px-3 3xs:px-5 pt-4">
            <Text as="ul">
              {prodSelectedItems.map((item: any, index: any) => (
                <Text as="li" className="mb-2" key={item.id || index}>
                  <label
                    className="flex items-center relative"
                    htmlFor={`moveItem${index}`}
                  >
                    <Box
                      as="div"
                      className="w-12 h-12 min-w-12 flex items-center justify-center absolute"
                    >
                      <Radio
                        name="moveItems"
                        id={`moveItem${index}`}
                        value={item?.id}
                        aria-labelledby={`label-moveItem${index}`}
                        onChange={() => setSelectedList(item?.id)}
                        className="h-[20px] w-[20px] after:w-[10px] after:h-[10px] before:border-grey900 checked:before:border-grey900 checked:after:bg-grey900"
                      />
                    </Box>
                    <Box
                      as="div"
                      className="pl-12 w-full"
                      id={`label-moveItem${index}`}
                    >
                      <Box
                        as="div"
                        className="shadow-[0_0_4px_0_rgba(0,0,0,0.25)] flex justify-start items-center px-2 py-[15px] w-full rounded-xl"
                      >
                        <Box
                          as="div"
                          className="w-[94px] min-w-[94px] h-[66px] flex justify-center items-center"
                        >
                          <ImageWrapper
                            src="/assets/products/grocery.png"
                            alt="error"
                            height={54}
                            width={54}
                          />
                        </Box>
                        <Box as="div" className="ml-2">
                          <Text as="h4" className="text-base font-bold">
                            {item.name}
                          </Text>
                          <Text as="p" className="text-body mt-1">
                            Last updated{" "}
                            {new Date(item.updatedAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </Text>
                        </Box>
                      </Box>
                    </Box>
                  </label>
                </Text>
              ))}
            </Text>
          </Box>
        </DialogBody>
        <DialogFooter className="border-0 py-4 px-4 3xs:px-6 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] flex justify-between">
          <Button
            onClick={handleBackToFirst}
            className="text-[14px] text-brandBlack px-3 3xs:px-4"
            variant="outline"
          >
            Back to Selection
          </Button>
          <Box>
            <Button
              onClick={handleCloseAll}
              className="text-[14px] text-brandSecondary font-bold underline rounded-none"
              variant="icon"
              size="none"
            >
              Cancel
            </Button>
            <Button
              onClick={()=>{
                handleCloseAll()
                handleMoveItems()
              }}
              className="text-[14px] px-3 3xs:px-6 h-[40px] ml-3 3xs:ml-5"
            >
              Move
            </Button>
          </Box>
        </DialogFooter>
      </Dialog>
    </>
  );
};

export default MoveItemsModal;
