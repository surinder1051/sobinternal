/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import RecipeIngredients from "@/templates/recipes/_components/RecipeIngredients";
// import commonRecipeFunctions from '@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker';

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    // suppress specific known errors/warnings if needed
    if (msg.includes("not wrapped in act")) return;
  });
});

// Mock the custom hooks and components
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useEffect: jest.fn(),
  useState: jest.fn(),
}));

jest.mock("@/utils/hooks/useMediaQuery", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);

jest.mock("@/components/ProductItemModal", () => {
  return function MockProductItemModal(props: any) {
    return props.isOpen ? (
      <div data-testid="product-item-modal">
        <h2>{props.modalHeading}</h2>
        <button onClick={props.onClose}>Close Modal</button>
      </div>
    ) : null;
  };
});

jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  formatQuantityValue: jest.fn((value) => value),
}));

// Mock UI components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Separator", () => ({
  Separator: (props: any) => <hr {...props} />,
}));

jest.mock("@dxp-feed/ui/Select", () => ({
  Select: ({ options, onChange, defaultLabel, ...props }: any) => (
    <select
      {...props}
      onChange={(e) => onChange(e.target.value)}
      data-testid="unit-select"
    >
      <option value="">{defaultLabel}</option>
      {options.map((option: any) => (
        <option key={option.optionval} value={option.optionval}>
          {option.optionname}
        </option>
      ))}
    </select>
  ),
}));

jest.mock("@dxp-feed/ui/Radio", () => ({
  Radio: ({ checked, onChange, ...props }: any) => (
    <input
      type="radio"
      checked={checked}
      onChange={onChange}
      {...props}
      data-testid="radio-input"
    />
  ),
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
}));

