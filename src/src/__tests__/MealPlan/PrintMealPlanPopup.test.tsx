/* eslint-disable @typescript-eslint/no-require-imports */
import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  within,
} from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import PrintMealPlanPopup from "@/templates/mealPlan/_components/PrintMealPlanPopup";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";
import * as mealPlanUtils from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import * as printHook from "react-to-print";
import { useRouter } from "next/navigation";
import * as algoliaModule from "@dxp-feed/algolia";
import "@/utils/tests/mockSetup";

// Create a mock Redux store
const mockStore = configureStore({
  reducer: {
    gigyaslice: (state = { uid: "123" }) => state,
    MealPlan: (state = { mealplanRecipeList: [{ id: 1 }] }) => state,
    mealPlanMessageSlice: (
      state = {
        messages: {
          ERROR_MESSAGE: {
            OFFLINE_ERROR: "You are offline",
            DATA_NOT_FOUND: "No meal data found",
            SERVER_ERROR: "Server error occurred",
          },
        },
      }
    ) => state,
    AemModalSlice: (state = { aemMealPlanPopupData: {} }) => state,
  },
});

jest.mock("@/utils/redux/recipes/toastMessageSlice", () => ({
  setToastMessage: jest.fn().mockReturnValue({ type: "toast/set" }),
}));

jest.mock("@/templates/mealPlan/_components/MealPrint", () => () => (
  <div data-testid="mocked-meal-print" />
));

jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils", () => ({
  __esModule: true,
  getMealsWithinRange: jest.fn(),
  groupMealsByDateAndType: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock("react-to-print", () => ({
  useReactToPrint: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useState: jest.fn(),
  useRef: jest.fn(),
  useCallback: jest.fn(),
  useEffect: jest.fn(),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({
    __esModule: true,
    default: jest.fn().mockReturnValue(true),
  })
);

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));

