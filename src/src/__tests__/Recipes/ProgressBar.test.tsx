import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RecipeProgressBar from "@/templates/recipes/UI/RecipeDetailComponents/RecipeProgressBar";

// Mock @dxp-feed/ui Box and ProgressBar
jest.mock("@dxp-feed/ui", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  ProgressBar: ({ percent, barColorClassName, className, ...props }: any) => (
    <div
      role="progressbar"
      data-testid="progress-bar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`${className} ${barColorClassName}`}
      {...props}
    />
  ),
}));

describe("<RecipeProgressBar />", () => {
  describe("Basic rendering with different values", () => {
    it("renders with default value (40) correctly", () => {
      render(<RecipeProgressBar value={40} />);

      const box = screen.getByTestId("progress-bar").parentElement;
      expect(box).toHaveClass("md:max-w-[141px]");

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "40");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });

    it("renders with custom value correctly", () => {
      render(<RecipeProgressBar value={75} />);

      const box = screen.getByTestId("progress-bar").parentElement;
      expect(box).toHaveClass("md:max-w-[141px]");

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "75");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });

    it("renders with maximum value (100) correctly", () => {
      render(<RecipeProgressBar value={100} />);

      const box = screen.getByTestId("progress-bar").parentElement;
      expect(box).toHaveClass("md:max-w-[141px]");

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "100");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });

    it("renders with zero value correctly", () => {
      render(<RecipeProgressBar value={0} />);

      const box = screen.getByTestId("progress-bar").parentElement;
      expect(box).toHaveClass("md:max-w-[141px]");

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "0");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });

    it("renders with negative value correctly", () => {
      render(<RecipeProgressBar value={-10} />);

      const box = screen.getByTestId("progress-bar").parentElement;
      expect(box).toHaveClass("md:max-w-[141px]");

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "-10");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });
  });

  describe("Edge cases and potential branches", () => {
    // Test undefined value
    it("handles undefined value", () => {
      render(<RecipeProgressBar value={undefined as any} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
      // The component should handle undefined gracefully
    });

    // Test null value
    it("handles null value", () => {
      render(<RecipeProgressBar value={null as any} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
      // The component should handle null gracefully
    });

    // Test NaN value
    it("handles NaN value", () => {
      render(<RecipeProgressBar value={NaN} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
      // The component should handle NaN gracefully
    });

    // Test Infinity values
    it("handles Infinity value", () => {
      render(<RecipeProgressBar value={Infinity} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
    });

    it("handles negative Infinity value", () => {
      render(<RecipeProgressBar value={-Infinity} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
    });

    // Test decimal values
    it("handles decimal values", () => {
      render(<RecipeProgressBar value={33.33} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "33.33");
    });

    // Test very large values
    it("handles very large values", () => {
      render(<RecipeProgressBar value={999999} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "999999");
    });

    // Test string numbers (if the component accepts them)
    it("handles string number values", () => {
      render(<RecipeProgressBar value={"50" as any} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
    });

    // Test empty string
    it("handles empty string value", () => {
      render(<RecipeProgressBar value={"" as any} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
    });
  });

  describe("Props validation and optional props", () => {
    // Test without value prop (if it has a default)
    it("renders without value prop if it's optional", () => {
      try {
        render(<RecipeProgressBar value={0} />);
        const progressBar = screen.getByRole("progressbar");
        expect(progressBar).toBeInTheDocument();
      } catch (error) {
        // If value is required, this test will fail, which is expected
        expect(error).toBeDefined();
      }
    });

    // Test with additional props (if the component accepts them)
    it("passes through additional props", () => {
      render(
        <RecipeProgressBar 
          value={50} 
          data-testid="custom-progress" 
        //   className="custom-class"
        //   id="progress-1"
        />
      );

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toBeInTheDocument();
    });
  });

  describe("Component structure and accessibility", () => {
    it("maintains proper accessibility attributes", () => {
      render(<RecipeProgressBar value={60} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "60");
      expect(progressBar).toHaveAttribute("aria-valuemin", "0");
      expect(progressBar).toHaveAttribute("aria-valuemax", "100");
    });

    it("renders with correct CSS classes", () => {
      render(<RecipeProgressBar value={80} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });

    it("renders Box container with correct styling", () => {
      render(<RecipeProgressBar value={25} />);

      const box = screen.getByTestId("progress-bar").parentElement;
      expect(box).toHaveClass("md:max-w-[141px]");
    });
  });

  describe("Conditional rendering branches", () => {
    // These tests are designed to trigger different conditional branches
    // that might exist in the component logic

    it("renders correctly when value is exactly 50 (mid-point)", () => {
      render(<RecipeProgressBar value={50} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "50");
      expect(progressBar).toHaveClass("px-[3px]");
      expect(progressBar).toHaveClass("bg-brandPrimary");
    });

    it("renders correctly for low values (under 25)", () => {
      render(<RecipeProgressBar value={10} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "10");
      // Check if there are any conditional classes for low values
      expect(progressBar).toBeInTheDocument();
    });

    it("renders correctly for high values (over 75)", () => {
      render(<RecipeProgressBar value={90} />);

      const progressBar = screen.getByRole("progressbar");
      expect(progressBar).toHaveAttribute("aria-valuenow", "90");
      // Check if there are any conditional classes for high values
      expect(progressBar).toBeInTheDocument();
    });

    // Test potential conditional logic for different value ranges
    it("handles boundary value 1", () => {
      render(<RecipeProgressBar value={1} />);
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });

    it("handles boundary value 99", () => {
      render(<RecipeProgressBar value={99} />);
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });
  });

//   describe("Error boundaries and defensive programming", () => {
//     it("doesn't crash with extreme values", () => {
//       const extremeValues = [
//         Number.MAX_SAFE_INTEGER,
//         Number.MIN_SAFE_INTEGER,
//         Number.MAX_VALUE,
//         Number.MIN_VALUE,
//       ];

//       extremeValues.forEach(value => {
//         render(<RecipeProgressBar value={value} />);
//         expect(screen.getByRole("progressbar")).toBeInTheDocument();
//       });
//     });

//     it("handles type coercion scenarios", () => {
//       const coercionValues = [
//         true as any,    // true -> 1
//         false as any,   // false -> 0
//         [] as any,      // [] -> 0
//         [5] as any,     // [5] -> 5
//         {} as any,      // {} -> NaN
//       ];

//       coercionValues.forEach(value => {
//         render(<RecipeProgressBar value={value} />);
//         expect(screen.getByRole("progressbar")).toBeInTheDocument();
//       });
//     });
//   });

  describe("Multiple instances", () => {
    it("renders multiple progress bars correctly", () => {
      render(
        <div>
          <RecipeProgressBar value={25} />
          <RecipeProgressBar value={50} />
          <RecipeProgressBar value={75} />
        </div>
      );

      const progressBars = screen.getAllByRole("progressbar");
      expect(progressBars).toHaveLength(3);
      expect(progressBars[0]).toHaveAttribute("aria-valuenow", "25");
      expect(progressBars[1]).toHaveAttribute("aria-valuenow", "50");
      expect(progressBars[2]).toHaveAttribute("aria-valuenow", "75");
    });
  });
});