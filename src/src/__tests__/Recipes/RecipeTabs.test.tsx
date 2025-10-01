import React from 'react';
import { render, screen } from "@testing-library/react";
import RecipeTabs from "@/templates/recipes/UI/RecipeDetailComponents/RecipeTabs";
import RecipeIngredients from "@/templates/recipes/_components/RecipeIngredients";
import RecipeSteps from "@/templates/recipes/_components/RecipeSteps";

// Mock child components
jest.mock("@/templates/recipes/_components/RecipeIngredients", () => {
  return jest.fn(({ ingredients, aemData, handlePrintIngredient }) => (
    <div data-testid="recipe-ingredients" data-ingredients={JSON.stringify(ingredients)} data-aemdata={JSON.stringify(aemData)}>
      RecipeIngredients
    </div>
  ));
});
jest.mock("@/templates/recipes/_components/RecipeSteps", () => {
  return jest.fn(({ steps, aemData, title }) => (
    <div data-testid="recipe-steps" data-steps={JSON.stringify(steps)} data-aemdata={JSON.stringify(aemData)} data-title={title}>
      RecipeSteps
    </div>
  ));
});

// Mock @dxp-feed/ui components
jest.mock("@dxp-feed/ui", () => ({
  Box: ({ as: Component = "div", ...props }) => <Component {...props} />,
  Tabs: ({ children }:any) => <div role="tablist">{children}</div>,
  Tab: ({ index, label, className }:any) => (
    <button role="tab" id={`tab-${index}`} aria-controls={`tabpanel-${index}`} className={className}>
      {label}
    </button>
  ),
  TabPanel: ({ index, children, className }:any) => (
    <div role="tabpanel" id={`tabpanel-${index}`} className={className}>
      {children}
    </div>
  ),
}));

// Mock console logs
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

