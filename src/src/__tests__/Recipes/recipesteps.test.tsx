import { render, screen, fireEvent } from "@testing-library/react";
import "@/utils/tests/mockSetup";
import "@testing-library/jest-dom";
import RecipeSteps from "@/templates/recipes/_components/RecipeSteps";
import { usePathname } from "next/navigation";
import { getWithExpiry, setWithExpiry } from "@/templates/recipes/common/commonRecipeFunctions/localStorageWithExpiry";
import { calculateProgress } from "@/templates/recipes/common/commonRecipeFunctions";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

// Mock React hooks from reactUseCustomHooks
jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actualReact = jest.requireActual("react");
  return {
    useCallback: actualReact.useCallback,
    useEffect: actualReact.useEffect,
    useMemo: actualReact.useMemo,
    useState: actualReact.useState,
    useAppSelector: jest.fn(),
  };
});

// Mock usePathname
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

// Mock local storage functions
jest.mock("@/templates/recipes/common/commonRecipeFunctions/localStorageWithExpiry", () => ({
  getWithExpiry: jest.fn(),
  setWithExpiry: jest.fn(),
}));

// Mock calculateProgress
jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  calculateProgress: jest.fn(),
}));

// Mock RecipeStepHeader
jest.mock("@/templates/recipes/UI/RecipeDetailComponents/RecipeStepHeader", () => ({
  __esModule: true,
  default: ({ progressPercentage }: { progressPercentage: number }) => (
    <div data-testid="recipe-step-header">{progressPercentage}%</div>
  ),
}));

// Mock @dxp-feed/ui/Box
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

// Mock @dxp-feed/ui/Text
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({
    children,
    as: Component = "span",
    dangerouslySetInnerHTML,
    ...props
  }: any) =>
    dangerouslySetInnerHTML ? (
      <Component dangerouslySetInnerHTML={dangerouslySetInnerHTML} {...props} />
    ) : (
      <Component {...props}>{children}</Component>
    ),
}));

// Mock @dxp-feed/ui/Checkbox
jest.mock("@dxp-feed/ui", () => ({
  Checkbox: ({ checked, onChange, ...props }: any) => (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      {...props}
    />
  ),
}));

// Test data
const mockSteps: any = {
  0: "Preheat the oven to 350°F (175°C).",
  1: "Mix flour and sugar in a bowl.",
  2: "Add eggs and stir well.",
  3: "Pour the mixture into a baking dish.",
};

const mockAem = { directions: "Cooking Directions" };

