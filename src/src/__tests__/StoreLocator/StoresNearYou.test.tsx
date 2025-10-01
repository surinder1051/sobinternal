import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import StoresNearYou from "@/templates/stores/StoresNearYou";
import { IListStores } from "@/utils/redux/storeLocator";
import { RefObject } from "react";
import StoreHours from "@/components/StoreHours";

jest.mock("@dxp-feed/ui", () => ({
  Box: jest.fn(({ children }) => <div>{children}</div>),
  Text: jest.fn(({ children }) => <span>{children}</span>),
  Row: jest.fn(({ children }) => <div>{children}</div>),
  Columns: jest.fn(({ children }) => <div>{children}</div>),
  Button: jest.fn(({ children, onClick, disabled }) => (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: jest.fn(({ children }) => <div>{children}</div>),
}));
jest.mock("@/components/Loader", () => () => <div data-testid="loader" />);
jest.mock("@/templates/stores/StoresMapView", () => () => (
  <div data-testid="store-map-view" />
));
jest.mock(
  "@/templates/stores/StoreUpdateDialog",
  () =>
    ({
      isOpen,
      onClose,
      confirmStoreSelection,
    }: {
      isOpen: boolean;
      onClose: () => void;
      confirmStoreSelection: () => void;
    }) =>
      isOpen ? (
        <div data-testid="store-update-dialog">
          <button onClick={onClose}>Close</button>
          <button onClick={confirmStoreSelection}>Confirm</button>
        </div>
      ) : null
);
jest.mock("@/utils/hooks/useUpdateStore", () => ({
  useUpdateStore: jest.fn(() => ({ updateStoreIfAuthorized: jest.fn() })),
}));

const mockScrollRef = { current: null } as RefObject<HTMLUListElement>;
const mockHandleStoreSelection = jest.fn();

const mockStores: IListStores[] = [
  {
    storeNumber: "1234",
    locationName: "Test Store 1",
    address: {
      address1: "123 Main St",
      address2: "Suite 200",
      intersection: "Near Central Park",
      city: "New York",
      postalCode: "10001",
      province: "NY",
    },
    hours: {
      StoreHours: {
        is24Hours: false,
        storeHours: {
          monday: "9:00 a.m. to 5:00 p.m.",
          tuesday: "9:00 a.m. to 5:00 p.m.",
          wednesday: "9:00 a.m. to 5:00 p.m.",
          thursday: "9:00 a.m. to 5:00 p.m.",
          friday: "9:00 a.m. to 5:00 p.m.",
          saturday: "10:00 a.m. to 4:00 p.m.",
          sunday: "Closed",
        },
        locationName: "",
        storeNumber: 0,
        _geoloc: {
          lat: "",
          lng: "",
        },
        address: {
          address1: "",
          address2: undefined,
          intersection: undefined,
          city: "",
          province: "",
          postalCode: "",
        },
        management: {
          authorityType: "",
          storeManager: "",
          storeOwner: undefined,
          storeManagerPhoto: undefined,
        },
        phoneDetails: {
          phone: "",
          phone2: undefined,
          fax: undefined,
        },
        hours: {
          is24Hours: false,
          storeHours: undefined,
          holidayHours: undefined,
        },
        objectID: "",
        region: [],
        specialHours: undefined,
      },
    },
  } as unknown as IListStores,
];

const mockDifferentSelectedStore: IListStores = {
  storeNumber: "9999",
  locationName: "Another Store",
  address: {
    address1: "456 Other St",
    address2: "",
    intersection: "",
    city: "Los Angeles",
    postalCode: "90001",
    province: "CA",
  },
} as unknown as IListStores;

describe("StoresNearYou Component", () => {
  it("renders correctly", () => {
    render(
      <StoresNearYou
        listStores={mockStores}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    expect(screen.getByText("Stores near you")).toBeInTheDocument();
    expect(screen.getByText("Test Store 1")).toBeInTheDocument();
    expect(screen.getByTestId("store-map-view")).toBeInTheDocument();
  });

  it("shows loader when listLoading is true", () => {
    render(
      <StoresNearYou
        listStores={[]}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={true}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("displays 'No store found' when list is empty", () => {
    render(
      <StoresNearYou
        listStores={[]}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    expect(screen.getByText("No store found")).toBeInTheDocument();
  });

  it("opens store update dialog when selecting a store", async () => {
    render(
      <StoresNearYou
        listStores={mockStores}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /select this store/i }));
    await waitFor(() =>
      expect(screen.getByTestId("store-update-dialog")).toBeInTheDocument()
    );
  });

  it("does not open store update dialog if clicking a non-store element", async () => {
    render(
      <StoresNearYou
        listStores={mockStores}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    fireEvent.click(screen.getByText("Stores near you"));
    expect(screen.queryByTestId("store-update-dialog")).not.toBeInTheDocument();
  });

  it("calls handleStoreSelection with correct store number", async () => {
    render(
      <StoresNearYou
        listStores={mockStores}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /select this store/i }));
    await waitFor(() =>
      expect(screen.getByTestId("store-update-dialog")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByText("Confirm"));
    await waitFor(() =>
      expect(mockHandleStoreSelection).toHaveBeenCalledWith("1234")
    );
  });

  it("handles case where store list updates dynamically", async () => {
    const { rerender } = render(
      <StoresNearYou
        listStores={[]}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    expect(screen.queryByText("Test Store 1")).not.toBeInTheDocument();

    rerender(
      <StoresNearYou
        listStores={mockStores}
        selectedStore={mockDifferentSelectedStore}
        scrollRef={mockScrollRef}
        listLoading={false}
        loading={false}
        handleStoreSelection={mockHandleStoreSelection}
      />
    );

    expect(screen.getByText("Test Store 1")).toBeInTheDocument();
  });
});