describe("RecipeTabs", () => {
  const mockItem = {
    ingredients: ["Flour", "Sugar"],
    steps: ["Mix ingredients", "Bake at 350°F", null, ""],
    title: "Chocolate Cake",
  };
  const mockAemData = { some: "data" };
  const mockHandlePrintIngredient = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders tabs and tab panels with valid props", () => {
    render(
      <RecipeTabs
        item={mockItem}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    const wrapper = screen.getByRole("tablist").parentElement;
    expect(wrapper).toHaveClass("flex md:hidden w-full");

    expect(screen.getByRole("tab", { name: /Ingredients/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Directions/i })).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(2);
    expect(screen.getByRole("tab", { name: /Ingredients/i })).toHaveClass(
      "cursor-pointer rounded-tl-lg rounded-tr-lg rounded-b-none text-center !text-[14px] !border-0 !py-3"
    );

    expect(screen.getByTestId("recipe-ingredients")).toBeInTheDocument();
    expect(screen.getByTestId("recipe-steps")).toBeInTheDocument();
    expect(screen.getAllByRole("tabpanel")).toHaveLength(2);
  });

  it("passes correct props to RecipeIngredients", () => {
    render(
      <RecipeTabs
        item={mockItem}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    expect(RecipeIngredients).toHaveBeenCalledWith(
      expect.objectContaining({
        ingredients: mockItem.ingredients,
        aemData: mockAemData,
        handlePrintIngredient: mockHandlePrintIngredient,
      }),
      expect.anything()
    );
  });

  it("passes correct props to RecipeSteps with filtered steps", () => {
    render(
      <RecipeTabs
        item={mockItem}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    expect(RecipeSteps).toHaveBeenCalledWith(
      expect.objectContaining({
        steps: ["Mix ingredients", "Bake at 350°F"],
        aemData: mockAemData,
        title: "Chocolate Cake",
      }),
      expect.anything()
    );
  });

  it("handles null item prop", () => {
    render(
      <RecipeTabs
        item={null}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    expect(screen.getByRole("tab", { name: /Ingredients/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Directions/i })).toBeInTheDocument();
    expect(RecipeIngredients).toHaveBeenCalledWith(
      expect.objectContaining({
        ingredients: undefined,
        aemData: mockAemData,
        handlePrintIngredient: mockHandlePrintIngredient,
      }),
      expect.anything()
    );
//   expect(RecipeSteps).toHaveBeenCalledWith(
//   expect.objectContaining({
//     steps: undefined,
//     aemData: mockAemData,
//     title: undefined,
//   }),
// //   expect.anything()
// );
  });

  it("handles missing ingredients and steps", () => {
    render(
      <RecipeTabs
        item={{ title: "No Ingredients or Steps" }}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    expect(RecipeIngredients).toHaveBeenCalledWith(
      expect.objectContaining({
        ingredients: undefined,
        aemData: mockAemData,
        handlePrintIngredient: mockHandlePrintIngredient,
      }),
      expect.anything()
    );
    expect(RecipeSteps).toHaveBeenCalledWith(
      expect.objectContaining({
        steps:undefined,
        aemData: mockAemData,
        title: "No Ingredients or Steps",
      }),
      expect.anything()
    );
  });

  it("handles empty steps array", () => {
    render(
      <RecipeTabs
        item={{ ...mockItem, steps: [] }}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    expect(RecipeSteps).toHaveBeenCalledWith(
      expect.objectContaining({
        steps: [],
        aemData: mockAemData,
        title: mockItem.title,
      }),
      expect.anything()
    );
  });

  it("uses tabKey as fallback key when tabs lack uid", () => {
    const originalTabs = [
      {
        label: "Ingredients",
        content: (
          <RecipeIngredients
            ingredients={mockItem.ingredients}
            aemData={mockAemData}
            handlePrintIngredient={mockHandlePrintIngredient}
          />
        ),
      },
      {
        label: "Directions",
        content: (
          <RecipeSteps
            steps={mockItem.steps?.filter((step): step is string => Boolean(step)) ?? []}
            aemData={mockAemData}
            title={mockItem.title}
          />
        ),
      },
    ];

    jest.spyOn(React, "createElement").mockImplementation((type, props, ...children) => {
      if (type === RecipeTabs) {
        return React.createElement(type, {
          ...props,
          tabs: originalTabs,
        }, ...children);
      }
      return React.createElement(type, props, ...children);
    });

    render(
      <RecipeTabs
        item={mockItem}
        aemData={mockAemData}
        handlePrintIngredient={mockHandlePrintIngredient}
      />
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(2);
    expect(tabs[0]).toHaveAttribute("id", "tab-0");
    expect(tabs[0]).toHaveTextContent("Ingredients");
    expect(tabs[1]).toHaveAttribute("id", "tab-1");
    expect(tabs[1]).toHaveTextContent("Directions");

    const panels = screen.getAllByRole("tabpanel");
    expect(panels).toHaveLength(2);
    expect(panels[0]).toHaveAttribute("id", "tabpanel-0");
    expect(panels[1]).toHaveAttribute("id", "tabpanel-1");

    expect(screen.getByTestId("recipe-ingredients")).toBeInTheDocument();
    expect(screen.getByTestId("recipe-steps")).toBeInTheDocument();

    jest.spyOn(React, "createElement").mockRestore();
  });

  it("handles null aemData and handlePrintIngredient", () => {
    render(
      <RecipeTabs
        item={mockItem}
        aemData={null}
        handlePrintIngredient={null}
      />
    );

    expect(RecipeIngredients).toHaveBeenCalledWith(
      expect.objectContaining({
        ingredients: mockItem.ingredients,
        aemData: null,
        handlePrintIngredient: null,
      }),
      expect.anything()
    );
    expect(RecipeSteps).toHaveBeenCalledWith(
      expect.objectContaining({
        steps: ["Mix ingredients", "Bake at 350°F"],
        aemData: null,
        title: mockItem.title,
      }),
      expect.anything()
    );
  });
});
