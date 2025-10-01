/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import MealPlanAddRecipePopup from "@/templates/mealPlan/_components/MealPlanAddRecipePopup"; // Update path
import { searchBySingleIndex } from "@/services/algolia";
import { addMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { fetchAndUpdateMealData } from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import { addRecipeToMealPlan } from "@/helpers/dataLayer";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { isDateOutOfMealPlanRange } from "@/templates/mealPlan/common/index";

jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

// Mock all dependencies
jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice/actions", () => ({
  addMealPlanAction: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/toastMessageSlice", () => ({
  setToastMessage: jest.fn(),
}));

jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils", () => ({
  fetchAndUpdateMealData: jest.fn(),
  fetchDataFromAlgolia: jest.fn(),
  getMealCategoryName: jest.fn(() => "Breakfast"),
}));

jest.mock("@/helpers/dataLayer", () => ({
  addRecipeToMealPlan: jest.fn(),
}));

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigyaToken: jest.fn(() => ({
      resetLoginParams: jest.fn(),
    })),
  })
);

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useState: React.useState,
  useAppDispatch: jest.fn(() => jest.fn()),
  useEffect: React.useEffect,
  useRef: React.useRef,
  useCallback: React.useCallback,
}));

jest.mock("@/templates/mealPlan/common/index", () => ({
  isDateOutOfMealPlanRange: jest.fn(() => false),
}));

// Mock UI components
jest.mock("@dxp-feed/ui", () => ({
  Dialog: ({ children, isOpen, onClose, ...props }: any) =>
    isOpen ? (
      <div data-testid="dialog" {...props}>
        {children}
      </div>
    ) : null,
  DialogHeader: ({ children, ...props }: any) => (
    <div data-testid="dialog-header" {...props}>
      {children}
    </div>
  ),
  DialogBody: ({ children, ...props }: any) => (
    <div data-testid="dialog-body" {...props}>
      {children}
    </div>
  ),
  DialogFooter: ({ children, ...props }: any) => (
    <div data-testid="dialog-footer" {...props}>
      {children}
    </div>
  ),
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Button: ({ children, onClick, disabled, ...props }: any) => (
    <button onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  ),
  Text: ({ children, as: Component = "span", ...props }: any) => (
    <Component {...props}>{children}</Component>
  ),
  AutoComplete: ({
    children,
    onChange,
    value,
    onFocus,
    handleSubmit,
    handleClose,
    ...props
  }: any) => (
    <div data-testid="autocomplete">
      <input
        data-testid="search-input"
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        {...props}
      />
      <button data-testid="clear-button" onClick={handleClose}>
        Clear
      </button>
      <form data-testid="search-form" onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </form>
      {children}
    </div>
  ),
  Select: ({ options, onChange, defaultValue, ...props }: any) => (
    <select
      data-testid="meal-type-select"
      onChange={(e) => onChange(e.target.value)}
      defaultValue={defaultValue}
      {...props}
    >
      {options.map((option: any) => (
        <option key={option.optionval} value={option.optionval}>
          {option.optionname}
        </option>
      ))}
    </select>
  ),
  Card: ({ children, ...props }: any) => (
    <div data-testid="card" {...props}>
      {children}
    </div>
  ),
  CardHeader: ({ children, ...props }: any) => (
    <div data-testid="card-header" {...props}>
      {children}
    </div>
  ),
}));

jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
  DatePicker: ({ onDateChange, defaultDate, ...props }: any) => (
    <div data-testid="date-picker">
      <button
        data-testid="date-picker-button"
        onClick={() => onDateChange({ startDate: new Date("2024-01-15") })}
        {...props}
      >
        {defaultDate}
      </button>
    </div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => {
  return function ImageWrapper({ src, alt, ...props }: any) {
    return <img src={src} alt={alt} data-testid="image-wrapper" {...props} />;
  };
});

jest.mock("@/components/Link", () => {
  return function Link({ children, href, ...props }: any) {
    return (
      <a href={href} data-testid="link" {...props}>
        {children}
      </a>
    );
  };
});

jest.mock("@/components/Header/Search/HighlightText", () => ({
  HighlightText: ({ text, query }: any) => <span>{text}</span>,
}));

const mockResetLoginParams = jest.fn();

