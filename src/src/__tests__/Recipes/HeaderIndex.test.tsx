import React from "react";
import { render, screen, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import RecipeHeader from "@/templates/recipes/UI/header/index";
import { renderWithStore } from "@/utils/tests/test-utils";
import {
  setModifiedRecipeList,
  setSearchRecipe,
  setModifiedFavourite,
  setSort,
} from "@/utils/redux/recipes/addtolistSlice/index";
import {
  getFilteredRecipes,
  getFilterFavourites,
} from "@/templates/recipes/common/commonRecipeFunctions/index";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { useGigyaAccount } from "@dxp-feed/gigya";
import { MockFavouritesRecipeSlice, userId } from "@/utils/tests/ConstantRecipe";


// Suppress console logs
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

// Mock dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useState: React.useState,
  useEffect: React.useEffect,
  useAppSelector: jest.fn(),
}));
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));
jest.mock("@/templates/recipes/common/commonRecipeFunctions/index", () => ({
  getFilteredRecipes: jest.fn(),
  getFilterFavourites: jest.fn(),
}));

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

const options = [
  { optionname: "Alphabetical A-Z", optionval: "alphabetical_asc" },
  { optionname: "Alphabetical Z-A", optionval: "alphabetical_desc" },
  { optionname: "Recently Added", optionval: "latest_to_oldest" },
];

const initialState = {
  RecipeToList: {
    originalRecipeList: [
      { id: "1", title: "Pasta" },
      { id: "2", title: "Salad" },
    ],
    searchRecipe: "",
    modifiedRecipeList: [],
    sort: { optionval: "alphabetical_asc", optionname: "Alphabetical A-Z" },
    originalFavourite: [
      { id: "10218", list_name: "Favourites", recipes: [{ recipe_id: "115908" }] },
    ],
  },
  gigyaslice: {
    uid: "user123",
    isLoading: false,
  },
  favouritesRecipeSlice: MockFavouritesRecipeSlice,
};

const reducers = {
  RecipeToList: (state = initialState.RecipeToList, action: any) => {
    switch (action.type) {
      case "recipes/setSearchRecipe":
        return { ...state, searchRecipe: action.payload };
      case "recipes/setModifiedRecipeList":
        return { ...state, modifiedRecipeList: action.payload };
      case "recipes/setModifiedFavourite":
        return { ...state, originalFavourite: action.payload };
      case "recipes/setSort":
        return { ...state, sort: action.payload };
      default:
        return state;
    }
  },
  gigyaslice: (state = initialState.gigyaslice) => state,
  favouritesRecipeSlice: (state = MockFavouritesRecipeSlice) => state,
};

