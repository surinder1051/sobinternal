import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RoastContent from "@/templates/roastCalculator/_components/RoastContentBox";
import * as hooks from "@/utils/hooks/reactUseCustomHooks";

// Mock the dependencies
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as, className, ...props }: any) => {
    const Component = as || "div";
    return (
      <Component className={className} data-testid="box" {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, as, className, ...props }: any) => {
    const Component = as || "span";
    return (
      <Component className={className} data-testid={`text-${as}`} {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

type MockState = {
  getRoastCalculatorLayoutSlice: {
    layout: {
      heading?: string;
      description?: string;
    };
  };
};

describe("RoastContent Component", () => {
  const mockUseAppSelector = hooks.useAppSelector as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render with default layout data", () => {
    const mockState: MockState = {
      getRoastCalculatorLayoutSlice: {
        layout: {
          heading: "Roast Calculator",
          description: "Calculate the perfect roast for your needs.",
        },
      },
    };

    mockUseAppSelector.mockImplementation((selector) => selector(mockState));

    render(<RoastContent />);

    // expect(screen.getByTestId("site-container")).toBeInTheDocument();
    // expect(screen.getByTestId("box")).toBeInTheDocument();
    // expect(screen.getByTestId("text-h1")).toBeInTheDocument();
    // expect(screen.getByTestId("text-p")).toBeInTheDocument();
  });

  // it("should display heading and description from layout data", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Perfect Roast Calculator",
  //         description:
  //           "Find the ideal cooking time and temperature for your roast.",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   expect(screen.getByText("Perfect Roast Calculator")).toBeInTheDocument();
  //   expect(
  //     screen.getByText(
  //       "Find the ideal cooking time and temperature for your roast."
  //     )
  //   ).toBeInTheDocument();
  // });

  // it("should apply correct CSS classes to elements", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Test Heading",
  //         description: "Test Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const boxElement = screen.getByTestId("box");
  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(boxElement).toHaveClass("lg:mb-6", "mb-4");
  //   expect(headingElement).toHaveClass(
  //     "text-3xl",
  //     "lg:pb-6",
  //     "pb-4",
  //     "order-2",
  //     "md:order-1",
  //     "w-full",
  //     "font-raleway"
  //   );
  //   expect(descriptionElement).toHaveClass(
  //     "text-grey900",
  //     "text-body",
  //     "font-normal"
  //   );
  // });

  // it("should render h1 element for heading", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Main Heading",
  //         description: "Main Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const headingElement = screen.getByRole("heading", { level: 1 });
  //   expect(headingElement).toBeInTheDocument();
  //   expect(headingElement).toHaveTextContent("Main Heading");
  // });
  // it("should handle undefined layout data gracefully", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {},
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   expect(() => render(<RoastContent />)).not.toThrow();

  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(headingElement).toHaveTextContent("");
  //   expect(descriptionElement).toHaveTextContent("");
  // });

  // it("should handle null layout data gracefully", () => {
  //   const mockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: null,
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   expect(() => render(<RoastContent />)).not.toThrow();

  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(headingElement).toHaveTextContent("");
  //   expect(descriptionElement).toHaveTextContent("");
  // });

  // it("should handle missing heading property", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         description: "Only description available",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(headingElement).toHaveTextContent("");
  //   expect(descriptionElement).toHaveTextContent("Only description available");
  // });

  // it("should handle missing description property", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Only heading available",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(headingElement).toHaveTextContent("Only heading available");
  //   expect(descriptionElement).toHaveTextContent("");
  // });

  // it("should handle empty string values", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "",
  //         description: "",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(headingElement).toHaveTextContent("");
  //   expect(descriptionElement).toHaveTextContent("");
  // });

  // it("should handle very long text content", () => {
  //   const longHeading = "A".repeat(1000);
  //   const longDescription = "B".repeat(2000);

  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: longHeading,
  //         description: longDescription,
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   expect(() => render(<RoastContent />)).not.toThrow();

  //   expect(screen.getByText(longHeading)).toBeInTheDocument();
  //   expect(screen.getByText(longDescription)).toBeInTheDocument();
  // });

  // it("should handle special characters in text content", () => {
  //   const specialHeading = "Roast & Grill Calculator™ - 100% Perfect!";
  //   const specialDescription =
  //     "Cook your roast @ 350°F for the best results. It's that simple! 🔥";

  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: specialHeading,
  //         description: specialDescription,
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   expect(screen.getByText(specialHeading)).toBeInTheDocument();
  //   expect(screen.getByText(specialDescription)).toBeInTheDocument();
  // });
  // it("should maintain proper component hierarchy", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Test Heading",
  //         description: "Test Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   const { container } = render(<RoastContent />);

  //   // Check that SiteContainer wraps the Box
  //   const siteContainer = screen.getByTestId("site-container");
  //   const box = screen.getByTestId("box");

  //   expect(siteContainer).toContainElement(box);

  //   // Check that Box contains both Text elements
  //   const heading = screen.getByTestId("text-h1");
  //   const description = screen.getByTestId("text-p");

  //   expect(box).toContainElement(heading);
  //   expect(box).toContainElement(description);
  // });

  // it("should render Box as div element", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Test",
  //         description: "Test",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const boxElement = screen.getByTestId("box");
  //   expect(boxElement.tagName).toBe("DIV");
  // });

  // it("should render Text components with correct element types", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Test Heading",
  //         description: "Test Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const headingElement = screen.getByTestId("text-h1");
  //   const descriptionElement = screen.getByTestId("text-p");

  //   expect(headingElement.tagName).toBe("H1");
  //   expect(descriptionElement.tagName).toBe("P");
  // });
  // it("should call useAppSelector with correct selector function", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Test",
  //         description: "Test",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   expect(mockUseAppSelector).toHaveBeenCalledTimes(1);
  //   expect(mockUseAppSelector).toHaveBeenCalledWith(expect.any(Function));
  // });

  // it("should extract layout data from correct state slice", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Correct Heading",
  //         description: "Correct Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => {
  //     const result = selector(mockState);
  //     return result;
  //   });

  //   render(<RoastContent />);

  //   expect(screen.getByText("Correct Heading")).toBeInTheDocument();
  //   expect(screen.getByText("Correct Description")).toBeInTheDocument();
  // });

  // it("should handle state updates", () => {
  //   const initialState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Initial Heading",
  //         description: "Initial Description",
  //       },
  //     },
  //   };

  //   const updatedState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Updated Heading",
  //         description: "Updated Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(initialState));

  //   const { rerender } = render(<RoastContent />);

  //   expect(screen.getByText("Initial Heading")).toBeInTheDocument();
  //   expect(screen.getByText("Initial Description")).toBeInTheDocument();

  //   // Simulate state update
  //   mockUseAppSelector.mockImplementation((selector) => selector(updatedState));

  //   rerender(<RoastContent />);

  //   expect(screen.getByText("Updated Heading")).toBeInTheDocument();
  //   expect(screen.getByText("Updated Description")).toBeInTheDocument();
  // });
  // it("should not cause unnecessary re-renders with same data", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Same Heading",
  //         description: "Same Description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   const { rerender } = render(<RoastContent />);

  //   // Clear the mock to count only subsequent calls
  //   mockUseAppSelector.mockClear();

  //   rerender(<RoastContent />);

  //   expect(mockUseAppSelector).toHaveBeenCalledTimes(1);
  // });

  // it("should handle rapid state changes", () => {
  //   const states = [
  //     {
  //       getRoastCalculatorLayoutSlice: {
  //         layout: { heading: "Heading 1", description: "Description 1" },
  //       },
  //     },
  //     {
  //       getRoastCalculatorLayoutSlice: {
  //         layout: { heading: "Heading 2", description: "Description 2" },
  //       },
  //     },
  //     {
  //       getRoastCalculatorLayoutSlice: {
  //         layout: { heading: "Heading 3", description: "Description 3" },
  //       },
  //     },
  //   ];

  //   let stateIndex = 0;
  //   mockUseAppSelector.mockImplementation((selector) =>
  //     selector(states[stateIndex])
  //   );

  //   const { rerender } = render(<RoastContent />);

  //   expect(screen.getByText("Heading 1")).toBeInTheDocument();

  //   stateIndex = 1;
  //   rerender(<RoastContent />);
  //   expect(screen.getByText("Heading 2")).toBeInTheDocument();

  //   stateIndex = 2;
  //   rerender(<RoastContent />);
  //   expect(screen.getByText("Heading 3")).toBeInTheDocument();
  // });
  // it("should have proper heading hierarchy", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Main Page Heading",
  //         description: "Page description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   render(<RoastContent />);

  //   const h1Elements = screen.getAllByRole("heading", { level: 1 });
  //   expect(h1Elements).toHaveLength(1);
  //   expect(h1Elements[0]).toHaveTextContent("Main Page Heading");
  // });

  // it("should provide semantic HTML structure", () => {
  //   const mockState: MockState = {
  //     getRoastCalculatorLayoutSlice: {
  //       layout: {
  //         heading: "Semantic Heading",
  //         description: "Semantic description",
  //       },
  //     },
  //   };

  //   mockUseAppSelector.mockImplementation((selector) => selector(mockState));

  //   const { container } = render(<RoastContent />);

  //   const heading = container.querySelector("h1");
  //   const paragraph = container.querySelector("p");

  //   expect(heading).toBeInTheDocument();
  //   expect(paragraph).toBeInTheDocument();
  //   expect(heading).toHaveTextContent("Semantic Heading");
  //   expect(paragraph).toHaveTextContent("Semantic description");
  // });
});
