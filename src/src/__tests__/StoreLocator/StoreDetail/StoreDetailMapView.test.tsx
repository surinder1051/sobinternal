import { render, screen } from "@testing-library/react";
import StoreDetailMapView from "@/templates/storeDetail/StoreDetailMapView";
import { IListStores } from "@/utils/redux/storeLocator";
import { useEffect } from "react";


// Mock functions
const setCenterMock = jest.fn();
const setZoomMock = jest.fn();
const addListenerMock = jest.fn();
const setMapMock = jest.fn();
const getPositionMock = jest.fn(() => ({
  lat: () => 37.7749,
  lng: () => -122.4194,
}));

// Stable mock Map instance to avoid infinite re-renders
const mockMapInstance = {
  setCenter: setCenterMock,
  setZoom: setZoomMock,
};

// Fake Google Maps object
const mockGoogle = {
  maps: {
    Map: jest.fn(() => mockMapInstance),
    Marker: jest.fn().mockImplementation(() => ({
      setMap: setMapMock,
      getPosition: getPositionMock,
      addListener: addListenerMock,
    })),
  },
};

Object.defineProperty(global, "google", {
  writable: true,
  value: mockGoogle,
});

// Mock GoogleMap component
jest.mock("@dxp-feed/google-map", () => ({
  GoogleMap: ({ onLoad }: any) => {
    // only runs once with stable instance
    useEffect(() => {
      onLoad?.(mockMapInstance);
    }, [onLoad]);
    return <div data-testid="google-map-mock">Map Component</div>;
  },
}));

// Mock helper
jest.mock("@/helpers/storeLocatorHelper", () => ({
  handleRedirectOnMap: jest.fn(),
}));

// Sample store
const mockStore: IListStores = {
  locationName: "Test Store",
  _geoloc: {
    lat: "37.7749",
    lng: "-122.4194",
  },
} as IListStores;

describe("StoreDetailMapView", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  // it("renders loading overlay and map when valid store with geolocation is provided", async () => {
  //   render(<StoreDetailMapView store={mockStore} />);
  //   expect(screen.getByTestId("google-map-mock")).toBeInTheDocument();
  //   expect(
  //     screen.getByRole("presentation", { hidden: true }) // loading overlay
  //   ).toBeInTheDocument();
  // });

  it("renders error message when store is null", () => {
    render(<StoreDetailMapView store={null} />);
    expect(
      screen.getByText("Location information is unavailable for this store.")
    ).toBeInTheDocument();
  });

  it("renders error message when store has missing geolocation", () => {
    const storeWithoutGeo = {
      ...mockStore,
      _geoloc: {},
    };
    render(<StoreDetailMapView store={storeWithoutGeo as IListStores} />);
    expect(
      screen.getByText("Location information is unavailable for this store.")
    ).toBeInTheDocument();
  });

  // it("does not render map if lat/lng are invalid", () => {
  //   const storeInvalidGeo = {
  //     ...mockStore,
  //     _geoloc: {
  //       lat: "invalid",
  //       lng: "invalid",
  //     },
  //   };
  //   render(<StoreDetailMapView store={storeInvalidGeo as IListStores} />);
  //   expect(
  //     screen.getByText("Location information is unavailable for this store.")
  //   ).toBeInTheDocument();
  //   expect(screen.queryByTestId("google-map-mock")).not.toBeInTheDocument();
  // });

  it("calls Google Maps Marker and Map functions on valid store", () => {
    render(<StoreDetailMapView store={mockStore} />);
    expect(mockGoogle.maps.Marker).toHaveBeenCalledWith(
      expect.objectContaining({
        position: {
          lat: parseFloat(mockStore._geoloc.lat),
          lng: parseFloat(mockStore._geoloc.lng),
        },
        title: mockStore.locationName,
        icon: expect.any(String),
        map: expect.any(Object),
      })
    );
    expect(setCenterMock).toHaveBeenCalled();
    expect(setZoomMock).toHaveBeenCalled();
    expect(addListenerMock).toHaveBeenCalled();
  });
});

export { StoreDetailMapView };
