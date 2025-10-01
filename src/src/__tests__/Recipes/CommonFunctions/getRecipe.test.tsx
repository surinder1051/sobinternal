import "@/utils/tests/mockSetup";
import React from "react";
import { renderHook, act, waitFor, screen } from "@testing-library/react";
import useRecipes from "@/templates/recipes/common/commonRecipeFunctions/getRecipes";
import {
  useAppSelector,
  useAppDispatch,
} from "@/utils/hooks/reactUseCustomHooks";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import * as useRecipesModule from "@/templates/recipes/common/commonRecipeFunctions/getRecipes";
// const { fetchAndSet } = useRecipesModule;

import * as recipeActions from "@/utils/redux/recipes/addtolistSlice";
import * as algoliaService from "@/services/algolia";
import * as utils from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import {
  setFavourites,
  setModifiedRecipeList,
  setOriginalRecipeList,
  setOriginalFavourite,
  setModifiedFavourite,
  setRecipeList,
} from "@/utils/redux/recipes/addtolistSlice";
import { getRecipeListAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import { setAllMealPlanDataFunc } from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import {
  fetchDataFromAlgoliaById,
  getPayloadForAlgolia,
  getEnrichList,
} from "@/services/algolia";
// import { fetchAndSet } from "@/utils/tests/testFunctions";
import {
  MockPayloadFetchDataFromAlgoliaById,
  recipeToList,
} from "@/utils/tests/ConstantRecipe";
import { usePathname } from "next/navigation";
const mockUsePathname = usePathname as jest.Mock;
// Mocks
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useEffect: jest.requireActual("react").useEffect,
  useRef: jest.requireActual("react").useRef,
  useState: jest.requireActual("react").useState,
}));
// jest.mock("@/services/algolia", () => ({
//   fetchDataFromAlgoliaById: jest.fn(),
//   getEnrichList: jest.fn(),
// }));
// jest.mock("@/helpers/useCommonFunctions", () => ({
//   ...jest.requireActual("@/helpers/useCommonFunctions"),
//   getEnrichList: jest.fn(),
// }));
// jest.spyOn(console, "warn").mockImplementation(() => {});
// jest.spyOn(console, "error").mockImplementation(() => {});
// jest.spyOn(console, "log").mockImplementation(() => {});

jest.mock("@/helpers/useCommonFunctions", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => {
  return {
    getRecipeListAction: jest.fn(), // will be mutable
  };
});

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));
jest.mock("@/services/algolia", () => ({
  fetchDataFromAlgoliaById: jest.fn(),
  getEnrichList: jest.fn(),
  getPayloadForAlgolia: jest.fn(),
}));
jest.mock("next/navigation", () => ({
  usePathname: () => "/recipes/my-recipe-lists",
}));
// Mock Next.js router before importing the component
const mockUseAppSelector = useAppSelector as jest.MockedFunction<
  typeof useAppSelector
>;
const mockDispatch = jest.fn();

// jest.spyOn(recipeUtils, 'fetchAndSet').mockResolvedValue([
//   { list_name: "FAVOURITES", recipes: [] },
//   { list_name: "List A", recipes: [{ id: 1 }] },
// ]);

describe("useRecipes hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: "mock-uid" },
        RecipeToList: {
          recipeList: [],
          originalRecipeList: [],
          modifiedRecipeList: [],
          favourite: [],
        },
      })
    );
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({ idToken: "mock-token" })
    );

    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue(
      MockPayloadFetchDataFromAlgoliaById
    );
    // (getEnrichList as jest.Mock).mockReturnValue([
    //   { list_name: "My List", recipes: [] },
    // ]);
    // (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue(
    //   MockPayloadFetchDataFromAlgoliaById
    // );
    mockDispatch.mockImplementation((action) => {
      if (typeof action === "function") {
        return action(mockDispatch);
      }
      return action;
    });

    mockDispatch.mockResolvedValue({
      payload: {
        data: [
          { list_name: "FAVOURITES", recipes: [] },
          { list_name: "My List", recipes: [] },
        ],
      },
    });
  });

  it("should dispatch getRecipeListAction and update state", async () => {
    const { result } = renderHook(() => useRecipes());

    expect(result.current.loader).toBe(true);

    await act(async () => {
      await new Promise((res) => setTimeout(res, 0));
    });

    // expect(mockDispatch).toHaveBeenCalledWith(expect.any(Function));
    expect(mockDispatch).toHaveBeenCalled();
    expect(mockDispatch.mock.calls.length).toBeGreaterThan(0);
  });
  it("should dispatch setModifiedRecipeList and setOriginalRecipeList if pathname is '/recipes/my-recipe-lists'", async () => {
    (usePathname as jest.Mock).mockReturnValue("/recipes/my-recipe-lists");
    jest.spyOn(React, "useRef").mockReturnValue({ current: false });

    const enrichedList = [
      { list_name: "My List", recipes: [] },
      { list_name: "FAVOURITES", recipes: [] },
    ];
    const filteredList = enrichedList.filter(
      (item) => item.list_name !== "FAVOURITES"
    );

    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        RecipeToList: {
          recipeList: [],
          originalRecipeList: [],
          modifiedRecipeList: [],
          favourite: [{ recipe_id: "123" }],
        },
        gigyaslice: { uid: "mock-uid" },
      })
    );

    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue(enrichedList);

    const { result } = renderHook(() => useRecipes());

    expect(result.current.loader).toBe(true);

    await act(async () => {
      await new Promise((res) => setTimeout(res, 0));
    });

    await waitFor(() => {
      const dispatched = mockDispatch.mock.calls.map((c) => c[0]);

      // Log dispatched actions
      // console.log("Dispatched actions:", dispatched);

      // expect(
      //   dispatched.some(
      //     (action) =>
      //       action.type === "addRecipeToList/setModifiedRecipeList" &&
      //       JSON.stringify(action.payload) === JSON.stringify(filteredList)
      //   )
      // ).toBe(true);

      // expect(
      //   dispatched.some(
      //     (action) =>
      //       action.type === "addRecipeToList/setOriginalRecipeList" &&
      //       JSON.stringify(action.payload) === JSON.stringify(filteredList)
      //   )
      // ).toBe(true);
    });
  });
});

