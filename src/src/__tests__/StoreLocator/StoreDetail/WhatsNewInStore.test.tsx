import { render, screen, fireEvent } from "@testing-library/react";
import WhatsNewInStore from "@/templates/storeDetail/WhatsNewInStore";
import { IListStores } from "@/utils/redux/storeLocator";
import { IDepartment } from "@/utils/types/storeLocator";

// Mocks
jest.mock("@/templates/storeDetail/NearByStores", () =>
  jest.fn(() => <div data-testid="nearby-stores" />)
);
jest.mock("@/templates/storeDetail/DepartmentsToggle", () =>
  jest.fn(() => <div data-testid="departments-toggle" />)
);

describe("WhatsNewInStore Component", () => {
  const mockStore: IListStores = {
    departments: [
      {
        type: "Bakery Department",
        showDepartmentDetails: true,
      } as unknown as IDepartment,
      {
        type: "Sushi and Noodle Bars",
        showDepartmentDetails: false,
      } as unknown as IDepartment,
      {
        type: "Beer &amp; Wine Sales",
        showDepartmentDetails: true,
      } as unknown as IDepartment,
      {
        type: "Bakery Department",
        showDepartmentDetails: true,
      } as unknown as IDepartment,
    ],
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
    hours: {
      storeHours: {
        Monday: "9:00 AM - 5:00 PM",
        Tuesday: "9:00 AM - 5:00 PM",
      },
      holidayHours: [
        {
          holidayName: "Christmas Day",
          holidayDate: "1735084800",
          isClosed: true,
          openTime: "12:00 am",
          closeTime: "12:00 am",
        },
      ],
    },
  } as unknown as IListStores;

  const mockSelectedStore = mockStore;
  const mockOpenDialog = jest.fn();
  const mockSetStoreToConfirm = jest.fn();

  it("renders component with departments", () => {
    render(
      <WhatsNewInStore
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    expect(screen.getByText("What’s in the Store")).toBeInTheDocument();
    expect(
      screen.getByText("All In-Store Services and Departments")
    ).toBeInTheDocument();

    expect(screen.getByText("Bakery Department")).toBeInTheDocument();
    expect(screen.getByText("Sushi and Noodle Bars")).toBeInTheDocument();
    expect(screen.getByText("Beer & Wine Sales")).toBeInTheDocument(); // Decoded
  });

  it("removes duplicate departments", () => {
    render(
      <WhatsNewInStore
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    const bakeryDepartments = screen.getAllByText("Bakery Department");
    expect(bakeryDepartments.length).toBe(1);
  });

  it("toggles department details on click", () => {
    render(
      <WhatsNewInStore
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    const bakeryRow = screen.getByText("Bakery Department").closest("div");
    fireEvent.click(bakeryRow!);

    expect(screen.getByTestId("departments-toggle")).toBeInTheDocument();
  });

  it("renders NearbyStores component", () => {
    render(
      <WhatsNewInStore
        store={mockStore}
        selectedStore={mockSelectedStore}
        openDialog={mockOpenDialog}
        setStoreToConfirm={mockSetStoreToConfirm}
      />
    );

    expect(screen.getByTestId("nearby-stores")).toBeInTheDocument();
  });
});
