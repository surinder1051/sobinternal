import { render, screen, fireEvent } from "@testing-library/react";
import StoreDetailSelection from "@/templates/storeDetail/StoreDetailSelection";
import { IListStores } from "@/utils/redux/storeLocator";

jest.mock("@/templates/storeDetail/StoreDetailMapView", () => () => (
  <div data-testid="store-detail-map" />
));

const mockStore: IListStores = {
  address: {
    address1: "123 Main St",
    address2: "Suite 200",
    intersection: "Near Central Park",
    city: "New York",
    postalCode: "10001",
    province: "NY",
  },
  _geoloc: { lat: 40.7128, lng: -74.006 },
  locationName: "Test Store",
  storeNumber: "1234",
  phoneDetails: { phone: "1234567890", fax: "9876543210" },
  management: { storeManager: "John Doe", authorityType: "General Manager" },
} as unknown as IListStores;

const mockSelectedStore: IListStores = { ...mockStore, storeNumber: 5678 };

const mockOpenDialog = jest.fn();
const mockSetStoreToConfirm = jest.fn();

describe("StoreDetailSelection", () => {
  it("renders store details correctly", () => {
    render(
      <StoreDetailSelection
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    expect(screen.getByText("Test Store")).toBeInTheDocument();
  });

  it("renders 'Selected Store' label when store is selected", () => {
    render(
      <StoreDetailSelection
        store={mockStore}
        selectedStore={mockStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );
    expect(screen.getByText("Selected Store")).toBeInTheDocument();
  });

  it("renders store flyer link correctly", () => {
    render(
      <StoreDetailSelection
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );
    expect(screen.getByRole("link", { name: /View Flyer/i })).toHaveAttribute(
      "href",
      "/flyer?set_preferred_store_number=1234"
    );
  });

  it("calls openDialog and setStoreToConfirm when 'Select this store' button is clicked", () => {
    render(
      <StoreDetailSelection
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    fireEvent.click(screen.getByText("Select this store"));

    expect(mockOpenDialog).toHaveBeenCalled();
    expect(mockSetStoreToConfirm).toHaveBeenCalledWith(mockStore);
  });

  it("renders StoreDetailMapView component", () => {
    render(
      <StoreDetailSelection
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    expect(screen.getByTestId("store-detail-map")).toBeInTheDocument();
  });
});
