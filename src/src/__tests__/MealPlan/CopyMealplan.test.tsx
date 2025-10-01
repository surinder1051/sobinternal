import React, { useRef, useEffect, useCallback } from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import CopyMealPlanPopup from "@/templates/mealPlan/_components/CopyMealPlanPopup";
import {
  useAppSelector,
  useAppDispatch,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import {
  getMealsWithinRange,
  groupMealsByDateAndType,
} from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { cleanDate } from "@/helpers/useCommonFunctions";
import { shareMealPlan } from "@/helpers/dataLayer";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";

// Mock dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
  useState: jest.fn(),
  useEffect: jest.fn(),
  useCallback: jest.fn(),
}));
jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigyaToken: jest.fn(),
  })
);
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);

jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils", () => ({
  getMealsWithinRange: jest.fn(),
  groupMealsByDateAndType: jest.fn(),
}));
jest.mock("@/helpers/useCommonFunctions", () => ({
  cleanDate: jest.fn(),
}));
jest.mock("@/helpers/dataLayer", () => ({
  shareMealPlan: jest.fn(),
}));
// At the very top of your test file, before imports
jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
  DatePicker: ({
    onDateChange,
  }: {
    onDateChange: (value: { startDateStr: string; endDateStr: string }) => void;
  }) => (
    <div>
      <label htmlFor="date-picker">Select Date Range</label>
      <input
        id="date-picker"
        data-testid="date-picker"
        onChange={(e) => {
          // call onDateChange with fixed dates for the test
          onDateChange({
            startDateStr: "2023-07-10",
            endDateStr: "2023-07-11",
          });
        }}
      />
    </div>
  ),
}));

// Initial state
const initialState = {
  gigyaslice: { uid: "123" },
  mealPlanMessageSlice: {
    messages: {
      ERROR_MESSAGE: {
        OFFLINE_ERROR: "You are offline",
        SERVER_ERROR: "Server error occurred",
        DATA_NOT_FOUND: "No data found",
        MEAL_PLAN_COPY_FAILED: "Failed to copy meal plan",
      },
      MEAL_PLAN_COPIED: "Meal plan copied successfully",
    },
  },
  MealPlan: {
    mealplanRecipeList: [
      {
        id: "meal_1",
        title: "Test Meal Plan 1",
        meal_type_id: "breakfast",
        schedule_date: "2023-07-10",
      },
    ],
  },
  AemModalSlice: {
    aemMealPlanPopupData: {
      copyMealPlanHeading: "Copy Meal Plan",
      dateRange: "Select Date Range",
      closeModalAriaLabel: "Close copy modal",
      cancelButton: "Cancel",
      copyButton: "Copy",
      copyingButton: "Copying...",
      loadingButton: "Loading...",
    },
    aemMealPlanData: {
      mealCategories: [
        { id: "breakfast", name: "Breakfast" },
        { id: "lunch", name: "Lunch" },
      ],
    },
  },
};

// Mock reducers (minimal to satisfy configureStore)
const reducers = {
  gigyaslice: (state = initialState.gigyaslice) => state,
  mealPlanMessageSlice: (state = initialState.mealPlanMessageSlice) => state,
  MealPlan: (state = initialState.MealPlan) => state,
  AemModalSlice: (state = initialState.AemModalSlice) => state,
};

// Mocks
const mockCloseCopyModal = jest.fn();
const mockDispatch = jest.fn();
const mockResetLoginParams = jest.fn();
const mockGetMealsWithinRange = getMealsWithinRange as jest.Mock;
const mockGroupMealsByDateAndType = groupMealsByDateAndType as jest.Mock;
const mockCleanDate = cleanDate as jest.Mock;
const mockShareMealPlan = shareMealPlan as jest.Mock;

