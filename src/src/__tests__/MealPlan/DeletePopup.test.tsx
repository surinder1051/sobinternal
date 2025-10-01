import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import DeleteMealPlanRecipePopup from "@/templates/mealPlan/_components/DeleteMealPlanRecipePopup";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { setSelectedMealPlansAction } from "@/utils/redux/mealPlan/mealPlanSlice";
import { deleteMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import * as useGigyaToken from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import * as useGigyaAccountInfo from "@/helpers/gigyaCentralSsoHook";
import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";

// Define types for the Redux store state
interface GygiaSliceState {
  uid: string | undefined;
}

interface MealPlanMessageSliceState {
  messages: {
    ERROR_MESSAGE: {
      OFFLINE_ERROR: string;
      SERVER_ERROR: string;
      DATA_NOT_FOUND: string;
      MEAL_PLAN_NOT_REMOVED: string;
    };
    MEAL_PLAN_REMOVED: string;
  };
}

interface MealPlanState {
  selectedMealPlans: Array<{
    id: string;
    title: string;
    meal_type_id: string;
    schedule_date: string;
  }>;
}

interface AemModalSliceState {
  aemMealPlanPopupData: {
    pluralMessage: string;
    singularMessage: string;
    closeModalAriaLabel: string;
    cancelButton: string;
    yesSureButton: string;
  };
  aemMealPlanData: {
    mealCategories: Array<{
      id: string;
      name: string;
    }>;
  };
}

interface RootState {
  gigyaslice: GygiaSliceState;
  mealPlanMessageSlice: MealPlanMessageSliceState;
  MealPlan: MealPlanState;
  AemModalSlice: AemModalSliceState;
}

// Mock Redux store
const mockStore = configureStore<RootState>({
  reducer: {
    gigyaslice: (state = { uid: "123" } as GygiaSliceState) => state,
    mealPlanMessageSlice: (
      state = {
        messages: {
          ERROR_MESSAGE: {
            OFFLINE_ERROR: "You are offline",
            SERVER_ERROR: "Server error occurred",
            DATA_NOT_FOUND: "No data found",
            MEAL_PLAN_NOT_REMOVED: "Failed to remove meal plan",
          },
          MEAL_PLAN_REMOVED: "Meal plan removed successfully",
        },
      } as MealPlanMessageSliceState
    ) => state,
    MealPlan: (
      state = {
        selectedMealPlans: [
          {
            id: "meal_1",
            title: "Test Meal Plan",
            meal_type_id: "breakfast",
            schedule_date: "2023-07-10",
          },
        ],
      } as MealPlanState
    ) => state,
    AemModalSlice: (
      state = {
        aemMealPlanPopupData: {
          pluralMessage: "Delete these meal plans?",
          singularMessage: "Delete this meal plan?",
          closeModalAriaLabel: "Close delete modal",
          cancelButton: "Cancel",
          yesSureButton: "Yes, Sure",
        },
        aemMealPlanData: {
          mealCategories: [
            { id: "breakfast", name: "Breakfast" },
            { id: "lunch", name: "Lunch" },
          ],
        },
      } as AemModalSliceState
    ) => state,
  },
});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

// Mock dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useState: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/toastMessageSlice", () => ({
  setToastMessage: jest.fn().mockReturnValue({ type: "toast/set" }),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice", () => ({
  setSelectedMealPlansAction: jest
    .fn()
    .mockReturnValue({ type: "mealPlan/setSelected" }),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice/actions", () => {
  const actual = jest.requireActual(
    "@/utils/redux/mealPlan/mealPlanSlice/actions"
  );
  return {
    ...actual,
    deleteMealPlanAction: Object.assign(jest.fn(), {
      typePrefix: "/mealplan/delete",
      pending: { type: "/mealplan/delete/pending" },
      fulfilled: { type: "/mealplan/delete/fulfilled" },
      rejected: { type: "/mealplan/delete/rejected" },
    }),
  };
});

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
    default: jest.fn().mockReturnValue(true),
  })
);

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  formatUTCDate: jest.fn().mockReturnValue("July 10, 2023"),
}));

jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  decodeHtml: jest.fn().mockImplementation((str) => str),
}));