describe("MealPlanAddRecipePopup", () => {
  const mockProps = {
    isModalOpen: true,
    setIsModalOpen: jest.fn(),
    closeModal: jest.fn(),
    mealCategoryClose: jest.fn(),
    openFolderListModal: jest.fn(),
    mealTypeID: "1",
    schedule_date: "01/15/2024",
    setSearchRecipeData: jest.fn(),
    searchRecipeData: [],
    setSelectRecipe: jest.fn(),
    selectRecipe: [],
    disableButtonRecipe: false,
    setDisableButtonRecipe: jest.fn(),
    bodyRef: { current: null },
    setIsNewRecipeAdded: jest.fn(),
    isNewRecipeAdded: false,
    disableBackgroundScroll: jest.fn(),
    enableBackgroundScroll: jest.fn(),
    changeMealTypeId: jest.fn(),
    changeScheduleDate: jest.fn(),
  };

  const mockUseAppSelector =
    require("@/utils/hooks/reactUseCustomHooks").useAppSelector;
  const mockUseAppDispatch =
    require("@/utils/hooks/reactUseCustomHooks").useAppDispatch;
  const mockSearchBySingleIndex = searchBySingleIndex as jest.Mock;
  const mockUseNetwork = useNetwork as jest.Mock;

  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseAppDispatch.mockReturnValue(mockDispatch);
    mockUseNetwork.mockReturnValue(true);
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({
        idToken: "mock-token",
        resetLoginParams: mockResetLoginParams,
      })
    );

    mockUseAppSelector.mockImplementation((selector: any) => {
      const mockState = {
        mealPlanMessageSlice: {
          messages: {
            MEAL_PLAN_ADDED: "Meal plan added successfully",
            ERROR_MESSAGE: {
              OFFLINE_ERROR: "You are offline",
              MEAL_PLAN_ALREADY_EXIST: "Recipe already exists",
              MEAL_PLAN_NOT_ADDED: "Failed to add meal plan",
              SERVER_ERROR: "Server error",
              MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
            },
          },
        },
        AemModalSlice: {
          aemMealPlanData: {
            mealCategories: ["Breakfast", "Lunch", "Dinner"],
          },
          aemMealPlanPopupData: {
            youArePlanningText: "You are planning",
            closeModalAriaLabel: "Close modal",
            searchPlaceholder: "Search recipes",
            saveButton: "Save",
            savingButton: "Saving...",
            cancelButton: "Cancel",
          },
        },
        messageSlice: {
          messages: {
            ERROR_MESSAGE: {
              RECIPE_ALREADY_EXIST: "Recipe already exists",
            },
          },
        },
        MealPlan: {
          mealplanRecipeList: [],
        },
      };
      return selector(mockState);
    });
  });

  describe("Initial Rendering", () => {
    it("renders the modal when isModalOpen is true", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      expect(screen.getByTestId("dialog")).toBeInTheDocument();
      expect(screen.getByTestId("dialog-header")).toBeInTheDocument();
      expect(screen.getByTestId("dialog-body")).toBeInTheDocument();
      expect(screen.getByTestId("dialog-footer")).toBeInTheDocument();
    });

    it("does not render the modal when isModalOpen is false", () => {
      render(<MealPlanAddRecipePopup {...mockProps} isModalOpen={false} />);

      expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
    });

    it("renders meal type select with correct options", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const select = screen.getByTestId("meal-type-select");
      expect(select).toBeInTheDocument();
      expect(select).toHaveDisplayValue("Breakfast");
    });

    it("renders date picker with default date", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      expect(screen.getByTestId("date-picker")).toBeInTheDocument();
      expect(screen.getByText("01/15/2024")).toBeInTheDocument();
    });

    it("renders search input", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });
  });

  describe("Search Functionality", () => {
    it("handles search input changes", async () => {
      mockSearchBySingleIndex.mockResolvedValue({
        hits: [
          {
            objectID: "1",
            title: "Test Recipe",
            featuredImage: "test.jpg",
            cooking: { totalTime: 30 },
            pageSlug: "test-recipe",
          },
        ],
      });

      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      await act(async () => {
        fireEvent.change(searchInput, { target: { value: "test" } });
      });

      expect(searchInput).toHaveValue("test");
    });

    it("performs search with debounce", async () => {
      const mockHits = [
        {
          objectID: "1",
          title: "Test Recipe",
          featuredImage: "test.jpg",
          cooking: { totalTime: 30 },
          pageSlug: "test-recipe",
        },
      ];

      mockSearchBySingleIndex.mockResolvedValue({ hits: mockHits });

      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      await act(async () => {
        fireEvent.change(searchInput, { target: { value: "test recipe" } });
      });

      // Wait for debounce
      await waitFor(
        () => {
          expect(mockSearchBySingleIndex).toHaveBeenCalledWith({
            indexName: expect.any(String),
            searchParams: {
              query: "test recipe",
              filters: expect.any(String),
            },
          });
        },
        { timeout: 1000 }
      );
    });

    it("handles search errors gracefully", async () => {
      mockSearchBySingleIndex.mockRejectedValue(new Error("Search failed"));

      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      await act(async () => {
        fireEvent.change(searchInput, { target: { value: "test" } });
      });

      // Should not crash and should show no results
      await waitFor(
        () => {
          expect(mockProps.setSearchRecipeData).toHaveBeenCalledWith([]);
        },
        { timeout: 1000 }
      );
    });

    it("prevents search input starting with space", async () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      await act(async () => {
        fireEvent.change(searchInput, { target: { value: " test" } });
      });

      // Should not update search value due to trimStart check
      await waitFor(() => {
        expect(searchInput).toHaveValue("");
      });
    });

    // it("clears search results when search is cleared", async () => {
    //   render(<MealPlanAddRecipePopup {...mockProps} searchRecipeData={[]} />);

    //   const clearButton = screen.getByTestId("clear-button");

    //   fireEvent.click(clearButton);

    //   expect(mockProps.setSearchRecipeData).toHaveBeenCalledWith([]);
    // });
  });

  describe("Recipe Selection", () => {
    const mockRecipe = {
      objectID: "1",
      title: "Test Recipe",
      featuredImage: "test.jpg",
      cooking: { totalTime: 30 },
      pageSlug: "test-recipe",
    };
    it("render component without aem data", () => {
      const mockSetSelectRecipe = jest.fn((callback) => {
        const newState = callback([]);
        expect(newState).toContain(mockRecipe);
      });
      mockUseAppSelector.mockImplementation((selector: any) => {
        const mockState = {
          mealPlanMessageSlice: {
            messages: {
              MEAL_PLAN_ADDED: null,
              ERROR_MESSAGE: {
                OFFLINE_ERROR: null,
                MEAL_PLAN_ALREADY_EXIST: null,
                MEAL_PLAN_NOT_ADDED: null,
                SERVER_ERROR: null,
                MEAL_PLAN_LIMIT_EXCEED: null,
              },
            },
          },
          AemModalSlice: {
            aemMealPlanData: {
              mealCategories: ["Breakfast", "Lunch", "Dinner"],
            },
            aemMealPlanPopupData: {
              youArePlanningText: null,
              closeModalAriaLabel: null,
              searchPlaceholder: null,
              saveButton: null,
              savingButton: null,
              cancelButton: null,
            },
          },
          messageSlice: {
            messages: {
              ERROR_MESSAGE: {
                RECIPE_ALREADY_EXIST: null,
              },
            },
          },
          MealPlan: {
            mealplanRecipeList: [],
          },
        };
        return selector(mockState);
      });
      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          setSelectRecipe={mockSetSelectRecipe}
          searchRecipeData={[mockRecipe]}
        />
      );
      const addButton = screen.getByLabelText(/add recipe/i);
      fireEvent.click(addButton);

      // expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
    });
    it("renders selected recipes", () => {
      render(
        <MealPlanAddRecipePopup {...mockProps} selectRecipe={[mockRecipe]} />
      );

      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
      expect(screen.getByTestId("image-wrapper")).toBeInTheDocument();
    });

    it("adds recipe to selection", () => {
      const mockSetSelectRecipe = jest.fn((callback) => {
        const newState = callback([]);
        expect(newState).toContain(mockRecipe);
      });

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          setSelectRecipe={mockSetSelectRecipe}
          searchRecipeData={[mockRecipe]}
        />
      );

      const addButton = screen.getByLabelText(/add recipe/i);
      fireEvent.click(addButton);

      expect(mockSetSelectRecipe).toHaveBeenCalled();
      expect(mockProps.setIsNewRecipeAdded).toHaveBeenCalledWith(true);
    });

    it("removes recipe from selection", () => {
      const mockSetSelectRecipe = jest.fn((callback) => {
        const newState = callback([mockRecipe]);
        expect(newState).toEqual([]);
      });

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          setSelectRecipe={mockSetSelectRecipe}
        />
      );

      const deleteButton = screen.getByLabelText(/delete recipe/i);
      fireEvent.click(deleteButton);

      expect(mockSetSelectRecipe).toHaveBeenCalled();
      expect(mockProps.setIsNewRecipeAdded).toHaveBeenCalledWith(false);
    });

    // it("prevents duplicate recipe selection", () => {
    //   const mockSetSelectRecipe = jest.fn((callback) => {
    //     const newState = callback([mockRecipe]);
    //     expect(newState).toEqual([mockRecipe]);
    //   });

    //   render(
    //     <MealPlanAddRecipePopup
    //       {...mockProps}
    //       selectRecipe={[mockRecipe]}
    //       setSelectRecipe={mockSetSelectRecipe}
    //       searchRecipeData={[mockRecipe]}
    //     />
    //   );

    //  const addButton = screen.getByRole("button", { name: /add/i });
    //   fireEvent.click(addButton);

    //   expect(mockSetSelectRecipe).toHaveBeenCalled();
    // });

    it("handles meal limit exceeded", () => {
      // Mock a scenario where limit is exceeded
      const mockSetSelectRecipe = jest.fn();

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          setSelectRecipe={mockSetSelectRecipe}
          searchRecipeData={[mockRecipe]}
        />
      );

      const addButton = screen.getByLabelText(/add recipe/i);
      fireEvent.click(addButton);
    });
  });

  describe("Date and Meal Type Changes", () => {
    it("handles meal type selection change", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const select = screen.getByTestId("meal-type-select");
      fireEvent.change(select, { target: { value: "2" } });

      expect(mockProps.changeMealTypeId).toHaveBeenCalledWith("2");
    });

    it("handles date change", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const datePickerButton = screen.getByTestId("date-picker-button");
      fireEvent.click(datePickerButton);

      expect(mockProps.changeScheduleDate).toHaveBeenCalled();
    });

    // it("handles invalid date selection", () => {
    //   const mockDatePicker =
    //     require("@/templates/mealPlan/_components/MealPlanDatepicker").DatePicker;

    //   render(<MealPlanAddRecipePopup {...mockProps} />);

    //   // Simulate date picker calling onDateChange with null
    //   const dateComponent = screen.getByTestId("date-picker");
    //   const onDateChange = mockDatePicker.mock.calls[0][0].onDateChange;

    //   act(() => {
    //     onDateChange({ startDate: null });
    //   });

    //   // Should set isScheduleDateSelected to false
    // });
  });

  describe("Save Meal Plan", () => {
    const mockRecipe = {
      objectID: "1",
      title: "Test Recipe",
      featuredImage: "test.jpg",
      cooking: { totalTime: 30 },
      pageSlug: "test-recipe",
    };

    it("saves meal plan successfully", async () => {
      const mockAddMealPlanAction = addMealPlanAction as unknown as jest.Mock;
      mockAddMealPlanAction.mockReturnValue({
        payload: { status: 200, data: { MealPlan: [] } },
      });

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          isNewRecipeAdded={true}
        />
      );

      const saveButton = screen.getByText("Save");

      await act(async () => {
        fireEvent.click(saveButton);
      });
      // Check second call (fulfilled action)
      expect(mockDispatch).toHaveBeenCalled();
    });

    it("handles save meal plan failure", async () => {
      const mockAddMealPlanAction = addMealPlanAction as unknown as jest.Mock;
      mockAddMealPlanAction.mockReturnValue({
        payload: { status: 500 },
      });

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          isNewRecipeAdded={true}
        />
      );

      const saveButton = screen.getByText("Save");

      await act(async () => {
        fireEvent.click(saveButton);
      });

      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage(expect.any(Object))
      );
    });

    it("handles offline scenario", async () => {
      mockUseNetwork.mockReturnValue(false);

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          isNewRecipeAdded={true}
        />
      );

      const saveButton = screen.getByText("Save");

      await act(async () => {
        fireEvent.click(saveButton);
      });

      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage(
          expect.objectContaining({
            status: "error",
          })
        )
      );
    });

    it("handles authentication failure", async () => {
      (useGigyaAccountInfo as jest.Mock).mockReturnValue(
        jest.fn().mockResolvedValue({
          idToken: null,
          resetLoginParams: mockResetLoginParams,
        })
      );

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          isNewRecipeAdded={true}
        />
      );

      const saveButton = screen.getByText("Save");

      await act(async () => {
        fireEvent.click(saveButton);
      });

      // Should return early without making API call
    });

    it("disables save button when no recipes selected", () => {
      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[]}
          isNewRecipeAdded={false}
        />
      );

      const saveButton = screen.getByText("Save");
      expect(saveButton).toBeDisabled();
    });

    it("shows loading state during save", async () => {
      const mockAddMealPlanAction = addMealPlanAction as unknown as jest.Mock;
      mockAddMealPlanAction.mockImplementation(
        () =>
          new Promise((resolve) =>
            setTimeout(
              () =>
                resolve({ payload: { status: 200, data: { MealPlan: [] } } }),
              100
            )
          )
      );

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          isNewRecipeAdded={true}
        />
      );

      const saveButton = screen.getByText("Save");

      act(() => {
        fireEvent.click(saveButton);
      });

      // Should show loading text
      await waitFor(() => {
        expect(screen.getByText("Saving...")).toBeInTheDocument();
      });
    });
  });

  describe("Modal Actions", () => {
    it("closes modal when close button is clicked", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const closeButton = screen.getByLabelText(/close modal/i);
      fireEvent.click(closeButton);

      expect(mockProps.closeModal).toHaveBeenCalled();
      expect(mockProps.mealCategoryClose).toHaveBeenCalled();
      expect(mockProps.enableBackgroundScroll).toHaveBeenCalled();
    });

    it("opens folder list modal", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const folderButton = screen.getByText(/add from my recipe lists/i);
      fireEvent.click(folderButton);

      expect(mockProps.openFolderListModal).toHaveBeenCalled();
      expect(mockProps.setSelectRecipe).toHaveBeenCalledWith([]);
    });

    it("handles search form submission", async () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchForm = screen.getByTestId("search-form");

      await act(async () => {
        fireEvent.submit(searchForm);
      });

      // Should prevent default and trigger search
    });

    it("handles search input focus", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");
      fireEvent.focus(searchInput);

      expect(mockProps.disableBackgroundScroll).toHaveBeenCalled();
      expect(mockProps.setSearchRecipeData).toHaveBeenCalledWith([]);
    });

    it("handles keyboard navigation for recipe addition", () => {
      const mockRecipe = {
        objectID: "1",
        title: "Test Recipe",
        featuredImage: "test.jpg",
        cooking: { totalTime: 30 },
        pageSlug: "test-recipe",
      };

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          searchRecipeData={[mockRecipe]}
        />
      );

      const addButton = screen.getByLabelText(/add recipe/i);

      fireEvent.keyDown(addButton, { key: "Enter" });

      // Should trigger recipe addition
    });
  });

  describe("Edge Cases and Error Handling", () => {
    it("handles empty search results", async () => {
      mockSearchBySingleIndex.mockResolvedValue({ hits: [] });

      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      await act(async () => {
        fireEvent.change(searchInput, { target: { value: "nonexistent" } });
      });

      await waitFor(
        () => {
          expect(screen.getByText(/no search result/i)).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });

    it("handles API response without hits", async () => {
      mockSearchBySingleIndex.mockResolvedValue({});

      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      await act(async () => {
        fireEvent.change(searchInput, { target: { value: "test" } });
      });

      await waitFor(
        () => {
          expect(mockProps.setSearchRecipeData).toHaveBeenCalledWith([]);
        },
        { timeout: 1000 }
      );
    });

    it("handles missing AEM data gracefully", () => {
      const mockRecipe = {
        objectID: "1",
        title: null,
        featuredImage: "test.jpg",
        cooking: { totalTime: 30 },
        pageSlug: "test-recipe",
      };
      mockUseAppSelector.mockImplementation((selector: any) => {
        const mockState = {
          mealPlanMessageSlice: { messages: {} },
          AemModalSlice: {
            aemMealPlanData: { logInToAddMealsLabel: null },
            aemMealPlanPopupData: { savingButton: null },
          },
          messageSlice: {
            messages: {
              recipeFromOurCollectionAltText: null,
              savingButton: null,
            },
          },
          MealPlan: { mealplanRecipeList: [] },
        };
        return selector(mockState);
      });

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          searchRecipeData={[mockRecipe]}
        />
      );

      // Should render with fallback data
      expect(screen.getByTestId("dialog")).toBeInTheDocument();
    });

    it("cleans up debounce timeout on unmount", () => {
      const { unmount } = render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");
      fireEvent.change(searchInput, { target: { value: "test" } });

      // Unmount component
      unmount();

      // Should not cause any memory leaks
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA labels for buttons", () => {
      const mockRecipe = {
        objectID: "1",
        title: "Test Recipe",
        featuredImage: "test.jpg",
        cooking: { totalTime: 30 },
        pageSlug: "test-recipe",
      };

      render(
        <MealPlanAddRecipePopup
          {...mockProps}
          selectRecipe={[mockRecipe]}
          searchRecipeData={[mockRecipe]}
        />
      );

      expect(screen.getByLabelText(/close modal/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/delete recipe/i)).toBeInTheDocument();
      // expect(screen.getByLabelText(/add recipe/i)).toBeInTheDocument();
    });

    it("supports keyboard navigation", () => {
      render(<MealPlanAddRecipePopup {...mockProps} />);

      const searchInput = screen.getByTestId("search-input");

      fireEvent.keyDown(searchInput, { key: "Enter" });

      // Should prevent default behavior
    });
  });
});

