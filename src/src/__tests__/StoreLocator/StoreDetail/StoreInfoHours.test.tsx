import { render, screen, waitFor } from "@testing-library/react";
import StoreInfoHours from "@/templates/storeDetail/StoreInfoHours";
import { IListStores } from "@/utils/redux/storeLocator";
import userEvent from "@testing-library/user-event";
import { getHolidaysWithDetails, isToday, formatStoreHours } from "@/helpers/storeLocatorHelper";

// Mock helpers
jest.mock("@/helpers/storeLocatorHelper", () => ({
  getHolidaysWithDetails: jest.fn(),
  isToday: jest.fn(() => false),
  formatStoreHours: jest.fn((value: string) => value),
}));

describe("StoreInfoHours Component", () => {
  const baseStore: Partial<IListStores> = {
    address: {
      address1: "123 Main St",
      address2: "Suite 200",
      intersection: "Near Central Park",
      city: "New York",
      postalCode: "10001",
      province: "NY",
    },
    locationName: "Test Store",
    storeNumber: 1234,
    hours: {
      is24Hours: false,
      storeHours: {
        MONDAY: "9:00 AM - 5:00 PM",
        TUESDAY: "9:00 AM - 5:00 PM",
        WEDNESDAY: "9:00 AM - 5:00 PM",
        THURSDAY: "9:00 AM - 5:00 PM",
        FRIDAY: "9:00 AM - 5:00 PM",
        SATURDAY: "10:00 AM - 4:00 PM",
        SUNDAY: "Closed",
      },
      holidayHours:null
    },
    specialHours: []
  };

  const storeWithHolidays: IListStores = {
    ...baseStore,
    specialHours: [
      {
        name: "Christmas Day",
        date: "2025-12-25",
        holidayName: "Christmas Day",
        isClosed: true,
        openTime: "Closed",
        closeTime: "Closed",
      },
    ],
  } as unknown as IListStores;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders store hours tab by default", () => {
    (getHolidaysWithDetails as jest.Mock).mockReturnValue([]);
  
    render(<StoreInfoHours store={baseStore as IListStores} />);
  
    expect(screen.getByText("Information Hours")).toBeInTheDocument();
    expect(screen.getByText("Store Hours")).toBeInTheDocument();
  
    // Check weekdays - use getAllByText
    const mondayCells = screen.getAllByText(/9:00 AM - 5:00 PM/);
    expect(mondayCells.length).toBeGreaterThan(0);
  
    expect(screen.getByText(/Monday:/i)).toBeInTheDocument();
    expect(screen.getByText(/Saturday:/i)).toBeInTheDocument();
    expect(screen.getByText(/10:00 AM - 4:00 PM/)).toBeInTheDocument();
  });
  

  

  it("does not render Holiday Hours tab if there are no holidays", () => {
    (getHolidaysWithDetails as jest.Mock).mockReturnValue([]);

    render(<StoreInfoHours store={baseStore as IListStores} />);
    expect(screen.queryByText("Holiday Hours")).not.toBeInTheDocument();
  });

  it("renders Holiday Hours tab when holidays are provided", async () => {
    (getHolidaysWithDetails as jest.Mock).mockReturnValue(storeWithHolidays.specialHours);

    render(<StoreInfoHours store={storeWithHolidays} />);

    expect(screen.getByText("Store Hours")).toBeInTheDocument();
    expect(screen.getByText("Holiday Hours")).toBeInTheDocument();

    // Switch to Holiday tab
    const holidayTab = screen.getByText("Holiday Hours");
    await userEvent.click(holidayTab);

    expect(screen.getByText(/Christmas Day/)).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });

  it("renders 24 hours row if is24Hours is true", () => {
    const store24: IListStores = {
      ...baseStore,
      hours: { is24Hours: true, storeHours: {} },
    } as IListStores;

    render(<StoreInfoHours store={store24} />);

    expect(screen.getByText("Open 24 Hours")).toBeInTheDocument();
  });

  // it("renders fallback message when store is null", () => {
  //   render(<StoreInfoHours store={null} />);
  //   expect(screen.queryByText("Information Hours")).not.toBeInTheDocument();
  // });
});
