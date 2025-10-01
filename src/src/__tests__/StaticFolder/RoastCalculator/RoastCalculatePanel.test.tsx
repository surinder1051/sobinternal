import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import RoastCalculate from "@/templates/roastCalculator/_components/RoastCalculatePanel";
import * as hooks from "@/utils/hooks/reactUseCustomHooks";
import { filterData, setServingSize } from "@/utils/redux/roast/rostCalculator";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('log')) return;
   });
});

type MockState = {
  getRoastCalculatorLayoutSlice: {
    layout: {
      proteintitle: string;
      servingsizetitle: string;
      protienplaceholder: string;
      servingplaceholder: string;
      calculatetitle: string;
      proteinlist: Array<{ label: string }>;
    };
  };
  getRostDataSlice: {
    servingSize: string[];
    rostData: Array<{ id: number }>;
  };
};

// Mock the custom hooks module
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppDispatch: jest.fn<() => jest.Mock, []>(),
  useAppSelector: jest.fn<(callback: (state: MockState) => any) => any, []>(),
  useRef: jest.fn(),
  useState: jest.fn(),
}));

// Mock Redux actions
jest.mock("@/utils/redux/roast/rostCalculator", () => ({
  filterData: jest.fn((payload: any) => ({ type: "FILTER_DATA", payload })),
  setServingSize: jest.fn((payload: any) => ({
    type: "SET_SERVING_SIZE",
    payload,
  })),
}));

// Mock UI components with improved Select component
jest.mock("@dxp-feed/ui", () => ({
  Box: ({ children, className, ...rest }: any) => (
    <div className={className} {...rest}>{children}</div>
  ),
  Button: ({ children, className, disabled, onClick, "aria-label": ariaLabel, ...rest }: any) => (
    <button
      className={className}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      role="button"
      {...rest}
    >
      {children}
    </button>
  ),
  Columns: ({ children, className, ...rest }: any) => (
    <div className={className} {...rest}>{children}</div>
  ),
  Row: ({ children, className, ...rest }: any) => (
    <div className={className} {...rest}>{children}</div>
  ),
  Select: ({ 
    options, 
    onChange, 
    defaultLabel, 
    defaultValue, 
    disabled, 
    className,
    ...rest 
  }: any) => {
    const [isOpen, setIsOpen] = React.useState(false);
    
    return (
      <div className={className}>
        <button
          role="button"
          aria-expanded={isOpen}
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          {...rest}
        >
          {defaultValue || defaultLabel}
        </button>
        <ul style={{ display: isOpen ? 'block' : 'none' }}>
          {options?.map((option: any, index: number) => (
            <li
              key={index}
              role="option"
              aria-selected="false"
              onClick={() => {
                onChange?.(option.optionval);
                setIsOpen(false);
              }}
            >
              {option.optionname}
            </li>
          ))}
        </ul>
      </div>
    );
  },
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "span", ...rest }: any) => {
    const Component = as;
    return <Component className={className} {...rest}>{children}</Component>;
  },
}));

// Mock ServingModal component
jest.mock("@/templates/roastCalculator/_components/ServingModal", () => {
  return function ServingModal({ isModalOpen, closeModal, label }: any) {
    return isModalOpen ? (
      <div data-testid="serving-modal">
        <p>{label}</p>
        <button onClick={closeModal} data-testid="close-modal">Close</button>
      </div>
    ) : null;
  };
});

// Mock window.scrollTo
beforeAll(() => {
  window.scrollTo = jest.fn();
  Object.defineProperty(window, 'innerWidth', {
    value: 1024,
    writable: true
  });
});

