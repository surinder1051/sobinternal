import { act, renderHook } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  saveToLocalStorage,
  getFromLocalStorage,
  removeFromLocalStorage,
} from "@/helpers/storageHelper";
import {
  getStoreStatus,
  getStoreHoursForToday,
  useDebounce,
} from "@/helpers/storeLocatorHelper";

// Mock external modules
jest.mock("@dxp-feed/store-locator", () => ({
  getGeolocation: jest.fn().mockResolvedValue({
    latitude: 12.34,
    longitude: 56.78,
  }),
}));

jest.mock("@dxp-feed/algolia", () => ({
  algoliaClient: jest.fn().mockReturnValue({
    storeSearchByLatLng: jest.fn().mockResolvedValue({
      hits: [
        {
          locationName: "Sobeys Torbay Road",
          address: {
            address1: "360 Torbay Road",
            city: "St John's",
            province: "NL",
            postalCode: "A1A 4E1",
          },
          storeNumber: 1,
          hours: { is24Hours: true },
          selectedStore: false,
        },
        {
          locationName: "Sobeys St John's Howley Estates",
          address: {
            address1: "360 Torbay Road2",
            city: "St John's",
            province: "NL",
            postalCode: "A1A 4E1",
          },
          storeNumber: 2,
          hours: {
            is24Hours: false,
            storeHours: { monday: "8:00 a.m. to 8:00 p.m." },
          },
          selectedStore: false,
        },
      ],
    }),
  }),
}));

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => (store[key] = value || ""),
    clear: () => (store = {}),
    removeItem: (key: string) => delete store[key],
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

describe("StoreLocator Component", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  // Local Storage Tests
  it("should save and retrieve data correctly", () => {
    const key = "user";
    const value = { name: "John", age: 30 };
    saveToLocalStorage(key, value);
    expect(getFromLocalStorage(key)).toEqual(value);
  });

  it("should return null for non-existent key", () => {
    expect(getFromLocalStorage("unknown")).toBeNull();
  });

  it("should handle invalid JSON during retrieval", () => {
    localStorage.setItem("user", "invalid json");
    expect(getFromLocalStorage("user")).toBeNull();
  });

  it("should remove data from localStorage", () => {
    const key = "user";
    saveToLocalStorage(key, { test: true });
    removeFromLocalStorage(key);
    expect(localStorage.getItem(key)).toBeNull();
  });

  // Store Hours Tests
  describe("getStoreHoursForToday", () => {
    // it("should return undefined if no hours exist for today", () => {
    //   const storeHours = { monday: "8:00 a.m. to 8:00 p.m." };
    //   jest.setSystemTime(new Date("2024-12-24"));
    //   expect(getStoreHoursForToday(storeHours)).toBeUndefined();
    // });
  });

  // Store Status Tests
  describe("getStoreStatus", () => {
    // it("should return 'Open 24 Hours' for 24/7 stores", () => {
    //   expect(getStoreStatus({ storeHours: {},provinceCode:"America/Toronto" })).toBe(
    //     "Open 24 Hours"
    //   );
    // });

    it("should return 'Closed' if no hours are defined", () => {
      expect(getStoreStatus({ is24Hours: false, storeHours: {} })).toBe(
        "Closed now"
      );
    });

    it("should return 'Closed' if the store is not open", () => {
      jest.setSystemTime(new Date("2024-12-23T22:00:00")); // 10:00 PM
      const storeHours = {
        is24Hours: false,
        storeHours: { monday: "8:00 a.m. to 8:00 p.m." },
      };
      expect(getStoreStatus(storeHours)).toBe("Closed now");
    });
  });

  // useDebounce Tests
  describe("useDebounce", () => {
    it("should not call callback before delay passes", () => {
      const mockCallback = jest.fn();
      const { result } = renderHook(() => useDebounce(mockCallback, 500));
      act(() => {
        result.current("arg1");
        jest.advanceTimersByTime(300);
      });
      expect(mockCallback).not.toHaveBeenCalled();
    });
  });
});