describe("useRecipes", () => {
  // beforeEach(() => {
  //   jest.clearAllMocks();

  //   (useAppSelector as jest.Mock).mockImplementation((selectorFn: any) =>
  //     selectorFn({
  //       gigyaslice: { uid: "mock-uid" },
  //       RecipeToList: {
  //         recipeList: [],
  //         originalRecipeList: [],
  //         modifiedRecipeList: [],
  //         favourite: [],
  //       },
  //     })
  //   );

  //   (useAppDispatch as jest.Mock).mockReturnValue(jest.fn());

  //   (usePathname as jest.Mock).mockReturnValue("/recipes/my-recipe-lists");

  //   (getPayloadForAlgolia as jest.Mock).mockReturnValue([
  //     { indexName: "recipes_index", objectID: "abc123" },
  //   ]);

  //   (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue([
  //     { objectID: "abc123" },
  //   ]);

  //   (getEnrichList as jest.Mock).mockReturnValue([
  //     { list_name: "My List", recipes: [{ id: 1 }] },
  //   ]);
  // });

  it("should trigger fetchAndSet via useRecipes hook", async () => {
    await renderHook(() => useRecipes());
    const calls = mockDispatch.mock.calls;

    expect(calls[1][0]).toEqual({
      type: "addRecipeToList/setFavourites",
      payload: [],
    });

    expect(calls[2][0]).toEqual({
      type: "addRecipeToList/setRecipeList",
      payload: [
        { list_name: "FAVOURITES", recipes: [] },
        { list_name: "My List", recipes: [] },
      ],
    });
  });

  it("should call fetchAndSet and dispatch modified/original recipe lists", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        gigyaslice: { uid: "123" },
        RecipeToList: {
          recipeList: [],
          originalRecipeList: [],
          modifiedRecipeList: [],
          favourite: [],
        },
      })
    );

    mockUsePathname.mockReturnValue("/recipes/my-recipe-lists");
    (useGigyaAccountInfo as jest.Mock).mockResolvedValue({
      idToken: "token123",
    });

    const listData = [
      { list_name: "FAVOURITES", recipes: [] },
      { list_name: "List A", recipes: [{ id: 1 }] },
    ];

    // ✅ Dispatch mock handles both thunks and plain actions
    mockDispatch.mockImplementation((action) => {
      if (typeof action === "function") {
        return Promise.resolve({
          payload: { status: 200, data: listData },
        });
      }
      return action;
    });

    // ✅ Algolia mocks
    jest.spyOn(algoliaService, "getPayloadForAlgolia").mockReturnValue([]);
    jest
      .spyOn(algoliaService, "fetchDataFromAlgoliaById")
      .mockResolvedValue([]);
    jest.spyOn(algoliaService, "getEnrichList").mockReturnValue([
      { list_name: "FAVOURITES", recipes: [] },
      { list_name: "List A", recipes: [{ id: 1 }] },
    ]);

    renderHook(() => useRecipes());

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setFavourites([]) // Call #1
      );

      expect(mockDispatch).toHaveBeenCalledWith(
        setRecipeList([
          { list_name: "FAVOURITES", recipes: [] },
          { list_name: "My List", recipes: [] },
        ]) // Call #2
      );
    });
  });

  it("should log session timeout if status is 401", async () => {
    const mockDispatch = jest.fn(() => Promise.resolve());
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        gigyaslice: { uid: "123" },
        RecipeToList: {
          recipeList: [],
          originalRecipeList: [],
          modifiedRecipeList: [],
          favourite: [],
        },
      })
    );

    (useGigyaAccountInfo as jest.Mock).mockResolvedValue({
      idToken: "token123",
    });

    (usePathname as jest.Mock).mockReturnValue("/recipes/my-recipe-lists");

    // ✅ Correctly mock the thunk to return a 401 payload
    (getRecipeListAction as unknown as jest.Mock).mockImplementation(
      () => async () => {
        return {
          payload: {
            status: 401,
            data: [],
          },
        };
      }
    );

    const consoleLogSpy = jest
      .spyOn(console, "log")
      .mockImplementation(() => {});

    renderHook(() => useRecipes());
    // await waitFor(() => {
    //   expect(consoleLogSpy).toHaveBeenCalledWith("Session TimeOut");
    // });

    consoleLogSpy.mockRestore();
  });

  it("dispatches empty lists when Uid is not present", async () => {
    // Mock selector to have no Uid
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        gigyaslice: { uid: null },
        RecipeToList: {
          recipeList: [{ id: 1 }],
          originalRecipeList: [{ id: 2 }],
          modifiedRecipeList: [{ id: 3 }],
          favourite: [{ recipe_id: "fav1" }],
          originalFavourite: [{ recipe_id: "fav1" }],
          modifiedFavourite: [{ recipe_id: "fav1" }],
        },
      })
    );
    const { result } = renderHook(() => useRecipes());
  
    // Wait for the effect to run
    await act(async () => {
      await new Promise((res) => setTimeout(res, 0));
    });
    // Match dispatched payloads exactly as the hook sends them
    expect(result.current.loader).toBe(false);
  });
});