describe("<RecipeSteps />", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (usePathname as jest.Mock).mockReturnValue("/recipes/test-recipe");
    (calculateProgress as jest.Mock).mockReturnValue(50);
    (useAppSelector as jest.Mock).mockReturnValue({ aemDetail: mockAem });
  });

  // it("renders the heading, steps, and checkboxes correctly", () => {
  //   render(<RecipeSteps steps={mockSteps} aemData={mockAem} />);

  //   // Verify heading
  //   expect(screen.getByText(/cooking directions/i)).toBeInTheDocument();

  //   // Verify RecipeStepHeader with progress
  //   expect(screen.getByTestId("recipe-step-header")).toHaveTextContent("50%");

  //   // Verify four list items
  //   const items = screen.getAllByRole("listitem");
  //   expect(items).toHaveLength(4);

  //   // Verify each step text
  //   Object.values(mockSteps).forEach((step) => {
  //     expect(screen.getByText(step)).toBeInTheDocument();
  //   });

  //   // Verify checkboxes (all unchecked initially)
  //   const checkboxes = screen.getAllByRole("checkbox");
  //   expect(checkboxes).toHaveLength(4);
  //   checkboxes.forEach((checkbox) => {
  //     expect(checkbox).not.toBeChecked();
  //   });
  // });

  // it("renders nothing when steps object is empty", () => {
  //   render(<RecipeSteps steps={{}} aemData={mockAem} />);

  //   expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  //   expect(screen.queryByText(/cooking directions/i)).not.toBeInTheDocument();
  //   expect(screen.queryByTestId("recipe-step-header")).not.toBeInTheDocument();
  // });

  // it("renders nothing when steps is undefined", () => {
  //   render(<RecipeSteps steps={undefined as any} aemData={mockAem} />);

  //   expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  //   expect(screen.queryByText(/cooking directions/i)).not.toBeInTheDocument();
  //   expect(screen.queryByTestId("recipe-step-header")).not.toBeInTheDocument();
  // });

  // it("renders nothing when steps is null", () => {
  //   render(<RecipeSteps steps={null as any} aemData={mockAem} />);

  //   expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  //   expect(screen.queryByText(/cooking directions/i)).not.toBeInTheDocument();
  //   expect(screen.queryByTestId("recipe-step-header")).not.toBeInTheDocument();
  // });

  // it("renders steps with HTML content correctly", () => {
  //   const htmlSteps: { [key: number]: string } = {
  //     0: "Preheat the oven to <strong>350°F (175°C)</strong>.",
  //     1: "Mix <em>flour</em> and sugar in a bowl.",
  //   };

  //   render(<RecipeSteps steps={htmlSteps} aemData={mockAem} />);

  //   const items = screen.getAllByRole("listitem");
  //   expect(items).toHaveLength(2);

  //   expect(screen.getByText("Preheat the oven to 350°F (175°C).")).toBeInTheDocument();
  //   expect(screen.getByText("Mix flour and sugar in a bowl.")).toBeInTheDocument();
  // });

  it("toggles checkbox and updates local storage", () => {
    render(<RecipeSteps steps={mockSteps} aemData={mockAem} title={"Vegetable"} />);

    const checkboxes = screen.getAllByRole("checkbox");
    const firstCheckbox = checkboxes[0];

    // Toggle the first checkbox
    fireEvent.click(firstCheckbox);

    // Verify checkbox is checked
    expect(firstCheckbox).toBeChecked();

    // Verify setWithExpiry was called
    expect(setWithExpiry).toHaveBeenCalledWith(
      "recipe::test-recipe",
      expect.arrayContaining([
        expect.objectContaining({ key: 1, selected: true }),
        expect.objectContaining({ key: 2, selected: false }),
        expect.objectContaining({ key: 3, selected: false }),
        expect.objectContaining({ key: 4, selected: false }),
      ]),
      8 * 60 * 60 * 1000
    );

    // Verify progress recalculation
    expect(calculateProgress).toHaveBeenCalled();
  });

  it("loads saved state from local storage", () => {
    const savedState = [
      { key: 1, step: mockSteps[0], selected: true },
      { key: 2, step: mockSteps[1], selected: false },
      { key: 3, step: mockSteps[2], selected: true },
      { key: 4, step: mockSteps[3], selected: false },
    ];
    (getWithExpiry as jest.Mock).mockReturnValue(savedState);

    render(<RecipeSteps steps={mockSteps} aemData={mockAem} title={"Vegetable"}/>);

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).toBeChecked(); // key: 1
    expect(checkboxes[1]).not.toBeChecked(); // key: 2
    expect(checkboxes[2]).toBeChecked(); // key: 3
    expect(checkboxes[3]).not.toBeChecked(); // key: 4
  });

  it("renders with missing aemData gracefully", () => {
    (useAppSelector as jest.Mock).mockReturnValue({ aemDetail: undefined });
    render(<RecipeSteps steps={mockSteps} aemData={undefined as any} title={"Vegetable"} />);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(4);

    expect(screen.queryByText(/cooking directions/i)).not.toBeInTheDocument();
    expect(screen.getByTestId("recipe-step-header")).toBeInTheDocument();
    // Object.values(mockSteps).forEach((step) => {
    //   expect(screen.getByText(step)).toBeInTheDocument();
    // });
  });

  it("renders with empty aemData.directions", () => {
    (useAppSelector as jest.Mock).mockReturnValue({ aemDetail: { directions: "" } });
    render(<RecipeSteps steps={mockSteps} aemData={{ directions: "" }} title={"Vegetable"}/>);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(4);

    expect(screen.queryByText(/cooking directions/i)).not.toBeInTheDocument();
    expect(screen.getByTestId("recipe-step-header")).toBeInTheDocument();
    // Object.values(mockSteps).forEach((step) => {
    //   expect(screen.getByText(step)).toBeInTheDocument();
    // });
  });
});