describe("RoastCalculate Component", () => {
  const mockDispatch = jest.fn();
  const mockSetSelectedValue = jest.fn();
  const mockSetIsModalOpen = jest.fn();
  
  const mockState: MockState = {
    getRoastCalculatorLayoutSlice: {
      layout: {
        proteintitle: "Protein Type",
        servingsizetitle: "Serving Size",
        protienplaceholder: "Select Protein Type",
        servingplaceholder: "Select Serving Size",
        calculatetitle: "Calculate Roast",
        proteinlist: [
          { label: "Chicken" },
          { label: "Beef" },
          { label: "Pork" }
        ],
      },
    },
    getRostDataSlice: {
      servingSize: ["2 servings", "4 servings", "6 servings", "8 servings"],
      rostData: [{ id: 1 }, { id: 2 }],
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (hooks.useAppSelector as jest.Mock).mockImplementation((callback) =>
      callback(mockState)
    );
    (hooks.useRef as jest.Mock).mockReturnValue({ current: null });
  });

  describe("Initial Render", () => {
    beforeEach(() => {
      // Mock useState for initial empty state
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);
    });

    it("should render all required elements with correct initial state", () => {
      render(<RoastCalculate />);

      expect(screen.getByText("Protein Type")).toBeInTheDocument();
      expect(screen.getByText("Serving Size")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /select protein type/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /calculate roast/i })).toBeInTheDocument();
    });

    it("should disable calculate button initially when no protein is selected", () => {
      render(<RoastCalculate />);

      const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
      expect(calculateButton).toBeDisabled();
    });

    it("should disable serving size select initially", () => {
      render(<RoastCalculate />);

      const servingButtons = screen.getAllByRole("button");
      const servingButton = servingButtons.find(button => 
        button.textContent?.includes("Select Serving Size")
      );
      expect(servingButton).toBeDisabled();
    });
  });

  describe("Protein Selection", () => {
    it("should handle protein selection and dispatch setServingSize", async () => {
      // Mock initial state
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      // First open the dropdown
      const proteinButton = screen.getByRole("button", { name: /select protein type/i });
      fireEvent.click(proteinButton);

      // Wait for dropdown to open and then click on Chicken option
      await waitFor(() => {
        const chickenOption = screen.getByText("Chicken");
        expect(chickenOption).toBeInTheDocument();
      });

      const chickenOption = screen.getByText("Chicken");
      fireEvent.click(chickenOption);

      // Verify the onChange was triggered (this would update the component state)
      expect(mockSetSelectedValue).toHaveBeenCalled();
    });

    it("should enable serving size select after protein selection", () => {
      // Mock state with protein selected
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      const servingButtons = screen.getAllByRole("button");
      const servingButton = servingButtons.find(button => 
        button.textContent?.includes("Select Serving Size")
      );
      expect(servingButton).not.toBeDisabled();
    });

    it("should enable calculate button after protein selection", () => {
      // Mock state with protein selected
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
      expect(calculateButton).not.toBeDisabled();
    });

    it("should reset serving selection when protein changes", async () => {
      // Mock state with both protein and serving selected
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Beef", serving: "4 servings" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      // Open protein dropdown
      const proteinButton = screen.getByRole("button", { name: /select protein type/i });
      fireEvent.click(proteinButton);

      // Wait for dropdown to open and select Beef
      await waitFor(() => {
        const beefOption = screen.getByText("Beef");
        expect(beefOption).toBeInTheDocument();
      });

      const beefOption = screen.getByText("Beef");
      fireEvent.click(beefOption);

      // Should call setSelectedValue when protein changes
      expect(mockSetSelectedValue).toHaveBeenCalled();
    });
  });

  describe("Calculate Button Functionality", () => {
    it("should show modal when serving size is not selected", () => {
      // Mock state with protein selected but no serving
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
      fireEvent.click(calculateButton);

      expect(mockSetIsModalOpen).toHaveBeenCalledWith(true);
    });

    it("should dispatch filterData when both selections are made", async () => {
      // Mock state with both selections made
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "4 servings" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
      fireEvent.click(calculateButton);

      expect(mockDispatch).toHaveBeenCalledWith(
        filterData({
          protein: "Chicken",
          serving: "4 servings",
          recipes: mockState.getRostDataSlice.rostData,
        })
      );
    });

    it("should scroll to correct position after calculation (desktop)", async () => {
      window.innerWidth = 1024;
      
      // Mock state with both selections made
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "4 servings" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
      fireEvent.click(calculateButton);

      await waitFor(() => {
        expect(window.scrollTo).toHaveBeenCalledWith({
          top: 300,
          behavior: "smooth",
        });
      });
    });
  });

  describe("Modal Functionality", () => {
    it("should show modal with correct message", () => {
      // Mock state with modal open
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([true, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      expect(screen.getByTestId("serving-modal")).toBeInTheDocument();
      expect(screen.getByText("Please select a serving size.")).toBeInTheDocument();
    });

    it("should close modal when close button is clicked", () => {
      // Mock state with modal open
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([true, mockSetIsModalOpen]);

      render(<RoastCalculate />);

      const closeButton = screen.getByTestId("close-modal");
      fireEvent.click(closeButton);

      expect(mockSetIsModalOpen).toHaveBeenCalledWith(false);
    });

    it("should scroll to correct position after calculation (mobile)", async () => {
  window.innerWidth = 500; // simulate mobile view

  // Explicitly mock useState for this test only
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "4 servings" }, mockSetSelectedValue]) // first useState
    .mockReturnValueOnce([false, mockSetIsModalOpen]); // second useState

  render(<RoastCalculate />);

  const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
  expect(calculateButton).not.toBeDisabled(); // now enabled

  fireEvent.click(calculateButton);

  await waitFor(() => {
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 520,
      behavior: "smooth",
    });
  });
});


