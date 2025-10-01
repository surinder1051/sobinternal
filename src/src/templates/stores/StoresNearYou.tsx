import React, { RefObject, useState } from "react";
import { Box, Text, Row, Columns, Button } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import Link from "@/components/Link";
import Loader from "@/components/Loader";
import { getStoreStatus } from "@/helpers/storeLocatorHelper";
import { IListStores } from "@/utils/redux/storeLocator";
import StoreMapView from "@/templates/stores/StoresMapView";
import StoreUpdateDialog from "@/templates/stores/StoreUpdateDialog";
import { useUpdateStore } from "@/utils/hooks/useUpdateStore";

interface StoreProps {
  listStores: IListStores[];
  selectedStore: IListStores;
  scrollRef: RefObject<HTMLUListElement>;
  listLoading: boolean; // Initial listLoading state
  loading: boolean; // Scroll listLoading state
  handleStoreSelection: (storeNumber: number) => void;
}
const StoresNearYou: React.FC<StoreProps> = ({
  listStores,
  selectedStore,
  scrollRef,
  listLoading,
  loading,
  handleStoreSelection,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [storeToConfirm, setStoreToConfirm] = useState<IListStores | null>(
    null
  );
  const [confrimLoading, setConfrimLoading] = useState(false);
  // Use the custom hook to get the function that updates the store
  const { updateStoreIfAuthorized } = useUpdateStore();

  const openDialog = () => setIsOpen(true);
  const closeDialog = () => setIsOpen(false);

  const confirmStoreSelection = async () => {
    if (storeToConfirm) {
      setConfrimLoading(true);
      handleStoreSelection(storeToConfirm.storeNumber);
      await updateStoreIfAuthorized(storeToConfirm?.storeNumber);
      setConfrimLoading(false);
      closeDialog();
    }
  };

  const cancelStoreSelection = (): void => {
    setStoreToConfirm(null);
    closeDialog();
  };

  return (
    <>
      <SiteContainer className="pb-12">
        <Row>
          <Columns className="col-4 lgs:w-4/12 w-full lgs:order-1 order-2">
            <Box
              as="div"
              id="store_nearby_you"
              className="pt-4 lgs:p-6 lgs:pr-3 lgs:border-[1px] border-solid border-grey350 rounded-xl relative"
            >
              <Text as="h2" className="font-sans text-xl mb-3">
                Stores near you
              </Text>

              <ul
                className="custom-scroll  lgs:h-[672px] xs:h-[510px] 3xs:h-[525px] h-[640px] relative"
                ref={scrollRef}
              >
                {/* Show loader if loading */}
                {listLoading && (
                  <Box className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 right-0 flex justify-center items-center py-6 z-10">
                    <Loader className="h-10 w-10" />
                  </Box>
                )}

                {/* Show stores only if not loading and stores exist */}
                {!listLoading && listStores?.length > 0 ? (
                  listStores.map((item, index) => (
                    <li
                      key={`${item.storeNumber}-${index}`}
                      className={`py-4 px-6 relative rounded-sm ${
                        selectedStore?.storeNumber === item.storeNumber
                          ? "bg-grey100 px-6 !py-3 after:h-[1px] after:w-full after:absolute after:left-0 after:content after:bottom-[-16px] after:bg-grey300 after:last:hidden border-none my-4 first:!mt-0"
                          : ""
                      } border-b-[1px] px-0 border-solid border-grey300 last:border-none`}
                    >
                      <Box as="div" className="">
                        {selectedStore?.storeNumber === item.storeNumber && (
                          <Text
                            as="span"
                            className="rounded-[4px] bg-brandSecondary py-[2px] px-2 text-body font-semibold mb-2 text-brandWhite inline-block"
                          >
                            Selected Store
                          </Text>
                        )}
                        <Text
                          as="p"
                          className="text-brandBlack font-semibold mb-2"
                        >
                          {item?.locationName}
                        </Text>
                        <Text as="p" className="text-brandBlack text-body mb-2">
                          {[
                            item.address?.address1,
                            item.address?.address2,
                            item.address?.intersection,
                            item.address?.city,
                            item.address?.province,
                            item.address?.postalCode,
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        </Text>

                        <Text as="p" className="text-brandBlack text-body mb-2">
                          {item?.hours?.is24Hours
                            ? "Open today"
                            : getStoreStatus(
                                item?.hours?.storeHours,
                                item?.address?.province
                              )}
                        </Text>
                        <Box
                          as="div"
                          className="flex justify-between items-center lgs:gap-[10px] lgs:flex-wrap 3xs:flex-nowrap 3xs:gap-0 !gap-[10px] !flex-wrap"
                        >
                          <Link
                            href={`/stores/${item?.slug}`}
                            className="text-brandSecondary font-semibold underline hover:no-underline text-body"
                          >
                            View store details
                          </Link>
                          {item.storeNumber !== selectedStore?.storeNumber && (
                            <Button
                              className="hover:text-brandBlack !px-6 !py-2 !font-normal !text-body"
                              variant="primary"
                              rounded="full"
                              onClick={() => {
                                setStoreToConfirm(item);
                                openDialog();
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  setStoreToConfirm(item);
                                  openDialog();
                                }
                              }}
                              aria-label="Select this store"
                            >
                              Select this store
                            </Button>
                          )}
                        </Box>
                      </Box>
                    </li>
                  ))
                ) : !listLoading ? (
                  // Show "No store found" only if not loading and no stores
                  <h3 className="py-4 text-center text-brandBlack font-semibold">
                    No store found
                  </h3>
                ) : null}
              </ul>

              {/* Show scroll loader if loading is true */}
              {loading && (
                <Box className="absolute bottom-2 left-1/2 -translate-x-1/2 flex justify-center items-center z-10">
                  <Loader className="[&_img]:w-8 [&_img]:h-8 min-h-[inherit]" />
                </Box>
              )}
            </Box>
          </Columns>

          <Columns className=" col-8 lgs:w-8/12 w-full lgs:order-2 px-3 order-1">
            <StoreMapView
              scrollRef={scrollRef}
              listStores={listStores}
              selectedStore={selectedStore}
              openDialog={openDialog}
              setStoreToConfirm={setStoreToConfirm}
            />
          </Columns>
        </Row>
      </SiteContainer>
      <StoreUpdateDialog
        isOpen={isOpen}
        onClose={closeDialog}
        confirmStoreSelection={confirmStoreSelection}
        cancelStoreSelection={cancelStoreSelection}
        confrimLoading={confrimLoading}
      />
    </>
  );
};

export default StoresNearYou;
