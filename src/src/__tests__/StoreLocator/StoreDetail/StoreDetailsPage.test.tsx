import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import StoreDetailsPage from "@/templates/storeDetail/StoreDetailPage";

jest.mock("@/components/Breadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumbList }: any) => (
    <div data-testid="breadcrumb">
      {breadcrumbList.map((b: any) => b.text).join(" > ")}
    </div>
  ),
}));

jest.mock("@/components/Loader", () => ({
  __esModule: true,
  default: () => <div data-testid="loader">Loading...</div>,
}));

jest.mock("@/templates/storeDetail/StoreDetailSelection", () => ({
  __esModule: true,
  default: ({ openDialog }: any) => (
    <div data-testid="store-detail-selection">
      Store Detail Selection
      <button onClick={openDialog}>Select Store</button>
    </div>
  ),
}));

jest.mock("@/templates/storeDetail/StoreInfoHours", () => ({
  __esModule: true,
  default: () => <div data-testid="store-info-hours">Store Info Hours</div>,
}));

jest.mock("@/templates/storeDetail/WhatsNewInStore", () => ({
  __esModule: true,
  default: ({ openDialog }: any) => (
    <div data-testid="whats-new-in-store">
      What&apos;s New
      <button onClick={openDialog}>Select from WhatsNew</button>
    </div>
  ),
}));

jest.mock("@/templates/stores/StoreUpdateDialog", () => ({
  __esModule: true,
  default: ({ isOpen, confirmStoreSelection, cancelStoreSelection }: any) =>
    isOpen ? (
      <div data-testid="store-update-dialog">
        Store Update Dialog
        <button onClick={confirmStoreSelection}>Confirm</button>
        <button onClick={cancelStoreSelection}>Cancel</button>
      </div>
    ) : null,
}));

jest.mock("react-redux", () => ({
  useDispatch: () => jest.fn(),
  useSelector: () => ({
    data: {
      storeNumber: 1,
      locationName: "Test Store",
      region: ["Test Region"],
    },
  }),
}));

jest.mock("@/utils/hooks/useUpdateStore", () => ({
  useUpdateStore: () => ({
    updateStoreIfAuthorized: jest.fn(),
  }),
}));

describe("StoreDetailsPage Extended Tests", () => {
  const mockStoreData = {
    storeNumber: 1,
    locationName: "Test Store",
    region: ["Test Region"],
    _geoloc: { lat: 0, lng: 0 },
    hours: {},
  };

  it("shows loader when storeData is null", () => {
    render(<StoreDetailsPage storeData={null} />);
    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("renders breadcrumb and children with storeData", () => {
    render(<StoreDetailsPage storeData={mockStoreData} />);
    expect(screen.getByTestId("breadcrumb")).toHaveTextContent("Home > Store Locator > Test Store");
    expect(screen.getByTestId("store-detail-selection")).toBeInTheDocument();
    expect(screen.getByTestId("store-info-hours")).toBeInTheDocument();
    expect(screen.getByTestId("whats-new-in-store")).toBeInTheDocument();
  });

  it("shows dialog when selection button is clicked", () => {
    render(<StoreDetailsPage storeData={mockStoreData} />);
    fireEvent.click(screen.getByText("Select Store"));
    expect(screen.getByTestId("store-update-dialog")).toBeInTheDocument();
  });

  it("opens dialog from WhatsNew section too", () => {
    render(<StoreDetailsPage storeData={mockStoreData} />);
    fireEvent.click(screen.getByText("Select from WhatsNew"));
    expect(screen.getByTestId("store-update-dialog")).toBeInTheDocument();
  });

  it("confirm button in dialog works and closes it", () => {
    render(<StoreDetailsPage storeData={mockStoreData} />);
    fireEvent.click(screen.getByText("Select Store"));
    fireEvent.click(screen.getByText("Confirm"));
    expect(screen.queryByTestId("store-update-dialog")).not.toBeInTheDocument();
  });

  it("cancel button in dialog works and closes it", () => {
    render(<StoreDetailsPage storeData={mockStoreData} />);
    fireEvent.click(screen.getByText("Select Store"));
    fireEvent.click(screen.getByText("Cancel"));
    expect(screen.queryByTestId("store-update-dialog")).not.toBeInTheDocument();
  });

});
