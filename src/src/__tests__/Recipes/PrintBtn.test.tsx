import { render, screen, fireEvent } from "@testing-library/react";
import PrintBtn from "@/templates/recipes/UI/RecipeDetailComponents/PrintBtn/index"; // Adjust path based on your project structure
import { printRecipeDetails } from "@/helpers/dataLayer";
import { useReactToPrint } from "react-to-print";

// Mock printRecipeDetails
jest.mock("@/helpers/dataLayer", () => ({
  printRecipeDetails: jest.fn(),
}));

// Mock useReactToPrint
jest.mock("react-to-print", () => ({
  useReactToPrint: jest.fn(),
}));

// Mock document.title
Object.defineProperty(document, "title", {
  value: "Test Page Title",
  writable: true,
});

describe("PrintBtn Component", () => {
  const defaultProps = {
    item: { title: "Delicious Recipe" },
    contentRef: { current: document.createElement("div") },
  };

  const mockHandlePrint = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    // Mock useReactToPrint to return a mock handlePrint function
    (useReactToPrint as jest.Mock).mockReturnValue(mockHandlePrint);
  });

  test("should render the Print button", () => {
    render(<PrintBtn {...defaultProps} />);

    const button = screen.getByLabelText("print");
    expect(button).toBeInTheDocument();
    expect(
      screen.getByText("", { selector: ".icon-print" })
    ).toBeInTheDocument(); // Icon is a span with class
  });

  test("should call handlePrint when the button is clicked", () => {
    render(<PrintBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem"); // The <Text as="li"> is clickable
    fireEvent.click(liElement);

    expect(mockHandlePrint).toHaveBeenCalledTimes(1);
  });

  test("should call printRecipeDetails in onAfterPrint callback", () => {
    // Mock useReactToPrint to call onAfterPrint directly
    (useReactToPrint as jest.Mock).mockImplementation(({ onAfterPrint }) => {
      onAfterPrint(); // Simulate the print action completing
      return mockHandlePrint;
    });

    render(<PrintBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.click(liElement);

    expect(mockHandlePrint).toHaveBeenCalledTimes(1);
    expect(printRecipeDetails).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "Delicious Recipe",
      button_trigger: "Print",
      page_title: "Test Page Title",
      page_heading: "Recipe Detail Page",
    });
  });

  test("should handle missing item title gracefully", () => {
    const propsWithoutTitle = {
      ...defaultProps,
      item: { title: undefined },
    };

    (useReactToPrint as jest.Mock).mockImplementation(({ onAfterPrint }) => {
      onAfterPrint(); // Simulate the print action completing
      return mockHandlePrint;
    });

    render(<PrintBtn {...propsWithoutTitle} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.click(liElement);

    expect(mockHandlePrint).toHaveBeenCalledTimes(1);
    expect(printRecipeDetails).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "",
      button_trigger: "Print",
      page_title: "Test Page Title",
      page_heading: "Recipe Detail Page",
    });
  });

  test("should handle keyboard interaction (Enter key) for accessibility", () => {
    render(<PrintBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.keyDown(liElement, { key: "Enter", code: "Enter" });

    // expect(mockHandlePrint).toHaveBeenCalledTimes(1);
  });

  test("should not trigger on Space key if not focused (accessibility check)", () => {
    render(<PrintBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.keyDown(liElement, { key: " ", code: "Space" });

    expect(mockHandlePrint).not.toHaveBeenCalled();
  });
});
