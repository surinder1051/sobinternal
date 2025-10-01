import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import NearByStores from "@/templates/storeDetail/NearByStores";
import { IListStores } from "@/utils/redux/storeLocator";
import { handleRedirectOnMap } from "@/helpers/storeLocatorHelper";

// Mocks
jest.mock("@/helpers/storeLocatorHelper", () => ({
  getOpeningHours: jest.fn(() => [
    { day: "Monday", time: "9:00 AM - 9:00 PM" },
  ]),
  formatHours: jest.fn((time) => time),
  isToday: jest.fn(() => true),
  handleRedirectOnMap: jest.fn(),
  formatPhoneNumber: jest.fn((phone) => phone),
  constructAllFilterQuery: jest.fn(() => ""),
}));

jest.mock("@/utils/hooks/useEqualHeight", () => jest.fn());

jest.mock("@/services/algolia", () => ({
  algolia: {
    storeSearchByLatLng: jest.fn(() =>
      Promise.resolve({
        hits: [
          {
            storeNumber: "999", // Make sure it's NOT filtered out
            locationName: "Nearby Store 1",
            slug: "store-1",
            address: {
              address1: "123 Main St",
              city: "City",
              postalCode: "12345",
              province: "ON",
            },
            phoneDetails: { phone: "1234567890" },
            _geoloc: { lat: 12.34, lng: 56.78 },
            hours: { storeHours: {}, is24Hours: false },
          },
        ],
      })
    ),
  },
}));

describe("NearByStores Component", () => {
  const mockOpenDialog = jest.fn();
  const mockSetStoreToConfirm = jest.fn();

  const selectedStore: IListStores = {
    storeNumber: 456, // Ensure it differs from mock returned storeNumber
    locationName: "Selected Store",
    slug: "selected-store",
    address: {
      address1: "456 Elm St",
      city: "City",
      postalCode: "67890",
      province: "ON",
    },
    phoneDetails: { phone: "9876543210" },
    _geoloc: { lat: "98.76", lng: "54.32" },
    hours: {
      storeHours: {},
      is24Hours: false,
      holidayHours: undefined,
    },
    management: {
      authorityType: "",
      storeManager: "",
      storeOwner: undefined,
      storeManagerPhoto: undefined,
    },
    objectID: "",
    region: [],
    specialHours: undefined,
  };

  it("renders nearby store heading and store card", async () => {
    render(
      <NearByStores
        store={selectedStore}
        selectedStore={selectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    // Wait for nearby content to appear
    await waitFor(() => {
      expect(screen.getByText("Nearby Stores")).toBeInTheDocument();
    });

    expect(screen.getByText("Nearby Store 1")).toBeInTheDocument();
  });

  it("clicks Save as My Store", async () => {
    render(
      <NearByStores
        store={selectedStore}
        selectedStore={{ ...selectedStore, storeNumber: 0 }}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Save as My Store" })
      ).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Save as My Store" }));

    expect(mockOpenDialog).toHaveBeenCalled();
    expect(mockSetStoreToConfirm).toHaveBeenCalled();
  });

  it("clicks Get Directions", async () => {
    render(
      <NearByStores
        store={selectedStore}
        selectedStore={selectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Get Directions" })
      ).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Get Directions" }));

    expect(handleRedirectOnMap).toHaveBeenCalled();
  });
});
