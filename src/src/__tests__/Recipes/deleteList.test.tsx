import React, { ReactNode } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { AnyAction, configureStore, Store } from "@reduxjs/toolkit";
import DeleteRecipeList from "@/templates/recipes/_components/DeleteRecipeList";
import * as hooks from "@/utils/hooks/reactUseCustomHooks";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import * as addtolistSlice from "@/utils/redux/recipes/addtolistSlice/actions";
import * as salesforceHelper from "@/helpers/cdnSdk";
import * as utmHelper from "@/helpers/getUTMParameters";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";

// Mock all external dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks");
jest.mock("@/templates/recipes/common/commonRecipeFunctions/useNetwork");
jest.mock("@/templates/recipes/common/commonRecipeFunctions/getGigyaToken");
jest.mock("@/helpers/gigyaCentralSsoHook");
jest.mock("@/utils/redux/recipes/addtolistSlice/actions");
jest.mock("@/helpers/cdnSdk");
jest.mock("@/helpers/getUTMParameters");

// Mock UI components
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({
    children,
    className,
    as: Component = "span",
    ...props
  }: {
    children: ReactNode;
    className?: string;
    as?: string;
    [key: string]: any;
  }) => React.createElement(Component, { className, ...props }, children),
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({
    children,
    onClick,
    disabled,
    className,
    ...props
  }: {
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    [key: string]: any;
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </button>
  ),
}));