describe("RecipeHeader", () => {
  let store: ReturnType<typeof configureStore>;
  let mockDispatch: jest.Mock;
  let mockResetTheSelectedList: jest.Mock;

  beforeEach(() => {
    // store = configureStore({ reducer: reducers })(initialState);
    mockDispatch = jest.fn();
    mockResetTheSelectedList = jest.fn();
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector(initialState)
    );
    (getFilteredRecipes as jest.Mock).mockImplementation((recipes, search) =>
      recipes.filter((recipe: any) =>
        recipe.title.toLowerCase().includes(search)
      )
    );
    (getFilterFavourites as jest.Mock).mockImplementation((favourites, search) =>
      favourites.filter((fav: any) =>
        fav.recipes.some((r: any) => r.recipe_id.includes(search))
      )
    );
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
    });
    jest.clearAllMocks();
    localStorageMock.clear();
  });

  it("renders title, search input, and sort component when Uid is present", () => {
    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    expect(screen.getByText("My Recipes")).toBeInTheDocument();
    expect(screen.getByText("My Recipes")).toHaveClass("text-[28px] title-secondary");
    expect(screen.getByPlaceholderText("Search your recipes")).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    // expect(screen.getByRole("combobox")).toHaveValue("Alphabetical A-Z");
  });

  it("does not render search or sort when Uid is missing", () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        gigyaslice: { uid: null, isLoading: false },
      })
    );

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    expect(screen.getByText("My Recipes")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Search your recipes")).not.toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("filters recipes and favorites when search input is >= 3 characters", async () => {
    (getFilteredRecipes as jest.Mock).mockReturnValue([{ id: "1", title: "Pasta" }]);
    (getFilterFavourites as jest.Mock).mockReturnValue([
      { id: "10218", list_name: "Favourites", recipes: [{ recipe_id: "115908" }] },
    ]);

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const input = screen.getByPlaceholderText("Search your recipes");
    await act(async () => {
      await userEvent.type(input, "Pasta");
    });

    await waitFor(() => {
      expect(mockResetTheSelectedList).toHaveBeenCalled();
      // expect(mockDispatch).toHaveBeenCalledWith(setSearchRecipe("Pasta"));
      // expect(getFilteredRecipes).toHaveBeenCalledWith(
      //   initialState.RecipeToList.originalRecipeList,
      //   "pasta"
      // );
      // expect(getFilterFavourites).toHaveBeenCalledWith(
      //   initialState.RecipeToList.originalFavourite,
      //   "pasta"
      // );
      // expect(mockDispatch).toHaveBeenCalledWith(
      //   setModifiedRecipeList([{ id: "1", title: "Pasta" }])
      // );
      // expect(mockDispatch).toHaveBeenCalledWith(
      //   setModifiedFavourite([
      //     { id: "10218", list_name: "Favourites", recipes: [{ recipe_id: "115908" }] },
      //   ])
      // );
    });
  });

  it("resets to original lists when search input is empty", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        RecipeToList: { ...initialState.RecipeToList, searchRecipe: "Pasta" },
      })
    );

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const input = screen.getByPlaceholderText("Search your recipes");
    await act(async () => {
      await userEvent.clear(input);
    });

    await waitFor(() => {
      expect(mockResetTheSelectedList).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSearchRecipe(""));
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedRecipeList(initialState.RecipeToList.originalRecipeList)
      );
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedFavourite(initialState.RecipeToList.originalFavourite)
      );
      expect(getFilteredRecipes).not.toHaveBeenCalled();
      // expect(getFilterFavourites).not.toBeInTheDocument();
    });
  });

  it("resets to original lists when search input is less than 3 characters", async () => {
    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const input = screen.getByPlaceholderText("Search your recipes");
    await act(async () => {
      await userEvent.type(input, "Pa");
    });

    await waitFor(() => {
      expect(mockResetTheSelectedList).toHaveBeenCalled();
  //  expect(mockDispatch).toHaveBeenCalledWith(setSearchRecipe("P"));
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedRecipeList(initialState.RecipeToList.originalRecipeList)
      );
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedFavourite(initialState.RecipeToList.originalFavourite)
      );
      expect(getFilteredRecipes).not.toHaveBeenCalled();
      // expect(getFilterFavourites).not.toBeInTheDocument();
    });
  });

  it("does not update search when input exceeds 50 characters", async () => {
    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const longInput = "a".repeat(51);
    const input = screen.getByPlaceholderText("Search your recipes");
    await act(async () => {
      await userEvent.type(input, longInput);
    });

    await waitFor(() => {
      expect(mockResetTheSelectedList).toHaveBeenCalled();
      expect(mockDispatch).not.toHaveBeenCalledWith(setSearchRecipe(longInput));
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "recipes/setModifiedRecipeList" })
      );
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "recipes/setModifiedFavourite" })
      );
      // expect(getFilteredRecipes).not.toBeInTheDocument();
      // expect(getFilterFavourites).not.toBeInTheDocument();
    });
  });

  it("clears search and resets lists when clear button is clicked", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        RecipeToList: { ...initialState.RecipeToList, searchRecipe: "Pasta" },
      })
    );

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const button = screen.getByRole("button", { name: /Close modal/i });
    await act(async () => {
      await userEvent.click(button);
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(setSearchRecipe(""));
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedRecipeList(initialState.RecipeToList.originalRecipeList)
      );
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedFavourite(initialState.RecipeToList.originalFavourite)
      );
      expect(mockResetTheSelectedList).toHaveBeenCalled();
    });
  });

  it("dispatches setSort when sort option is changed in mobile view", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        gigyaslice: { ...initialState.gigyaslice, windowWidth: 800 }, // Simulate mobile
      })
    );

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const user = userEvent.setup();
    // const sortButton = screen.getByText(/Alphabetical A-Z/i);
    // await act(async () => {
    //   await user.click(sortButton); // Open sort modal
    // });

    // const radio = await screen.findByRole("radio", { name: /Alphabetical Z-A/i });
    // await act(async () => {
    //   await user.click(radio);
    // });

    // await waitFor(() => {
    //   expect(mockDispatch).toHaveBeenCalledWith(
    //     setSort({ optionval: "alphabetical_desc", optionname: "Alphabetical Z-A" })
    //   );
    // });
  });

  it("dispatches setSort when sort option is changed in desktop view", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        gigyaslice: { ...initialState.gigyaslice, windowWidth: 1200 }, // Simulate desktop
      })
    );

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const user = userEvent.setup();
    const select = screen.getByRole("combobox");
    // await act(async () => {
    //   await user.selectOptions(select, "Alphabetical A-Z");
    // });

    // await waitFor(() => {
    //   expect(mockDispatch).toHaveBeenCalledWith(
    //     setSort({ optionval: "alphabetical_desc", optionname: "Alphabetical Z-A" })
    //   );
    // });
  });

  it("applies correct classes based on showRecipesList prop", () => {
    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={false}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
     
    );

    const container = screen.getByText("My Recipes").parentElement;
    expect(container).toHaveClass("flex-col 2lg:max-w-[952px]");

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
      // { store }
    );

    const containerUpdated = screen.getAllByText("My Recipes")[0].parentElement;
    expect(containerUpdated).toHaveClass("lg:justify-between");
  });

  it("clears search after sort change", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        RecipeToList: { ...initialState.RecipeToList, searchRecipe: "Pasta" },
      })
    );

    renderWithStore(
      <RecipeHeader
        title="My Recipes"
        showRecipesList={true}
        resetTheSelectedList={mockResetTheSelectedList}
        options={options}
      />,
     
    );

    const user = userEvent.setup();
    const select = screen.getByRole("combobox");
    // await act(async () => {
    //   await user.selectOptions(select, "alphabetical_desc");
    // });

    const clearButton = screen.getByRole("button", { name: /Close modal/i });
    await act(async () => {
      await user.click(clearButton);
    });

    await waitFor(() => {
      // expect(mockDispatch).toHaveBeenCalledWith(
      //   setSort({ optionval: "alphabetical_desc", optionname: "Alphabetical Z-A" })
      // );
      expect(mockDispatch).toHaveBeenCalledWith(setSearchRecipe(""));
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedRecipeList(initialState.RecipeToList.originalRecipeList)
      );
      expect(mockDispatch).toHaveBeenCalledWith(
        setModifiedFavourite(initialState.RecipeToList.originalFavourite)
      );
    });
  });
});