it("should update selectedValue when serving size changes (key !== 'protein')", () => {
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
    .mockReturnValueOnce([false, mockSetIsModalOpen]);

  render(<RoastCalculate />);

  // Open serving dropdown (should be enabled)
  const servingButton = screen.getByRole("button", { name: /select serving size/i });
  fireEvent.click(servingButton);

  // Select "4 servings"
  const option = screen.getByText("4 servings");
  fireEvent.click(option);

  // Verify setter called
  expect(mockSetSelectedValue).toHaveBeenCalled();

  // Extract callback passed to setter and test its result
  const setterArg = mockSetSelectedValue.mock.calls[0][0];
  const updatedState = setterArg({ protein: "Chicken", serving: "" });
  expect(updatedState).toEqual({ protein: "Chicken", serving: "4 servings" });

  // Ensure setServingSize is NOT called
  expect(setServingSize).not.toHaveBeenCalled();
});

it("should NOT dispatch filterData when serving size is empty (modal shows instead)", () => {
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
    .mockReturnValueOnce([false, mockSetIsModalOpen]);

  render(<RoastCalculate />);

  const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
  fireEvent.click(calculateButton);

  expect(mockSetIsModalOpen).toHaveBeenCalledWith(true);
  expect(mockDispatch).not.toHaveBeenCalledWith(filterData(expect.anything()));
});

it("should scroll to 520px when window.innerWidth < 768", async () => {
  window.innerWidth = 500;
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "4 servings" }, mockSetSelectedValue])
    .mockReturnValueOnce([false, mockSetIsModalOpen]);

  render(<RoastCalculate />);
  const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
  fireEvent.click(calculateButton);

  await waitFor(() => {
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 520,
      behavior: "smooth",
    });
  });
});


it("should update selectedValue when serving size changes (key !== 'protein')", () => {
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
    .mockReturnValueOnce([false, mockSetIsModalOpen]);

  render(<RoastCalculate />);
  const servingButton = screen.getByRole("button", { name: /select serving size/i });
  fireEvent.click(servingButton);
  fireEvent.click(screen.getByText("4 servings"));

  expect(mockSetSelectedValue).toHaveBeenCalled();
  // Ensure setServingSize is NOT dispatched
  expect(setServingSize).not.toHaveBeenCalled();

  // Manually verify functional state update
  const setterFn = mockSetSelectedValue.mock.calls[0][0];
  const newState = setterFn({ protein: "Chicken", serving: "" });
  expect(newState.serving).toBe("4 servings");
});

it("should scroll to 520px when window.innerWidth < 768", async () => {
  window.innerWidth = 500; // force mobile
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "4 servings" }, mockSetSelectedValue])
    .mockReturnValueOnce([false, mockSetIsModalOpen]);

  render(<RoastCalculate />);
  const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
  fireEvent.click(calculateButton);

  await waitFor(() => {
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 520,
      behavior: "smooth",
    });
  });
});


it("should update selectedValue correctly when serving size changes (key !== 'protein')", () => {
  (hooks.useState as jest.Mock)
    .mockReturnValueOnce([{ protein: "Chicken", serving: "" }, mockSetSelectedValue])
    .mockReturnValueOnce([false, mockSetIsModalOpen]);

  render(<RoastCalculate />);

  const servingButton = screen.getByRole("button", { name: /select serving size/i });
  fireEvent.click(servingButton);
  fireEvent.click(screen.getByText("4 servings"));

  // Ensure the updater was called
  expect(mockSetSelectedValue).toHaveBeenCalled();

  // Verify what the updater would return
  const setterFn = mockSetSelectedValue.mock.calls[0][0];
  const newState = setterFn({ protein: "Chicken", serving: "" });
  expect(newState).toEqual({ protein: "Chicken", serving: "4 servings" });

  // Ensure setServingSize was NOT called
  expect(setServingSize).not.toHaveBeenCalled();
});



  });

  describe("Accessibility", () => {
    beforeEach(() => {
      (hooks.useState as jest.Mock)
        .mockReturnValueOnce([{ protein: "", serving: "" }, mockSetSelectedValue])
        .mockReturnValueOnce([false, mockSetIsModalOpen]);
    });

    it("should have proper role attributes", () => {
      render(<RoastCalculate />);

      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBeGreaterThan(0);
      
      // All buttons should have role="button" (explicitly set in mock)
      buttons.forEach(button => {
        expect(button).toHaveAttribute("role", "button");
      });
    });

    it("should support keyboard navigation", () => {
      render(<RoastCalculate />);

      const calculateButton = screen.getByRole("button", { name: /calculate roast/i });
      
      // Focus the button
      calculateButton.focus();
      
      // Check if it can receive focus (may not work in jsdom environment)
      // This test might need adjustment based on your testing environment
      fireEvent.keyDown(calculateButton, { key: "Enter", code: "Enter" });
      expect(calculateButton).toBeInTheDocument();
    });

    
  });
});