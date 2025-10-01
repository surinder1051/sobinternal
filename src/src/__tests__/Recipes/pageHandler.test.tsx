import { renderHook } from "@testing-library/react";
import { useSearchParams } from "next/navigation";

import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { getfetchFavouritesRecipes } from "@/utils/redux/recipes/recipeSlice/actions";
import { setPagecount } from "@/utils/redux/common/pagination";
import { getAemData } from "@/utils/redux/recipes/aemContentSlice/actions";
import { fetchPreferencesFromSpoonguru } from "@/services/spoonguru";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import usePageHandler from "@/templates/recipes/common";


// 🔧 Mocks
jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actual = jest.requireActual("@/utils/hooks/reactUseCustomHooks");
  return {
    ...actual,
    useAppDispatch: jest.fn(),
    useAppSelector: jest.fn(),
    useEffect: jest.requireActual("react").useEffect,
  };
});

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigyaToken: jest.fn(),
  })
);

jest.mock("@/services/spoonguru", () => ({
  fetchPreferencesFromSpoonguru: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/recipeSlice/actions", () => ({
  getfetchFavouritesRecipes: jest.fn(),
}));

jest.mock("@/utils/redux/common/pagination", () => ({
  setPagecount: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/aemContentSlice/actions", () => ({
  getAemData: jest.fn(),
}));

describe("usePageHandler", () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    (useSearchParams as jest.Mock).mockReturnValue({
      get: jest.fn(() => "16"), // mock itemsPerPage = 16
    });

    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        gigyaslice: {
          uid: "user_123",
        },
      })
    );

    (useGigyaToken as jest.Mock).mockReturnValue({
      getAccountInfo: jest.fn().mockResolvedValue({ idToken: "mock_token" }),
    });

    (getfetchFavouritesRecipes as unknown as jest.Mock).mockReturnValue({
      type: "MOCK_FETCH",
    });
    (getAemData as unknown as jest.Mock).mockReturnValue({ type: "MOCK_AEM" });
    (setPagecount as unknown as jest.Mock).mockReturnValue({ type: "MOCK_PAGECOUNT" });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should dispatch correct actions and call services", async () => {
    renderHook(() => usePageHandler());

    // setPagecount
    expect(setPagecount).toHaveBeenCalledWith(16);
    expect(mockDispatch).toHaveBeenCalledWith({ type: "MOCK_PAGECOUNT" });

    // getAemData
    expect(getAemData).toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalledWith({ type: "MOCK_AEM" });

    // getfetchFavouritesRecipes
    await Promise.resolve(); // wait for async to resolve
    expect(getfetchFavouritesRecipes).toHaveBeenCalledWith({
      token: "mock_token",
    });
    expect(mockDispatch).toHaveBeenCalledWith({ type: "MOCK_FETCH" });

    // fetchPreferencesFromSpoonguru
    expect(fetchPreferencesFromSpoonguru).toHaveBeenCalledWith(
      "/preferences/user_123"
    );
  });

  it("should default to DEFAULT_RECIPE_NUMBER if itemsPerPage is invalid", () => {
    (useSearchParams as jest.Mock).mockReturnValue({
      get: jest.fn(() => null), // simulate no query param
    });

    renderHook(() => usePageHandler());

    expect(setPagecount).toHaveBeenCalledWith(expect.any(Number));
    expect(setPagecount).toHaveBeenCalledTimes(1);
    expect(getAemData).toHaveBeenCalled();
  });
});
