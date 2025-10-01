import React from "react";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import Wrapper from "@/templates/gigya/MyProfile"; // Ensure this path is correct for your project

// Mock external modules
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  ScreenSetComponent: jest.fn(() => null),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui", () => ({
  Columns: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Row: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@/helpers/storageHelper", () => ({
  getFromLocalStorage: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  useLogin: jest.fn(() => ({ loadLogin: jest.fn() })),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
}));

// Mock setRenderMemo and cast its type to Jest.Mock immediately
jest.mock("@/utils/redux/gigya", () => ({
  setRenderMemo: jest.fn((payload) => ({ type: "SET_RENDER_MEMO", payload })),
}));

jest.mock("@/components/Breadcrumb", () => ({
  __esModule: true, // This is important for default exports
  default: ({ breadcrumbList }: { breadcrumbList: any[] }) => (
    <nav data-testid="breadcrumb">
      {breadcrumbList.map((item, index) => (
        <span key={index}>{item.text}</span>
      ))}
    </nav>
  ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, onClick, href }: any) => (
    <button
      type="button"
      onClick={onClick}
      data-testid="delete-account-link"
      data-href={href}
    >
      {children}
    </button>
  ),
}));

jest.mock("@/components/Header/UserInfo/deleteAccountPopup", () => ({
  __esModule: true,
  default: ({
    isOpen,
    setIsOpen,
  }: {
    isOpen: boolean;
    setIsOpen: (val: boolean) => void;
  }) =>
    isOpen ? (
      <div data-testid="delete-account-popup">Delete Account Popup Content</div>
    ) : null,
}));

// Mock the GigyaScreenSet constant from '@/utils/constant'
// Ensure these values match what the actual component expects based on your application's constants
jest.mock("@/utils/constant", () => ({
  GigyaScreenSet: {
    profile: {
      screenset: "Safeway-ProfileUpdate-DXP", // Updated to match error output
      page: "gigya-update-profile-screen", // Updated to match error output
    },
    // Add other screen sets if they are accessed by the Wrapper component, e.g., changePassword
    changePassword: {
      screenset: "Safeway-RegistrationLogin-DXP", // Assuming this is correct from previous context
      page: "gigya-reset-password-screen", // Assuming this is correct from previous context
    },
  },
}));

// Import mocked functions and constants
import { useGigya, ScreenSetComponent } from "@dxp-feed/gigya";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useDispatch } from "react-redux";
import { setRenderMemo } from "@/utils/redux/gigya"; // Import directly

// Define the GigyaScreenSet constant for reference in tests (it's mocked above for component import)
const GigyaScreenSet = {
  profile: {
    screenset: "Safeway-ProfileUpdate-DXP",
    page: "gigya-update-profile-screen",
  },
};

// Mock environment variables
const MOCKED_ENV = {
  NEXT_PUBLIC_DEFAULT_REGION: "us",
  NEXT_PUBLIC_DEFAULT_BRAND: "brandA",
  NEXT_PUBLIC_DEFAULT_LOCALE: "en-US",
  NEXT_PUBLIC_DEFAULT_HOME_BANNER: "homeBanner123",
};

// Helper function to create a mock NodeList
const createMockNodeList = (elements: HTMLElement[]): NodeList => {
  const nodeList = elements as any; // Cast to any to allow adding properties
  nodeList.item = (index: number) => elements[index] || null;
  return nodeList;
};

describe("Wrapper", () => {
  const originalEnv = process.env;
  let mockLoadLogin: jest.Mock;
  let mockDispatch: jest.Mock;

  // Store the original MutationObserver
  const OriginalMutationObserver = window.MutationObserver;
  // Initialize spies here so they are always defined at the top level
  let observeMock: jest.Mock;
  let disconnectMock: jest.Mock;
  let mutationObserverCallback: MutationCallback;

  beforeAll(() => {
    process.env = { ...originalEnv, ...MOCKED_ENV };

    // Initialize spies for MutationObserver before any test runs
    observeMock = jest.fn();
    disconnectMock = jest.fn();

    // Mock MutationObserver globally for the test suite
    class MockMutationObserver {
      constructor(callback: MutationCallback) {
        mutationObserverCallback = callback;
      }
      // Assign the pre-initialized mocks to the instance methods
      observe = observeMock;
      disconnect = disconnectMock;
    }
    window.MutationObserver = MockMutationObserver as any;
  });

  beforeEach(() => {
    // Re-initialize mocks for each test to ensure a clean state
    observeMock.mockClear();
    disconnectMock.mockClear();
    mutationObserverCallback = jest.fn();

    (useGigya as jest.Mock).mockClear();
    (ScreenSetComponent as jest.Mock).mockClear();
    (getFromLocalStorage as jest.Mock).mockClear();
    (useLogin as jest.Mock).mockClear();
    (useAppSelector as jest.Mock).mockClear(); // Clear the mock before setting implementation
    (useDispatch as jest.Mock).mockClear();
    (setRenderMemo as any).mockClear(); // Directly clear the imported mock, now correctly typed by jest.mock

    mockLoadLogin = jest.fn();
    (useLogin as jest.Mock).mockReturnValue({ loadLogin: mockLoadLogin });

    mockDispatch = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Default mock for useAppSelector implementation
    (useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: any) => any) => {
        // Provide a default state for the selector
        const defaultState = {
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            renderMemoProfile: false,
          },
        };
        return selector(defaultState);
      }
    );
  });

  afterAll(() => {
    process.env = originalEnv;
    window.MutationObserver = OriginalMutationObserver; // Restore original MutationObserver
  });

  it("should not render ScreenSetComponent if renderMemoProfile is true", async () => {
    (useGigya as jest.Mock).mockReturnValue({ isLoaded: true, gigya: {} });
    (useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: any) => any) => {
        const state = {
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            renderMemoProfile: true,
          },
        };
        return selector(state);
      }
    );

    render(<Wrapper />);

    // Give time for useEffect to run, but ScreenSetComponent should not be called
    await waitFor(() => {
      expect(ScreenSetComponent).not.toHaveBeenCalled();
    });
    expect(mockDispatch).toHaveBeenCalledWith(
      setRenderMemo({ renderMemoProfile: false })
    ); // Use setRenderMemo for the action object
  });
});