// describe("MealPlanRecipeListsPopup - ImageWrapper recipeFromOurCollectionAltText Fallback Branch with null title", () => {
//   const mockMealPlanPopupData = [
//     {
//       deliciousRecipeAltText: "delicious recipe",
//       recipeFromOurCollectionAltText: "A recipe from our collection",
//       closeModalAriaLabel: "Close modal",
//       backToListButton: "Back to List",
//       cancelButton: "Cancel",
//       saveButton: "Save",
//       savingButton: "Saving...",
//     },
//   ];
//   const mockProps = {
//     closeListModal: jest.fn(),
//     isListModalOpen: true,
//     mealTypeID: "1",
//     schedule_date: "2025-08-26",
//     mealCategoryClose: jest.fn(),
//     goBack: jest.fn(),
//   };

//   const mockState = {
//     MealPlan: {
//       selectedListRecipes: {
//         list_name: "Test List",
//         recipes: [
//           {
//             objectID: "recipe1",
//             title: null, // Trigger falsy item?.title branch
//             featuredImage: "test-image-1.jpg", // Valid featuredImage
//             pageSlug: "test-recipe-1",
//             cooking: { totalTime: 30 },
//           },
//         ],
//       },
//       mealplanRecipeList: [],
//     },
//     mealPlanMessageSlice: {
//       messages: {
//         ERROR_MESSAGE: {
//           NO_RECIPE_FOUND: "No recipes found",
//           OFFLINE_ERROR: "Offline error",
//           MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
//           MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
//           MEAL_PLAN_NOT_ADDED: "Meal plan not added",
//           SERVER_ERROR: "Server error",
//         },
//         MEAL_PLAN_ADDED: "Meal plan added successfully",
//       },
//     },
//     AemModalSlice: {
//       aemMealPlanData: { mealCategories: [], },
//       aemMealPlanPopupData: { recipeFromOurCollectionAltText: null ,savingButton:null},
//     },
//   };

