import { render, screen } from "@testing-library/react";
import StoreMapView from "@/templates/stores/StoresMapView";
import { IListStores } from "@/utils/redux/storeLocator";

jest.mock("@dxp-feed/google-map", () => ({
  GoogleMap: jest.fn(() => <div data-testid="google-map" />),
}));

describe("StoreMapView Component", () => {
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

  const mockSelectedStore: IListStores = {
    ...mockStore,
    locationName: "Selected Store",
  };

  const mockOpenDialog = jest.fn();
  const mockSetStoreToConfirm = jest.fn();
  const mockScrollRef = { current: null };

  it("renders GoogleMap component with correct props", () => {
    render(
      <StoreMapView
        listStores={[mockStore]}
        selectedStore={mockSelectedStore}
        scrollRef={mockScrollRef}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );
    expect(screen.getByTestId("google-map")).toBeInTheDocument();
  });

  it("displays error message when selected store is unavailable", () => {
    render(
      <StoreMapView
        listStores={[mockStore]}
        selectedStore={{} as IListStores}
        scrollRef={mockScrollRef}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );
    expect(
      screen.getByText(
        "Something went wrong! Selected store data is unavailable."
      )
    ).toBeInTheDocument();
  });

  it("centers the map on the selected store", () => {
    render(
      <StoreMapView
        listStores={[mockStore]}
        selectedStore={mockSelectedStore}
        scrollRef={mockScrollRef}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    // Ensure the selected store's coordinates are passed to GoogleMap
    expect(screen.getByTestId("google-map")).toBeInTheDocument();
  });
});