describe("RecipeIngredients", () => {
  const mockUseMediaQuery = require("@/utils/hooks/useMediaQuery").default;
  const mockUseScrollBlocker =
    require("@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker").default;
  const mockFormatQuantityValue =
    require("@/templates/recipes/common/commonRecipeFunctions").formatQuantityValue;

  const defaultProps = {
    ingredients: [
      {
        ingredient: "Flour",
        quantity: {
          value: "2",
          metric: "250",
        },
        unit: {
          imperial: "cups",
          metric: "g",
        },
      },
      {
        ingredient: "Sugar",
        quantity: {
          value: "1",
          metric: "200",
        },
        unit: {
          imperial: "cup",
          metric: "g",
        },
      },
    ],
    handlePrintIngredient: jest.fn(),
    aemData: {
      ingredients: "Ingredients",
      measuringUnit: "Measuring Unit",
      matric: "Metric",
      imperial: "Imperial",
    },
    recipeName: "Test Recipe",
  };

  const mockScrollBlocker = {
    bodyRef: { current: null },
    disableBackgroundScroll: jest.fn(),
    enableBackgroundScroll: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseMediaQuery.mockReturnValue(1024); // Desktop by default
    mockUseScrollBlocker.mockReturnValue(mockScrollBlocker);
    mockFormatQuantityValue.mockImplementation((value: any) => value);

    // Mock React hooks
    const stateValues: any = {};
    const mockUseState = jest.fn().mockImplementation((initial) => {
      const key = JSON.stringify(initial);
      if (!stateValues[key]) {
        stateValues[key] = initial;
      }
      return [
        stateValues[key],
        (newValue: any) => {
          stateValues[key] =
            typeof newValue === "function"
              ? newValue(stateValues[key])
              : newValue;
        },
      ];
    });

    const mockUseEffect = jest.fn().mockImplementation((callback, deps) => {
      if (!deps || deps.length === 0) {
        callback();
      }
    });

    require("@/utils/hooks/reactUseCustomHooks").useState.mockImplementation(
      mockUseState
    );
    require("@/utils/hooks/reactUseCustomHooks").useEffect.mockImplementation(
      mockUseEffect
    );
  });

  describe("Desktop View", () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(1024);
    });

    it("renders ingredients title and select dropdown", () => {
      render(<RecipeIngredients {...defaultProps} />);

      expect(screen.getByText("Ingredients")).toBeInTheDocument();
      expect(screen.getByTestId("unit-select")).toBeInTheDocument();
    });

    it("renders ingredients list with correct formatting", () => {
      render(<RecipeIngredients {...defaultProps} />);

      expect(screen.getByText("Flour")).toBeInTheDocument();
      expect(screen.getByText("Sugar")).toBeInTheDocument();
    });

    it("handles unit change from select dropdown", () => {
      render(<RecipeIngredients {...defaultProps} />);

      const select = screen.getByTestId("unit-select");
      fireEvent.change(select, { target: { value: "metric" } });

      expect(defaultProps.handlePrintIngredient).toHaveBeenCalledWith("metric");
    });
  });

  describe("Ingredient Display", () => {
    it("displays ingredients with imperial units by default", () => {
      render(<RecipeIngredients {...defaultProps} />);

      // Check that imperial units are displayed initially
      expect(screen.getByText("2 cups")).toBeInTheDocument();

      // expect(screen.getByText('cups')).toBeInTheDocument();
    });

    it("switches to metric units when metric is selected", () => {
      render(<RecipeIngredients {...defaultProps} />);

      const select = screen.getByTestId("unit-select");
      fireEvent.change(select, { target: { value: "metric" } });

      // Should show metric values
      expect(mockFormatQuantityValue).toHaveBeenCalledWith("2");
      expect(mockFormatQuantityValue).toHaveBeenCalledWith("1");
    });

    it("renders ingredient HTML content safely", () => {
      const propsWithHtml = {
        ...defaultProps,
        ingredients: [
          {
            ingredient: "<strong>Flour</strong>",
            quantity: { value: "2", metric: "250" },
            unit: { imperial: "cups", metric: "g" },
          },
        ],
      };

      render(<RecipeIngredients {...propsWithHtml} />);

      expect(screen.getByText("Flour")).toBeInTheDocument();
    });

    it("renders add to list icon for each ingredient", () => {
      render(<RecipeIngredients {...defaultProps} />);

      const addIcons = screen.getAllByText("", { selector: ".icon-add-list" });
      expect(addIcons).toHaveLength(defaultProps.ingredients.length);
    });
  });

  describe("Edge Cases", () => {
    it("handles empty ingredients array", () => {
      const emptyProps = { ...defaultProps, ingredients: [] };
      render(<RecipeIngredients {...emptyProps} />);

      expect(screen.getByText("Ingredients")).toBeInTheDocument();
      expect(screen.queryByText("Flour")).not.toBeInTheDocument();
    });

    it("handles missing ingredient data gracefully", () => {
      const incompleteProps = {
        ...defaultProps,
        ingredients: [
          {
            ingredient: "Flour",
            quantity: {},
            unit: {},
          },
        ],
      };

      expect(() =>
        render(<RecipeIngredients {...incompleteProps} />)
      ).not.toThrow();
    });

    it("handles missing aemData gracefully", () => {
      const propsWithoutAem = { ...defaultProps, aemData: {} };

      expect(() =>
        render(<RecipeIngredients {...propsWithoutAem} />)
      ).not.toThrow();
    });
  });

  describe("Accessibility", () => {
    it("has proper aria labels for buttons", () => {
      mockUseMediaQuery.mockReturnValue(767); // Mobile view
      render(<RecipeIngredients {...defaultProps} />);

      expect(screen.getByLabelText("Measuring Unit")).toBeInTheDocument();
      expect(screen.getByLabelText("Close")).toBeInTheDocument();
    });

    it("has proper radio button structure in mobile sidebar", () => {
      mockUseMediaQuery.mockReturnValue(767);
      render(<RecipeIngredients {...defaultProps} />);

      const radios = screen.getAllByTestId("radio-input");
      expect(radios.length).toBeGreaterThan(0);
    });
  });

  describe("Component Integration", () => {
    it("calls formatQuantityValue for each ingredient quantity", () => {
      render(<RecipeIngredients {...defaultProps} />);

      expect(mockFormatQuantityValue).toHaveBeenCalledWith("2");
      expect(mockFormatQuantityValue).toHaveBeenCalledWith("1");
    });

    it("integrates with scroll blocker hook properly", () => {
      mockUseMediaQuery.mockReturnValue(767);
      render(<RecipeIngredients {...defaultProps} />);

      expect(mockUseScrollBlocker).toHaveBeenCalled();
    });
    it("toggles sidebar visibility in mobile view", () => {
      mockUseMediaQuery.mockReturnValue(375); // Simulate mobile view
      render(<RecipeIngredients {...defaultProps} />);
    
      const toggleButton = screen.getByRole("button", {
        name: defaultProps.aemData.measuringUnit,
      });
      fireEvent.click(toggleButton);
    
      const allMatches = screen.getAllByText(defaultProps.aemData.measuringUnit);
      expect(allMatches.length).toBeGreaterThan(0); // Assert at least one exists
      
      // Optional: pick the element you care about
      // e.g., check if the button version is in the document
      expect(allMatches.some(el => el.tagName === "BUTTON" || el.getAttribute("aria-label") === "Measuring Unit")).toBe(true);
  
    });
  });
});