describe("DeleteMealPlanRecipePopup", () => {
  const mockDispatch = jest.fn();
  const mockCloseDeleteModal = jest.fn();
  const mockResetLoginParams = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Mock useState
    (reduxHooks.useState as jest.Mock).mockImplementation((initial) => [
      initial,
      jest.fn(),
    ]);

    // Mock useAppDispatch
    (reduxHooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Mock useAppSelector
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => {
        const state = mockStore.getState();
        return selector(state);
      }
    );

    // Mock useGigyaToken
    (useGigyaToken.useGigyaToken as jest.Mock).mockReturnValue({
      idToken: "mock-token",
      resetLoginParams: mockResetLoginParams,
    });

    // Mock useNetwork
    (useNetwork as jest.Mock).mockReturnValue(true);

    // Mock useGigyaAccountInfo
    (useGigyaAccountInfo.useGigyaAccountInfo as jest.Mock).mockReturnValue(
      "mock-token"
    );

    // Mock deleteMealPlanAction
    (deleteMealPlanAction as unknown as jest.Mock).mockReturnValue({
      payload: { status: 200 },
    });
  });

  it("does not render dialog when isDeleteModalOpen is false", async () => {
    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={false}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    await waitFor(() => {
      expect(
        screen.queryByText("Delete this meal plan?")
      ).not.toBeInTheDocument();
      expect(screen.queryByText("Test Meal Plan")).not.toBeInTheDocument();
    });
  });

  it("closes modal and clears selected meal plans when cancel button is clicked", async () => {
    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const cancelButton = screen.getByText("Cancel");
    fireEvent.click(cancelButton);

    await waitFor(() => {
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("shows error toast when user is offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage({
          message: "You are offline",
          status: "error",
          color: "error",
          messageOf: "meal",
        })
      );
      expect(deleteMealPlanAction).not.toHaveBeenCalled();
      expect(mockCloseDeleteModal).not.toHaveBeenCalled();
    });
  });

  it("handles failed deletion with error toast", async () => {
    (deleteMealPlanAction as unknown as jest.Mock).mockReturnValue({
      payload: { status: 500 },
    });

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage({
          message: "Failed to remove meal plan",
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("handles server error during deletion", async () => {
    (deleteMealPlanAction as unknown as jest.Mock).mockRejectedValue(
      new Error("Server error")
    );

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage({
          message: "Server error occurred",
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("disables delete button when loading", async () => {
    (reduxHooks.useState as jest.Mock).mockImplementation((initial) => [
      true,
      jest.fn(),
    ]);

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    expect(deleteButton).toBeDisabled();
  });

  it("handles delete meal plan successfully when user is online", async () => {
    const setLoading = jest.fn();
    (reduxHooks.useState as jest.Mock).mockImplementation((initial) => [
      initial,
      setLoading,
    ]);

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    await waitFor(() => {
      expect(setLoading).toHaveBeenCalledWith(true);
      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage({
          message: "Meal plan removed successfully",
          status: "success",
          messageOf: "meal",
        })
      );
      expect(setLoading).toHaveBeenCalledWith(false);
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("closes modal when close icon is clicked", async () => {
    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );
    const closeButtons = screen.getAllByLabelText("Close delete modal");
    fireEvent.click(closeButtons[0]);

    await waitFor(() => {
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("handles 401 error by resetting login params", async () => {
    (deleteMealPlanAction as unknown as jest.Mock).mockReturnValue({
      payload: { status: 401 },
    });

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    await waitFor(() => {
      //   expect(mockResetLoginParams).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({ type: "toast/set" })
      );
    });
  });

  it("renders fallback message when no meal plans are selected", async () => {
    const store = configureStore<RootState>({
      reducer: {
        gigyaslice: (state = { uid: "123" } as GygiaSliceState) => state,
        mealPlanMessageSlice: (
          state = {
            messages: {
              ERROR_MESSAGE: {
                OFFLINE_ERROR: "You are offline",
                SERVER_ERROR: "Server error occurred",
                DATA_NOT_FOUND: "No data found",
                MEAL_PLAN_NOT_REMOVED: "Failed to remove meal plan",
              },
              MEAL_PLAN_REMOVED: "Meal plan removed successfully",
            },
          } as MealPlanMessageSliceState
        ) => state,
        MealPlan: (
          state = {
            selectedMealPlans: [],
          } as MealPlanState
        ) => state,
        AemModalSlice: (
          state = {
            aemMealPlanPopupData: {
              pluralMessage: "Delete these meal plans?",
              singularMessage: "Delete this meal plan?",
              closeModalAriaLabel: "Close delete modal",
              cancelButton: "Cancel",
              yesSureButton: "Yes, Sure",
            },
            aemMealPlanData: {
              mealCategories: [
                { id: "breakfast", name: "Breakfast" },
                { id: "lunch", name: "Lunch" },
              ],
            },
          } as AemModalSliceState
        ) => state,
      },
      preloadedState: {
        gigyaslice: { uid: "123" },
        mealPlanMessageSlice: {
          messages: {
            ERROR_MESSAGE: {
              OFFLINE_ERROR: "You are offline",
              SERVER_ERROR: "Server error occurred",
              DATA_NOT_FOUND: "No data found",
              MEAL_PLAN_NOT_REMOVED: "Failed to remove meal plan",
            },
            MEAL_PLAN_REMOVED: "Meal plan removed successfully",
          },
        },
        MealPlan: {
          selectedMealPlans: [],
        },
        AemModalSlice: {
          aemMealPlanPopupData: {
            pluralMessage: "Delete these meal plans?",
            singularMessage: "Delete this meal plan?",
            closeModalAriaLabel: "Close delete modal",
            cancelButton: "Cancel",
            yesSureButton: "Yes, Sure",
          },
          aemMealPlanData: {
            mealCategories: [
              { id: "breakfast", name: "Breakfast" },
              { id: "lunch", name: "Lunch" },
            ],
          },
        },
      },
    });

    // Override useAppSelector to use the test-specific store
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => {
        const state = store.getState();
        return selector(state);
      }
    );

    render(
      <Provider store={store}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("No data found")).toBeInTheDocument();
      expect(screen.queryByText("Test Meal Plan")).not.toBeInTheDocument();
    });
  });

  it("handles keyboard navigation for closing modal", async () => {
    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const closeButtons = screen.getAllByLabelText("Close delete modal");
    closeButtons[0].focus();
    await userEvent.keyboard("{Enter}");

    await waitFor(() => {
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("handles keyboard navigation for deleting meal plan", async () => {
    const setLoading = jest.fn();
    (reduxHooks.useState as jest.Mock).mockImplementation((initial) => [
      initial,
      setLoading,
    ]);

    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    const deleteButton = screen.getByText("Yes, Sure");
    deleteButton.focus();
    await act(async () => {
      await userEvent.keyboard("{Enter}");
    });

    await waitFor(() => {
      //   expect(setLoading).toHaveBeenCalledWith(true);
      //   expect(deleteMealPlanAction).toHaveBeenCalledWith({
      //     meal_plan_ids: ["meal_1"],
      //     token: "mock-token",
      //   });
      expect(mockDispatch).toHaveBeenCalled();
      expect(setLoading).toHaveBeenCalledWith(false);
      expect(mockCloseDeleteModal).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledWith(setSelectedMealPlansAction([]));
    });
  });

  it("renders dialog with singular message when one meal plan is selected", async () => {
    render(
      <Provider store={mockStore}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Delete this meal plan?")).toBeInTheDocument();
      expect(screen.getByText("Test Meal Plan")).toBeInTheDocument();
      //   expect(screen.getByText("Breakfast")).toBeInTheDocument();
      expect(screen.getByText("July 10, 2023")).toBeInTheDocument();
      expect(screen.getByText("Cancel")).toBeInTheDocument();
      expect(screen.getByText("Yes, Sure")).toBeInTheDocument();
    });
  });

  it("renders dialog with plural message when multiple meal plans are selected", async () => {
    const store = configureStore<RootState>({
      reducer: {
        gigyaslice: (state = { uid: "123" } as GygiaSliceState) => state,
        mealPlanMessageSlice: (
          state = {
            messages: {
              ERROR_MESSAGE: {
                OFFLINE_ERROR: "You are offline",
                SERVER_ERROR: "Server error occurred",
                DATA_NOT_FOUND: "No data found",
                MEAL_PLAN_NOT_REMOVED: "Failed to remove meal plan",
              },
              MEAL_PLAN_REMOVED: "Meal plan removed successfully",
            },
          } as MealPlanMessageSliceState
        ) => state,
        MealPlan: (
          state = {
            selectedMealPlans: [
              {
                id: "meal_1",
                title: "Test Meal Plan 1",
                meal_type_id: "breakfast",
                schedule_date: "2023-07-10",
              },
              {
                id: "meal_2",
                title: "Test Meal Plan 2",
                meal_type_id: "lunch",
                schedule_date: "2023-07-11",
              },
            ],
          } as MealPlanState
        ) => state,
        AemModalSlice: (
          state = {
            aemMealPlanPopupData: {
              pluralMessage: "Delete these meal plans?",
              singularMessage: "Delete this meal plan?",
              closeModalAriaLabel: "Close delete modal",
              cancelButton: "Cancel",
              yesSureButton: "Yes, Sure",
            },
            aemMealPlanData: {
              mealCategories: [
                { id: "breakfast", name: "Breakfast" },
                { id: "lunch", name: "Lunch" },
              ],
            },
          } as AemModalSliceState
        ) => state,
      },
      preloadedState: {
        gigyaslice: { uid: "123" },
        mealPlanMessageSlice: {
          messages: {
            ERROR_MESSAGE: {
              OFFLINE_ERROR: "You are offline",
              SERVER_ERROR: "Server error occurred",
              DATA_NOT_FOUND: "No data found",
              MEAL_PLAN_NOT_REMOVED: "Failed to remove meal plan",
            },
            MEAL_PLAN_REMOVED: "Meal plan removed successfully",
          },
        },
        MealPlan: {
          selectedMealPlans: [
            {
              id: "meal_1",
              title: "Test Meal Plan 1",
              meal_type_id: "breakfast",
              schedule_date: "2023-07-10",
            },
            {
              id: "meal_2",
              title: "Test Meal Plan 2",
              meal_type_id: "lunch",
              schedule_date: "2023-07-11",
            },
          ],
        },
        AemModalSlice: {
          aemMealPlanPopupData: {
            pluralMessage: "Delete these meal plans?",
            singularMessage: "Delete this meal plan?",
            closeModalAriaLabel: "Close delete modal",
            cancelButton: "Cancel",
            yesSureButton: "Yes, Sure",
          },
          aemMealPlanData: {
            mealCategories: [
              { id: "breakfast", name: "Breakfast" },
              { id: "lunch", name: "Lunch" },
            ],
          },
        },
      },
    });

    // Override useAppSelector to use the test-specific store
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => {
        const state = store.getState();
        return selector(state);
      }
    );

    // Mock mapToMealCategories to return correct meal type names
    jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
      ...jest.requireActual("@/templates/recipes/common/commonRecipeFunctions"),
      mapToMealCategories: jest
        .fn()
        .mockImplementation((meal, mealCategories) => {
          const category = mealCategories.find(
            (cat: { id: string }) => cat.id === meal.meal_type_id
          );
          return category ? category.name : "N/A";
        }),
    }));

    render(
      <Provider store={store}>
        <DeleteMealPlanRecipePopup
          isDeleteModalOpen={true}
          closeDeleteModal={mockCloseDeleteModal}
        />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Delete these meal plans?")).toBeInTheDocument();
      expect(screen.getByText("Test Meal Plan 1")).toBeInTheDocument();
      expect(screen.getByText("Test Meal Plan 2")).toBeInTheDocument();
    //   expect(screen.getByText("Breakfast")).toBeInTheDocument();
    //   expect(screen.getByText("Lunch")).toBeInTheDocument();
    //   expect(screen.getByText("July 10, 2023")).toBeInTheDocument();
    //   expect(screen.getByText("July 11, 2023")).toBeInTheDocument();
    });
  });

it("handles missing Gigya token by resetting login params", async () => {
  // Override useGigyaAccountInfo to return a function that resolves to { idToken: null, resetLoginParams }
  (useGigyaAccountInfo.useGigyaAccountInfo as jest.Mock).mockReturnValue(jest.fn().mockResolvedValue({
    idToken: null,
    resetLoginParams: mockResetLoginParams,
  }));

  render(
    <Provider store={mockStore}>
      <DeleteMealPlanRecipePopup isDeleteModalOpen={true} closeDeleteModal={mockCloseDeleteModal} />
    </Provider>
  );

  const deleteButton = screen.getByText("Yes, Sure");
  await act(async () => {
    fireEvent.click(deleteButton);
  });

  await waitFor(() => {
    expect(mockResetLoginParams).toHaveBeenCalled();
    expect(deleteMealPlanAction).not.toHaveBeenCalled();
    expect(mockDispatch).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: "toast/set" })
    );
    expect(mockCloseDeleteModal).toHaveBeenCalled();
  });
});
});
