import { render, screen, fireEvent } from "@testing-library/react";
import AddressContactDetails from "@/templates/storeDetail/AddressContactDetails";
import { IListStores } from "@/utils/redux/storeLocator";
import {
  handleRedirectOnMap,
  formatPhoneNumber,
} from "@/helpers/storeLocatorHelper";

// Mock helper functions
jest.mock("@/helpers/storeLocatorHelper", () => ({
  handleRedirectOnMap: jest.fn(),
  formatPhoneNumber: jest.fn(
    (phone) =>
      `+1 (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`
  ),
}));

describe("AddressContactDetails Component", () => {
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
    phoneDetails: { phone: "1234567890", fax: "9876543210" },
    management: {
      storeManager: "John Doe",
      storeOwner: "Jane Smith",
      authorityType: "General Manager",
    },
  } as unknown as IListStores;

  it("renders address section correctly", () => {
    render(<AddressContactDetails store={mockStore} />);
    expect(screen.getByText("Address")).toBeInTheDocument();
    expect(
      screen.getByText(
        /123 Main St Suite 200 Near Central Park New York NY 10001/
      )
    ).toBeInTheDocument();
  });

  it("renders contact section with phone and fax", () => {
    render(<AddressContactDetails store={mockStore} />);
    expect(screen.getByText("Contact")).toBeInTheDocument();
    expect(screen.getByText(/Phone: \+1 \(123\) 456-7890/)).toBeInTheDocument();
    expect(screen.getByText("Fax: +9876543210")).toBeInTheDocument();
  });

  it("renders manager section with authorityType and store manager/store owner", () => {
    render(<AddressContactDetails store={mockStore} />);
    expect(screen.getAllByText("General Manager").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Jane Smith").length).toBeGreaterThan(0);
  });

  it("calls handleRedirectOnMap on 'Get Directions' click", () => {
    render(<AddressContactDetails store={mockStore} />);
    const link = screen.getByText("Get Directions");
    fireEvent.click(link);
    expect(handleRedirectOnMap).toHaveBeenCalledWith(
      mockStore._geoloc.lat,
      mockStore._geoloc.lng,
      mockStore.address, // pass the address object exactly
      mockStore?.locationName
    );
  });

  it("renders gracefully when store is null", () => {
    render(<AddressContactDetails store={null} />);
    expect(screen.getByText("Address")).toBeInTheDocument();
    expect(screen.getByText("N/A")).toBeInTheDocument();
    expect(screen.queryByText("Phone:")).not.toBeInTheDocument();
    expect(screen.queryByText("Fax:")).not.toBeInTheDocument();
  });

  it("renders fallback 'Manager' title if authorityType is missing", () => {
    const storeWithoutAuthorityType = {
      ...mockStore,
      management: {
        ...mockStore.management,
        authorityType: "",
      },
    };
    render(
      <AddressContactDetails store={storeWithoutAuthorityType as IListStores} />
    );
    expect(screen.getAllByText("Manager").length).toBeGreaterThan(0);
  });
});