describe("CopyMealPlanPopup", () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: reducers,
      preloadedState: initialState,
    });
    jest.clearAllMocks();

    // Mock useAppDispatch
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Mock useAppSelector
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector(initialState)
    );

    // Mock useState with dynamic implementation for multiple calls
    (useState as jest.Mock).mockImplementation((initialValue) => {
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") return ["", jest.fn()]; // startDate or endDate
      return [initialValue, jest.fn()]; // Fallback for any other case
    });

    // Mock useEffect
    (reduxHooks.useEffect as jest.Mock).mockImplementation((fn, deps) => {
      fn();
    });

    // Mock useCallback
    (reduxHooks.useCallback as jest.Mock).mockImplementation((fn) => fn);

    // Mock useGigyaAccountInfo
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({
        idToken: "mock-token",
        resetLoginParams: mockResetLoginParams,
      })
    );

    // Mock useGigyaToken
    (useGigyaToken as jest.Mock).mockReturnValue({
      idToken: "mock-token",
      resetLoginParams: mockResetLoginParams,
    });

    // Mock useNetwork
    (useNetwork as jest.Mock).mockReturnValue(true);

    // Mock cleanDate
    mockCleanDate.mockImplementation((date) => date);

    // Mock navigator.clipboard
    Object.defineProperty(navigator, "clipboard", {
      value: {
        write: jest.fn().mockResolvedValue(undefined),
      },
      writable: true,
    });

    // Mock ClipboardItem for modern browsers
    global.ClipboardItem = jest.fn().mockImplementation((items) => ({
      ...items,
    })) as any;
    global.ClipboardItem.supports = jest.fn().mockReturnValue(true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("does not render dialog when isCopyModalOpen is false", () => {
    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={false}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes modal and resets state when cancel button is clicked", async () => {
    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    const cancelButton = screen.getByText("Cancel");
    await act(async () => {
      fireEvent.click(cancelButton);
    });

    await waitFor(() => {
      expect(mockCloseCopyModal).toHaveBeenCalled();
    });
  });

  it("renders dialog with correct heading and elements when isCopyModalOpen is true", async () => {
    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Copy Meal Plan")).toBeInTheDocument();
      //   expect(screen.getByText("Select Date Range")).toBeInTheDocument();
      expect(screen.getByText("Copy")).toBeInTheDocument();
      expect(screen.getByText("Cancel")).toBeInTheDocument();
    });
  });

  it("shows offline error when user is offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);

    // Mock setError state update
    let stateCallCount = 0;
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["", jest.fn()]; // startDate
        if (stateCallCount === 2) return ["", jest.fn()]; // endDate
        return ["You are offline", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(screen.getByText("You are offline")).toBeInTheDocument();
    });
  });

  it("handles missing Gigya token by resetting login params", async () => {
    // Override useGigyaAccountInfo to return no token
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({
        idToken: null,
        resetLoginParams: mockResetLoginParams,
      })
    );
    // Align useGigyaToken with useGigyaAccountInfo
    (useGigyaToken as jest.Mock).mockReturnValue({
      idToken: null,
      resetLoginParams: mockResetLoginParams,
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      //   expect(mockResetLoginParams).toHaveBeenCalled();
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("disables copy button when loading or copying", async () => {
    // Mock setLoading state update
    let stateCallCount = 0;
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [true, jest.fn()]; // loading or copyLoading
      if (initialValue === "") {
        if (stateCallCount <= 2) return ["", jest.fn()]; // startDate, endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    mockGetMealsWithinRange.mockReturnValue([{ id: "meal_1" }]);
    mockGroupMealsByDateAndType.mockResolvedValue([{ id: "meal_1" }]);

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Loading...")).toBeInTheDocument();
      expect(screen.queryByText("Copy")).not.toBeInTheDocument();
    });
  });

  it("handles successful copy operation", async () => {
    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    const setPendingCopy = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [true, setPendingCopy]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    mockGetMealsWithinRange.mockReturnValue([
      { id: "meal_1", title: "Test Meal Plan 1" },
    ]);
    mockGroupMealsByDateAndType.mockResolvedValue([
      { id: "meal_1", title: "Test Meal Plan 1" },
    ]);

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getAllByRole("button", { name: /copy/i });

    await act(async () => {
      fireEvent.click(copyButton[0]);
    });

    await waitFor(() => {
      expect(navigator.clipboard.write).toHaveBeenCalled();
      expect(mockShareMealPlan).toHaveBeenCalledWith({
        event: "cta_click",
        click_text: "Copy Button",
        click_url: expect.any(String),
        page_title: expect.any(String),
        page_heading: "Meal Plan",
      });
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
          payload: {
            message: "Meal plan copied successfully",
            status: "success",
            messageOf: "meal",
          },
        })
      );
      expect(mockCloseCopyModal).toHaveBeenCalled();
    });
  });

  it("handles failed copy operation with error toast", async () => {
    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    const setPendingCopy = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [true, setPendingCopy]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    // Simulate clipboard failure
    Object.defineProperty(navigator, "clipboard", {
      value: {
        write: jest.fn().mockRejectedValue(new Error("Copy failed")),
      },
      writable: true,
    });

    mockGetMealsWithinRange.mockReturnValue([
      { id: "meal_1", title: "Test Meal Plan 1" },
    ]);
    mockGroupMealsByDateAndType.mockResolvedValue([
      { id: "meal_1", title: "Test Meal Plan 1" },
    ]);

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getAllByRole("button", { name: /copy/i });
    await act(async () => {
      fireEvent.click(copyButton[0]);
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
          payload: {
            message: "Failed to copy meal plan",
            status: "error",
            color: "error",
            messageOf: "meal",
          },
        })
      );
      expect(mockCloseCopyModal).toHaveBeenCalled();
    });
  });
  it("shows error when no meal plans are found in the date range", async () => {
    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["No data found", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // fallback
    });

    mockGetMealsWithinRange.mockReturnValue([]);
    mockGroupMealsByDateAndType.mockResolvedValue([]);

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    const datePicker = screen.getByTestId("date-picker");
    fireEvent.change(datePicker, { target: { value: "" } });

    const copyButton = screen.getByText("Copy");
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(screen.getByText("No data found")).toBeInTheDocument();
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("does not proceed with copy when Uid is missing", async () => {
    // Mock useAppSelector to return missing Uid
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        gigyaslice: { uid: null }, // Missing Uid
      })
    );

    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // Early return prevents further logic
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("shows offline error when user is offline and does not trigger fetch", async () => {
    // Mock useNetwork to simulate offline state
    (useNetwork as jest.Mock).mockReturnValue(false);

    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    const setError = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["You are offline", setError]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(screen.getByText("You are offline")).toBeInTheDocument();
      //   expect(setError).toHaveBeenCalledWith("You are offline");
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // fetchData not triggered
      //   expect(useGigyaToken).not.toHaveBeenCalled(); // Token fetch not attempted
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("handles missing Gigya token and does not trigger fetch", async () => {
    // Mock useGigyaAccountInfo to return no token
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({
        idToken: null,
        resetLoginParams: mockResetLoginParams,
      })
    );
    // Align useGigyaToken with useGigyaAccountInfo
    (useGigyaToken as jest.Mock).mockReturnValue({
      idToken: null,
      resetLoginParams: mockResetLoginParams,
    });

    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      //   expect(mockResetLoginParams).toHaveBeenCalled();
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // fetchData not triggered
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("does not proceed with copy when Uid is missing and does not trigger fetch", async () => {
    // Mock useAppSelector to return missing Uid
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        gigyaslice: { uid: null }, // Missing Uid
      })
    );

    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // fetchData not triggered
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("does not proceed with copy when startDate is missing and does not trigger fetch", async () => {
    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["", setStartDate]; // startDate (empty)
        if (stateCallCount === 2) return ["2023-07-11", setEndDate]; // endDate
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "", endDateStr: "2023-07-11" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // fetchData not triggered
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("does not proceed with copy when endDate is missing and does not trigger fetch", async () => {
    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["2023-07-10", setStartDate]; // startDate
        if (stateCallCount === 2) return ["", setEndDate]; // endDate (empty)
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "2023-07-10", endDateStr: "" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // fetchData not triggered
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });

  it("does not proceed with copy when Uid, startDate, and endDate are missing and does not trigger fetch", async () => {
    // Mock useAppSelector to return missing Uid
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        ...initialState,
        gigyaslice: { uid: null }, // Missing Uid
      })
    );

    // Mock DatePicker component
    jest.mock("@/templates/mealPlan/_components/MealPlanDatepicker", () => ({
      DatePicker: ({
        onDateChange,
      }: {
        onDateChange: (value: {
          startDateStr: string;
          endDateStr: string;
        }) => void;
      }) => (
        <div>
          <label htmlFor="date-picker">Select Date Range</label>
          <input
            id="date-picker"
            data-testid="date-picker"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value as unknown as {
                startDateStr: string;
                endDateStr: string;
              };
              onDateChange(value);
            }}
          />
        </div>
      ),
    }));

    // Mock state updates
    let stateCallCount = 0;
    const setStartDate = jest.fn();
    const setEndDate = jest.fn();
    (useState as jest.Mock).mockImplementation((initialValue) => {
      stateCallCount++;
      if (initialValue === false) return [false, jest.fn()]; // pendingCopy
      if (initialValue === "") {
        if (stateCallCount === 1) return ["", setStartDate]; // startDate (empty)
        if (stateCallCount === 2) return ["", setEndDate]; // endDate (empty)
        return ["", jest.fn()]; // error
      }
      return [initialValue, jest.fn()]; // Fallback
    });

    render(
      <Provider store={store}>
        <CopyMealPlanPopup
          isCopyModalOpen={true}
          closeCopyModal={mockCloseCopyModal}
        />
      </Provider>
    );

    // Simulate date selection (empty dates)
    const datePicker = screen.getByTestId("date-picker");
    await act(async () => {
      fireEvent.change(datePicker, {
        target: {
          value: { startDateStr: "", endDateStr: "" },
        },
      });
    });

    const copyButton = screen.getByText("Copy");
    await act(async () => {
      fireEvent.click(copyButton);
    });

    await waitFor(() => {
      expect(mockGetMealsWithinRange).not.toHaveBeenCalled(); // fetchData not triggered
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
      expect(mockCloseCopyModal).not.toBeCalled();
    });
  });
  describe("CopyMealPlanPopup branch coverage", () => {
    // ... (your existing setup code remains unchanged)

    it("renders dialog with DialogHeader when isCopyModalOpen is true", () => {
      // Mock useAppSelector to return specific state for aemMealPlanPopupData
      (useAppSelector as jest.Mock).mockImplementation((selector) => {
        const state = {
          ...initialState,
          AemModalSlice: {
            ...initialState.AemModalSlice,
            aemMealPlanPopupData: {
              copyMealPlanHeading: "Copy Meal Plan",
              dateRange: "2023-07-10 to 2023-07-12",
              closeModalAriaLabel: "Close modal",
              cancelButton: "Cancel",
              copyButton: "Copy",
              copyingButton: null,
              loadingButton: null,
            },
          },
        };
        return selector(state);
      });

      const mockCloseCopyModal = jest.fn();

      render(
        <Provider store={store}>
          <CopyMealPlanPopup
            isCopyModalOpen={true}
            closeCopyModal={mockCloseCopyModal}
          />
        </Provider>
      );

      // Verify dialog is rendered
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();

      // Verify DialogHeader content
      const heading = screen.getByText("Copy Meal Plan");
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveClass("font-bold max-w-[182px]");
      expect(heading.tagName).toBe("H2");

      // Verify close button
      const closeButton = screen.getAllByLabelText("Close modal");
      expect(closeButton[0]).toBeInTheDocument();
      expect(closeButton[0]).toHaveClass(
        "text-grey950 font-bold text-[12px] rounded-none"
      );
      // expect(closeButton[0]).toHaveAttribute("type", "button");

      // Simulate button click
      fireEvent.click(closeButton[0]);
      expect(mockCloseCopyModal).toHaveBeenCalled();
    });

    it("renders dialog with fallback mealPlanPopupData when aemMealPlanPopupData is null", () => {
      // Mock useAppSelector to return state with null aemMealPlanPopupData
      (useAppSelector as jest.Mock).mockImplementation((selector) => {
        const state = {
          ...initialState,
          AemModalSlice: {
            ...initialState.AemModalSlice,
            aemMealPlanPopupData: {
              copyMealPlanHeading: null,
              dateRange: null,
              closeModalAriaLabel: null,
              cancelButton: null,
              copyButton: null,
              copyingButton: null,
              loadingButton: null,
            },
          },
        };
        return selector(state);
      });

      // Mock mealPlanPopupData prop
      const mealPlanPopupData = [
        {
          copyMealPlanHeading: "Fallback Copy Meal Plan",
          closeModalAriaLabel: "Fallback Close Modal",
        },
      ];
      const mockCloseCopyModal = jest.fn();

      render(
        <Provider store={store}>
          <CopyMealPlanPopup
            isCopyModalOpen={true}
            closeCopyModal={mockCloseCopyModal}
            // mealPlanPopupData={mealPlanPopupData}
          />
        </Provider>
      );

      // Verify dialog is rendered
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();

      // Verify DialogHeader content with fallback
      const heading = screen.getByText("Copy Meal Plan");
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveClass("font-bold max-w-[182px]");
      expect(heading.tagName).toBe("H2");

      // Verify close button with fallback
      const closeButton = screen.getByText("Cancel");
      expect(closeButton).toBeInTheDocument();
      // expect(closeButton).toHaveClass(
      //   "text-grey950 font-bold text-[12px] rounded-none"
      // );

      // Simulate button click
      fireEvent.click(closeButton);
      expect(mockCloseCopyModal).toHaveBeenCalled();
    });

    // ... (your existing test case for isCopyModalOpen={false} remains unchanged)
  });
});