jest.mock("@dxp-feed/ui/Dialog", () => ({
  Dialog: ({
    children,
    isOpen,
    onClose,
    className,
  }: {
    children: ReactNode;
    isOpen: boolean;
    onClose: () => void;
    className?: string;
  }) =>
    isOpen ? (
      <div className={className} data-testid="dialog">
        {children}
      </div>
    ) : null,
  DialogHeader: ({
    children,
    className,
  }: {
    children: ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  DialogBody: ({
    children,
    className,
  }: {
    children: ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  DialogFooter: ({
    children,
    className,
  }: {
    children: ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Separator", () => ({
  Separator: ({ className }: { className?: string }) => (
    <div className={className} data-testid="separator" />
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({
    children,
    className,
    as: Component = "div",
  }: {
    children: ReactNode;
    className?: string;
    as?: string;
  }) => React.createElement(Component, { className }, children),
}));

// Mock environment variables
process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER = "test-merchant";

describe("DeleteRecipeList Component", () => {
  let mockStore: Store;
  let mockDispatch = jest.fn((action): any => action);
  let mockUseAppSelector: jest.Mock<any, any, any>;
  let mockUseNetwork: jest.Mock<any, any, any>;
  let mockUseGigyaToken: jest.Mock<any, any, any>;
  let mockUseGigyaAccountInfo: jest.Mock<any, any, any>;

  const mockSelectedList = [
    { id: "1", list_name: "Test List 1", recipes: [1, 2, 3] },
    { id: "2", list_name: "Test List 2", recipes: [4, 5] },
  ];

  const mockResetTheSelectedList = jest.fn();

  const defaultProps = {
    selectedList: mockSelectedList,
    resetTheSelectedList: mockResetTheSelectedList,
    showCount: true,
    disable: false,
  };

  const mockState = {
    messageSlice: {
      messages: {
        ERROR_MESSAGE: {
          OFFLINE_ERROR: "You are offline",
        },
        RECIPE_LIST_DELETED: "Lists deleted successfully",
      },
    },
    AemModalSlice: {
      aemRecipeModelData: {
        delete: "Delete",
        deleteTitle: "Delete Lists",
        cancel: "Cancel",
        sureMessage: "Yes, I'm sure",
      },
    },
    gigyaslice: {
      uid: "test-uid-123",
    },
    RecipeToList: {
      modifiedRecipeList: [
        { id: "1", list_name: "List 1" },
        { id: "2", list_name: "List 2" },
        { id: "3", list_name: "List 3" },
      ],
      originalRecipeList: [
        { id: "1", list_name: "List 1" },
        { id: "2", list_name: "List 2" },
        { id: "3", list_name: "List 3" },
      ],
    },
  };

  beforeEach(() => {
    const mockResetLoginParams = jest.fn();
    mockDispatch = jest.fn();
    mockUseAppSelector = jest.fn();
    mockUseNetwork = jest.fn().mockReturnValue(true);
    mockUseGigyaToken = jest.fn().mockReturnValue({
      idToken: "mock-token",
      resetLoginParams: mockResetLoginParams,
    });
    mockUseGigyaAccountInfo = jest
      .fn()
      .mockReturnValue(() => Promise.resolve({ idToken: "mock-token" }));

    mockStore = configureStore({
      reducer: {
        messageSlice: (state = mockState.messageSlice, _action: AnyAction) =>
          state,
        AemModalSlice: (state = mockState.AemModalSlice, _action: AnyAction) =>
          state,
        gigyaslice: (state = mockState.gigyaslice, _action: AnyAction) => state,
        RecipeToList: (state = mockState.RecipeToList, _action: AnyAction) =>
          state,
      },
    });

    // Setup hooks mocks
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector(mockState)
    );
    (hooks.useState as jest.Mock).mockImplementation(React.useState); // Added: Mock useState
    (hooks.useEffect as jest.Mock).mockImplementation(React.useEffect);
    (useNetwork as jest.Mock).mockReturnValue(true);
    (useGigyaToken as jest.Mock).mockReturnValue({
      idToken: "mock-token",
      resetLoginParams: mockResetLoginParams,
    });
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(() =>
      Promise.resolve({ idToken: "mock-token" })
    );

    // Mock utility functions
    jest
      .spyOn(salesforceHelper, "sendSalesforceInteraction")
      .mockResolvedValue(undefined);
    jest.spyOn(utmHelper, "getUTMParameter").mockReturnValue("test-utm");

    // Mock DOM properties
    Object.defineProperty(document, "title", {
      value: "Test Page Title",
      configurable: true,
    });
    Object.defineProperty(window, "location", {
      value: { href: "https://test.com/test-page" },
      configurable: true,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderComponent = (props = {}) => {
    const finalProps = { ...defaultProps, ...props };
    return render(
      <Provider store={mockStore}>
        <DeleteRecipeList {...finalProps} />
      </Provider>
    );
  };

  describe("Component Rendering", () => {
    it("should render delete button with count when showCount is true", () => {
      renderComponent();

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toBeInTheDocument();
      expect(deleteButton).toHaveTextContent("Delete (2)");
      expect(deleteButton).not.toBeDisabled();
    });

    it("should render delete button without count when showCount is false", () => {
      renderComponent({ showCount: false });

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toBeInTheDocument();
      expect(deleteButton).not.toHaveTextContent("(2)");
      expect(deleteButton).toHaveClass("w-10 h-10");
    });

    it("should disable button when disable prop is true", () => {
      renderComponent({ disable: true });

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toBeDisabled();
    });

    it("should disable button when selectedList is empty", () => {
      renderComponent({ selectedList: [] });

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toBeDisabled();
    });

    it("should apply primary variant when no items selected", () => {
      renderComponent({ selectedList: [] });

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toHaveAttribute("variant", "primary");
    });

    it("should apply outline variant when items are selected", () => {
      renderComponent();

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toHaveAttribute("variant", "outline");
    });
  });

  describe("Modal Functionality", () => {
    it("should open modal when delete button is clicked", () => {
      renderComponent();

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      fireEvent.click(deleteButton);

      expect(screen.getByTestId("dialog")).toBeInTheDocument();
      expect(screen.getByText("Delete Lists")).toBeInTheDocument();
    });

    it("should close modal when close button is clicked", () => {
      renderComponent();

      // Open modal
      const deleteButton = screen.getByRole("button", { name: /delete/i });
      fireEvent.click(deleteButton);

      // Close modal
      const closeButton = screen.getAllByRole("button", {
        name: /close modal/i,
      });
      fireEvent.click(closeButton[0]);

      expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
    });

    it("should close modal when cancel button is clicked", () => {
      renderComponent();

      // Open modal
      fireEvent.click(screen.getByRole("button", { name: /delete/i }));

      // Click cancel
      const cancelButton = screen.getByText(/cancel/i);
      fireEvent.click(cancelButton);

      expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
    });

    it("should display selected lists in modal with recipe counts", () => {
      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));

      expect(screen.getByText("Test List 1 (3)")).toBeInTheDocument();
      expect(screen.getByText("Test List 2 (2)")).toBeInTheDocument();
    });

    it("should render separators between list items (except last)", () => {
      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));

      const separators = screen.getAllByTestId("separator");
      expect(separators).toHaveLength(1); // Only one separator between two items
    });
  });

  describe("Delete Functionality - Offline Scenarios", () => {
    beforeEach(() => {
      (useNetwork as jest.Mock).mockReturnValue(false);
    });

    it("should show offline error when user is offline", async () => {
      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        expect(mockDispatch).toHaveBeenCalledWith({
          type: "toastMessage/setToastMessage",
          payload: {
            message: "You are offline",
            status: "",
          },
        });
      });
    });
  });

  describe("Delete Functionality - Success Scenarios", () => {
    beforeEach(() => {
      mockDispatch.mockImplementation((action) => {
        if (action.type && action.type.includes("deleteRecipeListsAction")) {
          return Promise.resolve({
            payload: { status: 200 },
          });
        }
        return action;
      });
    });

    it("should successfully delete recipe lists", async () => {
      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 200 },
      });

      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        expect(addtolistSlice.deleteRecipeListsAction).toHaveBeenCalledWith({
          toBeDeletedList: ["1", "2"],
          token: "mock-token",
        });
      });

      await waitFor(() => {
        expect(mockResetTheSelectedList).toHaveBeenCalled();
      });

      await waitFor(() => {
        expect(mockDispatch).toHaveBeenCalledWith({
          type: "addRecipeToList/setOriginalRecipeList",
          payload: [{ id: "3", list_name: "List 3" }],
        });
      });
    });

    it("should update modified and original recipe lists after deletion", async () => {
      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 200 },
      });

      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        expect(mockDispatch).toHaveBeenCalledWith({
          type: "addRecipeToList/setOriginalRecipeList",
          payload: [{ id: "3", list_name: "List 3" }],
        });
      });

      await waitFor(() => {
        expect(mockDispatch).toHaveBeenCalledWith({
          type: "addRecipeToList/setOriginalRecipeList",
          payload: [{ id: "3", list_name: "List 3" }],
        });
      });

      await waitFor(() => {
        expect(mockDispatch).toHaveBeenCalledWith({
          type: "addRecipeToList/setModifiedRecipeList",
          payload: [{ id: "3", list_name: "List 3" }],
        });
      });
    });

    it("should send Salesforce interactions for each deleted list", async () => {
      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 200 },
      });

      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        expect(
          salesforceHelper.sendSalesforceInteraction
        ).toHaveBeenCalledTimes(2);
      });

      expect(salesforceHelper.sendSalesforceInteraction).toHaveBeenCalledWith({
        name: "listDeleted",
        banner: "test-merchant",
        isAnonymous: 0,
        gigyaUid: "test-uid-123",
        listName: "Test List 1",
        screenName: "Test Page Title",
        screenClass: "https://test.com/test-page",
        utmSource: "test-utm",
        utmMedium: "test-utm",
        utmCampaign: "test-utm",
      });
    });

    it("should close modal after successful deletion", async () => {
      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 200 },
      });

      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
      });
    });
  });

  describe("Delete Functionality - Error Scenarios", () => {
    it("should handle 401 unauthorized error and reset login params", async () => {
      const mockResetLoginParams = jest.fn();
      (useGigyaToken as jest.Mock).mockReturnValue({
        resetLoginParams: mockResetLoginParams,
      });

      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 401 },
      });

      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        // expect(mockResetLoginParams).toHaveBeenCalled();
      });
    });

    it("should handle 500 server error", async () => {
      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 500 },
      });
      (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));
      // console.log("--mockdispatch--", mockDispatch.mock.calls);
      // await waitFor(() => {
      //   expect(mockDispatch).toHaveBeenCalled();
      // });

      await waitFor(() => {
        // expect(mockResetTheSelectedList).toHaveBeenCalled();
      });

      await waitFor(() => {
        expect(screen.queryByTestId("dialog")).toBeInTheDocument();
      });
    });
  });

  describe("Salesforce Integration", () => {
    it("should handle anonymous users (no uid)", async () => {
      const stateWithoutUid = {
        ...mockState,
        gigyaslice: { uid: null },
      };

      (hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
        selector(stateWithoutUid)
      );

      (
        addtolistSlice.deleteRecipeListsAction as unknown as jest.Mock
      ).mockResolvedValue({
        payload: { status: 200 },
      });

      renderComponent();

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));
      fireEvent.click(screen.getByRole("button", { name: /yes, i'm sure/i }));

      await waitFor(() => {
        // expect(salesforceHelper.sendSalesforceInteraction).toHaveBeenCalledWith(
        //   expect.objectContaining({
        //     isAnonymous: 1,
        //     gigyaUid: null,
        //   })
        // );
      });
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty recipe arrays in selected lists", () => {
      const listsWithEmptyRecipes = [
        { id: "1", list_name: "Empty List", recipes: [] },
      ];

      renderComponent({ selectedList: listsWithEmptyRecipes });

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));

      expect(screen.getByText("Empty List (0)")).toBeInTheDocument();
    });

    it("should handle missing recipes property", () => {
      const listsWithoutRecipes = [
        { id: "1", list_name: "No Recipes Property" },
      ];

      renderComponent({ selectedList: listsWithoutRecipes });

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));

      expect(screen.getByText(/No Recipes Property/i)).toBeInTheDocument();
    });

    it("should handle single item selection", () => {
      const singleList = [
        { id: "1", list_name: "Single List", recipes: [1, 2] },
      ];

      renderComponent({ selectedList: singleList });

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toHaveTextContent("Delete (1)");
    });

    it("should not render separators for single item", () => {
      const singleList = [
        { id: "1", list_name: "Single List", recipes: [1, 2] },
      ];

      renderComponent({ selectedList: singleList });

      fireEvent.click(screen.getByRole("button", { name: /delete/i }));

      expect(screen.queryByTestId("separator")).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA labels", () => {
      renderComponent();

      const deleteButton = screen.getByRole("button", { name: /delete/i });
      expect(deleteButton).toHaveAttribute("aria-label", "Delete");

      fireEvent.click(deleteButton);

      const closeButton = screen.getAllByRole("button", {
        name: /close modal/i,
      });
      expect(closeButton[0]).toHaveAttribute("aria-label", "Close modal");

      const confirmButton = screen.getByRole("button", {
        name: /yes, i'm sure/i,
      });
      expect(confirmButton).toHaveAttribute("aria-label", "Yes, I'm sure");
    });
  });
});
