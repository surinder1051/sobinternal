import { render, screen, fireEvent } from "@testing-library/react";
import ContactForm from "@/templates/contactUs/_components/ContactForm";
import StoreSelectionListingModal from "@/templates/contactUs/_components/StoreSelectionListingModal";
import { contactFormData } from "@/templates/contactUs/contactUsFunction";
import { IListStores } from "@/utils/redux/storeLocator";

const mockHandleChange = jest.fn();
const mockHandleOptionScene = jest.fn();
const mockScene = "Scene";
const mockOptionScene = "";
const mockSuccess = false;

const mockDefaultStoreSelectHandle = jest.fn();
const mockHandleClearSelectedLocation = jest.fn();
const mockHandleSearchStores = jest.fn();
const mockCloseDialog = jest.fn();
const mockHandleSelectStore = jest.fn();
const mockSetIsStoreSelectPopup = jest.fn();
const mockHandleInputChange = jest.fn();
const mockListStore: IListStores[] = [];
const mockSelectedStore = {} as IListStores;
const mockNewSelectedStore = {} as IListStores;
const mockIsLoading = false;
const mockIsPopupOpen = true;
const mockIsStoreSelectPopup = false;
const mockSearchValue = "";

const renderContactForm = () =>
  render(
    <ContactForm
      contactformData={contactFormData as any}
      handleChange={mockHandleChange}
      handleOptionScene={mockHandleOptionScene}
      scene={mockScene}
      optionScene={mockOptionScene}
      success={mockSuccess}
    />
  );

const renderStoreSelectionModal = () =>
  render(
    <StoreSelectionListingModal
      isPopupOpen={mockIsPopupOpen}
      defaultStoreSelectHandle={mockDefaultStoreSelectHandle}
      handleClearSelectedLocation={mockHandleClearSelectedLocation}
      handleSearchStores={mockHandleSearchStores}
      isStoreSelectPopup={mockIsStoreSelectPopup}
      listStore={mockListStore}
      isLoading={mockIsLoading}
      searchValue={mockSearchValue}
      closeDialog={mockCloseDialog}
      selectedStore={mockSelectedStore}
      handleSelectStore={mockHandleSelectStore}
      handleInputChange={mockHandleInputChange}
      setIsStoreSelectPopup={mockSetIsStoreSelectPopup}
      newSelectedStore={mockNewSelectedStore}
    />
  );

describe("ContactForm Component", () => {
  test("renders ContactForm component without crashing", () => {
    renderContactForm();
    expect(screen.getByText("Issue Type*")).toBeInTheDocument();
  });

  test("displays success message when form is submitted successfully", () => {
    render(
      <ContactForm
        contactformData={contactFormData as any}
        handleChange={mockHandleChange}
        handleOptionScene={mockHandleOptionScene}
        scene={mockScene}
        optionScene={mockOptionScene}
        success={true}
      />
    );
    expect(
      screen.getByText(
        "Your comment / inquiry was successfully submitted. Thank you!"
      )
    ).toBeInTheDocument();
  });
});

describe("StoreSelectionListingModal Component", () => {
  test("renders modal when open", () => {
    renderStoreSelectionModal();
    expect(screen.getByText("Store Location")).toBeInTheDocument();
  });

  test("closes modal on close button click", () => {
    renderStoreSelectionModal();
    fireEvent.click(screen.getByText("✕"));
    expect(mockCloseDialog).toHaveBeenCalled();
  });

  test("renders loader when loading", async () => {
    render(
      <StoreSelectionListingModal
        isPopupOpen={true} // Ensure modal is open
        isStoreSelectPopup={true}
        defaultStoreSelectHandle={jest.fn()}
        handleClearSelectedLocation={jest.fn()}
        handleSelectStore={jest.fn()}
        handleInputChange={jest.fn()}
        handleSearchStores={jest.fn()}
        listStore={[]} // Empty list, to force loading state
        isLoading={true} // Simulating the loading state
        searchValue=""
        closeDialog={jest.fn()}
        selectedStore={null as any}
        setIsStoreSelectPopup={jest.fn()}
        newSelectedStore={null as any}
      />
    );
    const loader = await screen.findByTestId("loader");
    expect(loader).toBeInTheDocument();
  });
});
