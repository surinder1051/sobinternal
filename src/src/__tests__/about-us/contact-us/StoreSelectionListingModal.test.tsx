import { render, screen, fireEvent, within } from "@testing-library/react";
import StoreSelectionListingModal from "@/templates/contactUs/_components/StoreSelectionListingModal";
import { IListStores } from "@/utils/redux/storeLocator";

const mockHandleChange = jest.fn();
const mockHandleSearchStores = jest.fn();
const mockHandleSelectStore = jest.fn();
const mockCloseDialog = jest.fn();
const mockSetIsStoreSelectPopup = jest.fn();
const mockHandleClearSelectedLocation = jest.fn();
const mockDefaultStoreSelectHandle = jest.fn();

const storeMockData: any[] = [
  {
    storeNumber: "001",
    locationName: "Mock Store 1",
    address: {
      address1: "123 Main St",
      address2: "",
      intersection: "",
      city: "New York",
      province: "NY",
      postalCode: "10001",
    },
  },
];

const renderComponent = (props = {}) =>
  render(
    <StoreSelectionListingModal
      isPopupOpen={true}
      isStoreSelectPopup={true}
      defaultStoreSelectHandle={mockDefaultStoreSelectHandle}
      handleClearSelectedLocation={mockHandleClearSelectedLocation}
      handleSearchStores={mockHandleSearchStores}
      listStore={[]} // Default to empty
      isLoading={false} // Default to not loading
      searchValue=""
      closeDialog={mockCloseDialog}
      selectedStore={null as any}
      handleSelectStore={mockHandleSelectStore}
      handleInputChange={mockHandleChange}
      setIsStoreSelectPopup={mockSetIsStoreSelectPopup}
      newSelectedStore={null as any}
      {...props}
    />
  );

describe("StoreSelectionListingModal Component", () => {
  test("renders modal when isPopupOpen is true", () => {
    renderComponent();
    expect(screen.getAllByText(/Store Location/i).length).toBeGreaterThan(0);
  });

  test("renders loader when loading", async () => {
    renderComponent({ isLoading: true });

    const loader = await screen.findByTestId("loader");
    expect(loader).toBeInTheDocument();
  });

  test("displays 'No Stores Found' when no stores are available", async () => {
    renderComponent({ listStore: [] });

    expect(screen.getByText(/No Stores Found/i)).toBeInTheDocument();
  });

  test("renders list of stores when listStore is not empty", async () => {
    renderComponent({ listStore: storeMockData });

    expect(screen.getByText(/123 Main St/i)).toBeInTheDocument();
  });

  test("updates search input correctly", async () => {
    renderComponent();

    const searchInput = screen.getByRole("textbox");
    fireEvent.change(searchInput, { target: { value: "New Query" } });

    expect(mockHandleChange).toHaveBeenCalled();
  });

  test("calls handleSelectStore when 'Select' button is clicked", async () => {
    renderComponent({ listStore: storeMockData });

    const selectButton = screen.getByText("Select");
    fireEvent.click(selectButton);

    expect(mockHandleSelectStore).toHaveBeenCalledWith(storeMockData[0]);
  });

  test("closes modal when close button is clicked", () => {
    renderComponent();

    const closeButton = screen.getAllByText("✕")[0]; // First close button
    fireEvent.click(closeButton);

    expect(mockCloseDialog).toHaveBeenCalled();
  });

  test("search button is disabled when searchValue is empty", () => {
    renderComponent({ searchValue: "" });

    const searchButton = screen.getByText("Search");
    expect(searchButton).toBeDisabled();
  });

  test("search button is enabled when searchValue is provided", () => {
    renderComponent({ searchValue: "12345" });

    const searchButton = screen.getByText("Search");
    expect(searchButton).not.toBeDisabled();
  });
});