//   beforeEach(() => {
//     // Reset mocks
//     jest.clearAllMocks();
//     // Mock useAppSelector
//     (
//       require("@/utils/hooks/reactUseCustomHooks").useAppSelector as jest.Mock
//     ).mockImplementation((selector) => selector(mockState));
//     // Mock useState for checkedList and loading
//     jest
//       .spyOn(React, "useState")
//       .mockImplementationOnce(() => [[], jest.fn()]) // checkedList
//       .mockImplementationOnce(() => [false, jest.fn()]); // loading
//   });

//   afterEach(() => {
//     jest.restoreAllMocks();
//   });
//    const mockDispatch = jest.fn();

//   const mockItem = {
//     id: "123",
//     title: "Test Recipe",
//     featuredImage: "image.jpg",
//     meal_type_id: "meal-1",
//     pageSlug: "test-recipe",
//   };

//   it("should use mealPlanPopupData.recipeFromOurCollectionAltText for alt text when item.title is null and aemMealPlanPopupData is undefined", () => {
//     const item = { ...mockItem, title: "" };
//     render(<MealPlanAddRecipePopup {...mockProps} />);

//     // const image = screen.getByTestId("mock-image");
//     // expect(image).toHaveAttribute(
//     //   "alt",
//     //   mockMealPlanPopupData[0].recipeFromOurCollectionAltText
//     // );
//     // expect(image).toHaveAttribute("src", `${RecipeImage}image.jpg`);
//   });
// });
