import { setWithExpiry, getWithExpiry } from "@/templates/recipes/common/commonRecipeFunctions/localStorageWithExpiry";

// Mock localStorage
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(global, "localStorage", {
  value: localStorageMock,
  writable: true,
});

// Mock Date.now for controlling time
const mockDateNow = jest.fn();
global.Date.now = mockDateNow;

describe("localStorageWithExpiry", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorageMock.clear();
    mockDateNow.mockReset();
  });

  describe("setWithExpiry", () => {
    it("stores a string value with expiry in localStorage", () => {
      const key = "testKey";
      const value = "testValue";
      const ttlMs = 1000 * 60; // 1 minute
      mockDateNow.mockReturnValue(1000000);

      setWithExpiry(key, value, ttlMs);

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        key,
        JSON.stringify({
          value: "testValue",
          expiresAt: 1000000 + ttlMs,
        })
      );
    });

    it("stores an object value with expiry in localStorage", () => {
      const key = "testKey";
      const value = { id: 1, name: "test" };
      const ttlMs = 1000 * 60; // 1 minute
      mockDateNow.mockReturnValue(1000000);

      setWithExpiry(key, value, ttlMs);

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        key,
        JSON.stringify({
          value: { id: 1, name: "test" },
          expiresAt: 1000000 + ttlMs,
        })
      );
    });
  });

  describe("getWithExpiry", () => {
    it("returns a valid string value before expiry", () => {
      const key = "testKey";
      const value = "testValue";
      const ttlMs = 1000 * 60; // 1 minute
      mockDateNow.mockReturnValue(1000000);

      // Set item
      setWithExpiry(key, value, ttlMs);
      mockDateNow.mockReturnValue(1000000 + ttlMs - 1); // Before expiry

      const result = getWithExpiry<string>(key);
      expect(result).toBe("testValue");
      expect(localStorageMock.getItem).toHaveBeenCalledWith(key);
    });

    it("returns a valid object value before expiry", () => {
      const key = "testKey";
      const value = { id: 1, name: "test" };
      const ttlMs = 1000 * 60; // 1 minute
      mockDateNow.mockReturnValue(1000000);

      // Set item
      setWithExpiry(key, value, ttlMs);
      mockDateNow.mockReturnValue(1000000 + ttlMs - 1); // Before expiry

      const result = getWithExpiry<{ id: number; name: string }>(key);
      expect(result).toEqual({ id: 1, name: "test" });
      expect(localStorageMock.getItem).toHaveBeenCalledWith(key);
    });

    it("returns null and removes item when value is expired", () => {
      const key = "testKey";
      const value = "testValue";
      const ttlMs = 1000 * 60; // 1 minute
      mockDateNow.mockReturnValue(1000000);

      // Set item
      setWithExpiry(key, value, ttlMs);
      mockDateNow.mockReturnValue(1000000 + ttlMs + 1); // After expiry

      const result = getWithExpiry<string>(key);
      expect(result).toBeNull();
      expect(localStorageMock.getItem).toHaveBeenCalledWith(key);
      expect(localStorageMock.removeItem).toHaveBeenCalledWith(key);
    });

    it("returns null when key does not exist", () => {
      const result = getWithExpiry<string>("nonExistentKey");
      expect(result).toBeNull();
      expect(localStorageMock.getItem).toHaveBeenCalledWith("nonExistentKey");
      expect(localStorageMock.removeItem).not.toHaveBeenCalled();
    });

    it("returns null and removes item when JSON is invalid", () => {
      const key = "testKey";
      localStorageMock.getItem.mockReturnValueOnce("invalid JSON");
      mockDateNow.mockReturnValue(1000000);

      const result = getWithExpiry<string>(key);
      expect(result).toBeNull();
      expect(localStorageMock.getItem).toHaveBeenCalledWith(key);
      expect(localStorageMock.removeItem).toHaveBeenCalledWith(key);
    });
  });
});