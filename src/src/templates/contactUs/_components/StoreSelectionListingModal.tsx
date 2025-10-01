import {
  Button,
  Text,
  Box,
  Input,
  Dialog,
  DialogHeader,
  DialogBody,
} from "@dxp-feed/ui";
import Loader from "@/components/Loader";
import { IListStores } from "@/utils/redux/storeLocator";

interface IStoreSelectionListingModalProps {
  isPopupOpen: boolean;
  defaultStoreSelectHandle: () => void;
  handleClearSelectedLocation: () => void;
  handleSearchStores: (value: string) => void;
  isStoreSelectPopup: boolean;
  listStore: IListStores[];
  isLoading: boolean;
  searchValue: string;
  closeDialog: () => void;
  selectedStore: IListStores;
  handleSelectStore: (store: IListStores) => Promise<void>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setIsStoreSelectPopup: React.Dispatch<React.SetStateAction<boolean>>;
  newSelectedStore: IListStores;
  handleBlur: () => void;
}
export default function StoreSelectionListingModal({
  isPopupOpen,
  defaultStoreSelectHandle,
  handleClearSelectedLocation,
  handleSelectStore,
  handleInputChange,
  handleSearchStores,
  isStoreSelectPopup,
  listStore,
  isLoading,
  searchValue,
  closeDialog,
  selectedStore,
  setIsStoreSelectPopup,
  newSelectedStore,
  handleBlur,
}: IStoreSelectionListingModalProps) {

  const trimEdges = (value: string): string => {
    return value.replace(/^\s+|\s+$/g, "");
  };
  return (
    <>
      {/* =====>>Dialog for select search store <<==== */}
      <Dialog
        isOpen={isPopupOpen}
        onClose={closeDialog}
        className="max-w-[464px] outline-none mx-6"
      >
        <DialogHeader>
          <h2 className="text-base font-bold">Store Location</h2>
          <button
            onClick={closeDialog}
            aria-label={"Close button"}
            className="!text-brandBlack hover:text-gray-800 "
          >
            ✕
          </button>
        </DialogHeader>
        <DialogBody className="pb-0">
          <Text as="p" className="text-body font-bold mb-2">
            {newSelectedStore?.locationName ??
              selectedStore?.locationName ??
              "No Store Selected"}
          </Text>

          <Text as="p" className="text-body">
            {[
              newSelectedStore?.address?.address1,
              newSelectedStore?.address?.address2,
              newSelectedStore?.address?.intersection,
              newSelectedStore?.address?.city,
              newSelectedStore?.address?.province,
              newSelectedStore?.address?.postalCode,
            ]
              .filter(Boolean)
              .join(" ") ||
              [
                selectedStore?.address?.address1,
                selectedStore?.address?.address2,
                selectedStore?.address?.intersection,
                selectedStore?.address?.city,
                selectedStore?.address?.province,
                selectedStore?.address?.postalCode,
              ]
                .filter(Boolean)
                .join(" ")}
          </Text>

          <Box className="p-3 my-4 rounded-xl shadow-[0px_4px_8px_rgba(0,0,0,0.25)] flex justify-between items-center">
            <Text as="p">Is this the store that you visited?</Text>
            <Button
              className="font-normal px-6 !text-body min-h-10"
              aria-label="Yes"
              onClick={() => {
                closeDialog();
                defaultStoreSelectHandle();
              }}
            >
              Yes
            </Button>
          </Box>
          <Box className="text-body font-bold text-center">Or</Box>
          <Box className="mt-3">
            <Text as="p" className="text-body text-brandBlack mb-3">
              Please enter a postal code so we locate this store for you
            </Text>
            <Box className="flex justify-between">
              <Box className="w-[calc(100%-120px)] relative">
                <Input
                  className="py-0 !pr-8 border-solid border-grey350 w-full h-10 rounded "
                  type="text"
                  onChange={handleInputChange}
                  value={searchValue}
                  onBlur={handleBlur}
                  aria-label="country search"
                />
                {trimEdges(searchValue) ? (
                  <button
                    aria-label="close button"
                    className="text-brandBlack hover:text-gray-800 absolute right-3 top-1/2 -translate-y-1/2 font-bold"
                    onClick={() => {
                      handleClearSelectedLocation();
                    }}
                  >
                    ✕
                  </button>
                ) : (
                  <Text
                    as="span"
                    className="icon-search absolute right-3 top-1/2 -translate-y-1/2 text-brandBlack text-xl bg-brandWhite pl-2"
                  />
                )}
              </Box>
              <Button
                aria-label="Search"
                className="font-normal px-6 !text-body min-h-10"
                value={searchValue}
                onClick={(e) => {
                  const value = (e.currentTarget as HTMLButtonElement).value;
                  void handleSearchStores(value);
                }}
                disabled={!trimEdges(searchValue)}
              >
                Search
              </Button>
            </Box>
          </Box>
        </DialogBody>
      </Dialog>

      {/* =====>>Dialog for list store store <<==== */}

      <Dialog
        isOpen={isStoreSelectPopup}
        onClose={() => setIsStoreSelectPopup(false)}
        className="max-w-[480px] outline-none mx-6"
      >
        <DialogHeader>
          <h2 className="text-base font-bold">Store Location</h2>
          <button
            aria-label="Close Modal"
            onClick={() => {
              setIsStoreSelectPopup(false);
              closeDialog();
            }}
            className="text-brandBlack hover:text-gray-800 text-2xl"
          >
            ✕
          </button>
        </DialogHeader>
        <DialogBody className="pb-0">
          <Text as="ul" className="custom-scroll !h-[450px] relative m-0">
            {isLoading ? (
              <Box data-testid="loader">
                <Loader
                  data-testid="loader"
                  className="fixed inset-0 bg-brandWhite bg-opacity-70 z-[9999] flex items-center justify-center"
                />
              </Box>
            ) : listStore && listStore.length > 0 ? (
              listStore.map((store) => (
                <Text
                  as="li"
                  key={store.storeNumber}
                  className="border-b-[1px] border-solid border-grey300 first:border-t-[1px]"
                >
                  <Box className="py-4 xs:flex justify-between items-center ">
                    <Box className="xs:w-[calc(100%-120px)] w-full">
                      <Text as="p" className="text-body font-bold">
                        {store.locationName}
                      </Text>
                      <Text as="p" className="text-body">
                        {[
                          store?.address?.address1,
                          store?.address?.address2,
                          store?.address?.intersection,
                          store?.address?.city,
                          store?.address?.province,
                          store?.address?.postalCode,
                        ]
                          .filter(Boolean)
                          .join(" ") ||
                          [
                            store?.address?.address1,
                            store?.address?.address2,
                            store?.address?.intersection,
                            store?.address?.city,
                            store?.address?.province,
                            store?.address?.postalCode,
                          ]
                            .filter(Boolean)
                            .join(" ")}{" "}
                      </Text>
                    </Box>
                    <Box className="">
                      <Button
                        aria-label="Select"
                        className="text-[14px] xs:mt-0 mt-4 font-normal min-h-10 px-6"
                        onClick={() => {
                          void handleSelectStore(store);
                        }}
                      >
                        Select
                      </Button>
                    </Box>
                  </Box>
                </Text>
              ))
            ) : (
              <Text
                as="li"
                className="py-4 text-center h-full flex justify-center items-center"
              >
                <h3>No Stores Found</h3>
              </Text>
            )}
          </Text>
        </DialogBody>
      </Dialog>
    </>
  );
}