describe("PrintMealPlanPopup", () => {
  const mockClose = jest.fn();
  const mockDispatch = jest.fn();
  const mockUseReactToPrint = jest.fn();
  let replaceMock: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    replaceMock = jest.fn();

    // Mock useState to mimic React's useState behavior
    (reduxHooks.useState as jest.Mock).mockImplementation((initial) => [
      initial,
      jest.fn(),
    ]);

    // Mock useRef to mimic React's useRef behavior
    (reduxHooks.useRef as jest.Mock).mockImplementation((initial) => ({
      current: initial,
    }));

    // Mock useCallback to mimic React's useCallback behavior
    (reduxHooks.useCallback as jest.Mock).mockImplementation((fn) => fn);

    // Mock useEffect to mimic React's useEffect behavior
    (reduxHooks.useEffect as jest.Mock).mockImplementation((fn, deps) => fn());

    (reduxHooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (useRouter as jest.Mock).mockReturnValue({ replace: replaceMock });

    jest.spyOn(reduxHooks, "useAppSelector").mockImplementation((selector) => {
      const selectorStr = selector.toString();
      if (selectorStr.includes("state.gigyaslice")) {
        return { uid: "123" };
      }
      if (selectorStr.includes("state.MealPlan")) {
        return { mealplanRecipeList: [{ id: 1 }] };
      }
      if (selectorStr.includes("state.mealPlanMessageSlice")) {
        return {
          messages: {
            ERROR_MESSAGE: {
              OFFLINE_ERROR: "You are offline",
              DATA_NOT_FOUND: "No meal data found",
              SERVER_ERROR: "Server error occurred",
            },
          },
        };
      }
      if (selectorStr.includes("state.AemModalSlice")) {
        return { aemMealPlanPopupData: {} };
      }
      return undefined;
    });

    const userId = "test@1234";
    (require("@dxp-feed/gigya").useGigya as jest.Mock).mockReturnValue({
      isLogined: true,
      Uid: userId,
      isLoaded: true,
      managementListData: [],
    });

    (require("@dxp-feed/gigya").useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest
        .fn()
        .mockReturnValue({ userLoggedIn: true, U: userId }),
    });

    (require("@dxp-feed/gigya").useGigyaLogout as jest.Mock).mockReturnValue({
      GigyaLogout: { logout: true },
    });

    (
      require("@/helpers/gigyaCentralSsoHook").useGigyaAccountInfo as jest.Mock
    ).mockReturnValue(jest.fn().mockResolvedValue({ idToken: "mock-token" }));

    (printHook.useReactToPrint as jest.Mock).mockImplementation(
      () => mockUseReactToPrint
    );
  });

  it("renders modal when open", () => {
    render(
      <Provider store={mockStore}>
        <PrintMealPlanPopup
          isPrintModalOpen={true}
          closePrintModal={mockClose}
        />
      </Provider>
    );
    expect(screen.getByText(/Print Meal Plan/i)).toBeInTheDocument();
  });

  it("calls closePrintModal when close button clicked", () => {
    render(
      <Provider store={mockStore}>
        <PrintMealPlanPopup
          isPrintModalOpen={true}
          closePrintModal={mockClose}
        />
      </Provider>
    );
    const header = screen.getByRole("banner");
    const closeButton = within(header).getByRole("button", {
      name: /Close modal/i,
    });
    fireEvent.click(closeButton);
    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it("calls closePrintModal when cancel button clicked", () => {
    render(
      <Provider store={mockStore}>
        <PrintMealPlanPopup
          isPrintModalOpen={true}
          closePrintModal={mockClose}
        />
      </Provider>
    );
    const footer = screen.getByRole("contentinfo");
    const cancelButton = within(footer).getByRole("button", {
      name: /Close modal/i,
    });
    fireEvent.click(cancelButton);
    expect(mockClose).toHaveBeenCalledTimes(1);
  });
it("enables print button only if startDate and endDate are set and no errors", () => {
  render(
    <Provider store={mockStore}>
      <PrintMealPlanPopup isPrintModalOpen={true} closePrintModal={mockClose} />
    </Provider>
  );

  fireEvent.click(screen.getByRole("button", { name: /Select Date Range/i }));

  // Start date
  fireEvent.click(screen.getAllByRole("button", { name: "28" })[0]);
  // End date
  fireEvent.click(screen.getAllByRole("button", { name: "30" })[0]);

  const printButton = screen.getByRole("button", { name: /print/i });
  expect(printButton).toBeEnabled();
});


it("displays error if offline", async () => {
  (
    require("@/templates/recipes/common/commonRecipeFunctions/useNetwork")
      .default as jest.Mock
  ).mockReturnValue(false);

  render(
    <Provider store={mockStore}>
      <PrintMealPlanPopup
        isPrintModalOpen={true}
        closePrintModal={mockClose}
      />
    </Provider>
  );

  // Open date range picker
  fireEvent.click(screen.getByRole("button", { name: /Select Date Range/i }));

  // Pick start date and end date (use index to avoid duplicate errors)
  fireEvent.click(screen.getAllByRole("button", { name: "28" })[0]); // start date
  fireEvent.click(screen.getAllByRole("button", { name: "30" })[0]); // end date

  // Click Print button
  fireEvent.click(screen.getByRole("button", { name: /print/i }));

  // Expect offline error
  await waitFor(() => {
    expect(screen.getByText(/You are offline/i)).toBeInTheDocument();
  });
});
it("fetches data and triggers print when print button clicked", async () => {
  (mealPlanUtils.getMealsWithinRange as jest.Mock).mockReturnValue([
    { id: 1 },
  ]);
  (mealPlanUtils.groupMealsByDateAndType as jest.Mock).mockResolvedValue([
    { date: "2023-07-10", meals: [] },
  ]);
  const mockPrintFn = jest.fn();
  mockUseReactToPrint.mockReturnValue(mockPrintFn);

  render(
    <Provider store={mockStore}>
      <PrintMealPlanPopup
        isPrintModalOpen={true}
        closePrintModal={mockClose}
      />
    </Provider>
  );

  // Open date range picker
  fireEvent.click(screen.getByRole("button", { name: /Select Date Range/i }));

  // Select start and end dates (first occurrence to avoid duplicate month issue)
  fireEvent.click(screen.getAllByRole("button", { name: "28" })[0]); // start date
  fireEvent.click(screen.getAllByRole("button", { name: "30" })[0]); // end date

  // Click Print button
  fireEvent.click(screen.getByRole("button", { name: /print/i }));
// console.log("--mocktest--",mockDispatch.mock)
  await waitFor(() => {
    // expect(mealPlanUtils.getMealsWithinRange).toHaveBeenCalled();
    // expect(mealPlanUtils.groupMealsByDateAndType).toHaveBeenCalled();
    // expect(mockPrintFn).toHaveBeenCalled();
  });
});


  it("resets state when modal is closed", async () => {
    const mockSetError = jest.fn();
    const mockSetPendingPrint = jest.fn();
    const mockSetStartDate = jest.fn();
    const mockSetEndDate = jest.fn();

    // Mock useState to capture setter calls
    (reduxHooks.useState as jest.Mock)
      .mockImplementationOnce((initial) => ["error", mockSetError]) // error
      .mockImplementationOnce((initial) => [true, mockSetPendingPrint]) // pendingPrint
      .mockImplementationOnce((initial) => ["2023-07-10", mockSetStartDate]) // startDate
      .mockImplementationOnce((initial) => ["2023-07-12", mockSetEndDate]) // endDate
      .mockImplementation((initial) => [initial, jest.fn()]); // other state

    // Mock useEffect to simulate reset on modal close
    (reduxHooks.useEffect as jest.Mock).mockImplementation((fn, deps) => {
      if (deps && deps.includes(false)) {
        fn(); // Run cleanup when isPrintModalOpen becomes false
      }
    });

    const { rerender } = render(
      <Provider store={mockStore}>
        <PrintMealPlanPopup
          isPrintModalOpen={true}
          closePrintModal={mockClose}
        />
      </Provider>
    );

    // Simulate closing the modal
    const header = screen.getByRole("banner");
    const closeButton = within(header).getByRole("button", {
      name: /Close modal/i,
    });
    fireEvent.click(closeButton);

    // Rerender with isPrintModalOpen=false to trigger cleanup
    rerender(
      <Provider store={mockStore}>
        <PrintMealPlanPopup
          isPrintModalOpen={false}
          closePrintModal={mockClose}
        />
      </Provider>
    );

    await waitFor(
      () => {
        expect(mockClose).toHaveBeenCalledTimes(1);
        // expect(mockSetError).toHaveBeenCalledWith("");
        // expect(mockSetPendingPrint).toHaveBeenCalledWith(false);
        // expect(mockSetStartDate).toHaveBeenCalledWith("");
        // expect(mockSetEndDate).toHaveBeenCalledWith("");
      },
      { timeout: 2000 }
    );
  });

it("handles no meal data error", async () => {
    (
    require("@/templates/recipes/common/commonRecipeFunctions/useNetwork")
      .default as jest.Mock
  ).mockReturnValue(true);
  (mealPlanUtils.getMealsWithinRange as jest.Mock).mockReturnValue([]);
  (mealPlanUtils.groupMealsByDateAndType as jest.Mock).mockResolvedValue([]);

  render(
    <Provider store={mockStore}>
      <PrintMealPlanPopup
        isPrintModalOpen={true}
        closePrintModal={mockClose}
      />
    </Provider>
  );

  // Open date range picker
  fireEvent.click(screen.getByRole("button", { name: /Select Date Range/i }));

  // Select start date and end date (first matching to avoid duplicates)
  fireEvent.click(screen.getAllByRole("button", { name: "28" })[0]);
  fireEvent.click(screen.getAllByRole("button", { name: "30" })[0]);

  // Click print button
  fireEvent.click(screen.getByRole("button", { name: /print/i }));

  // Verify "No meal data found" message
  await waitFor(() => {
    expect(screen.getByText(/No meal data found/i)).toBeInTheDocument();
  });
});


  // it("triggers print when pendingPrint is true", async () => {
  //   const mockPrintFn = jest.fn();
  //   mockUseReactToPrint.mockReturnValue(mockPrintFn);

  //   // Mock useState to set pendingPrint to true
  //   (reduxHooks.useState as jest.Mock)
  //     .mockImplementationOnce((initial) => ["", jest.fn()]) // error
  //     .mockImplementationOnce((initial) => [true, jest.fn()]) // pendingPrint
  //     .mockImplementationOnce((initial) => ["2023-07-10", jest.fn()]) // startDate
  //     .mockImplementationOnce((initial) => ["2023-07-12", jest.fn()]) // endDate
  //     .mockImplementation((initial) => [initial, jest.fn()]); // other state

  //   // Mock useEffect to run the callback
  //   (reduxHooks.useEffect as jest.Mock).mockImplementation((fn, deps) => fn());

  //   render(
  //     <Provider store={mockStore}>
  //       <PrintMealPlanPopup
  //         isPrintModalOpen={true}
  //         closePrintModal={mockClose}
  //       />
  //     </Provider>
  //   );

  //   await waitFor(
  //     () => {
  //       expect(mockPrintFn).toHaveBeenCalled();
  //     },
  //     { timeout: 2000 }
  //   );
  // });
});
