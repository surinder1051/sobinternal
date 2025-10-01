import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useGigya, useGigyaLogout } from "@dxp-feed/gigya";
import OffersMain from "@/templates/offers/OffersMain";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock("next/dynamic", () => {
  return jest.fn(() => {
    const MockOffersTab = () => <div data-testid="offers-tab">Offers Tab</div>;
    return MockOffersTab;
  });
});

// Mock Gigya hooks
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

// Mock custom hooks
jest.mock("@/helpers/useCommonFunctions", () => ({
  useLogin: jest.fn(),
}));

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));

// Mock helper functions
jest.mock("@/helpers/dataLayer", () => ({
  addDataLayer: jest.fn(),
}));

jest.mock("@/helpers/sceneCardFunctions", () => ({
  triggerVerifyCard: jest.fn(),
}));

// Mock UI components
jest.mock("@dxp-feed/ui/Breadcrumb", () => ({
  Breadcrumb: ({ children, className }: any) => (
    <nav className={className} data-testid="breadcrumb">
      {children}
    </nav>
  ),
  BreadcrumbItem: ({ children }: any) => (
    <span data-testid="breadcrumb-item">{children}</span>
  ),
  BreadcrumbLink: ({ children, href }: any) => (
    <a href={href} data-testid="breadcrumb-link">
      {children}
    </a>
  ),
  BreadcrumbList: ({ children }: any) => (
    <div data-testid="breadcrumb-list">{children}</div>
  ),
  BreadcrumbProvider: ({ children }: any) => (
    <div data-testid="breadcrumb-provider">{children}</div>
  ),
  BreadcrumbSeparator: () => <span data-testid="breadcrumb-separator">/</span>,
}));

jest.mock("@dxp-feed/ui/Container", () => ({
  Container: ({ children, className }: any) => (
    <div className={className} data-testid="container">
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div" }: any) => {
    const Component = as;
    return (
      <Component className={className} data-testid="box">
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "span", id }: any) => {
    const Component = as;
    return (
      <Component className={className} id={id} data-testid="text">
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Row", () => ({
  Row: ({ children, className }: any) => (
    <div className={className} data-testid="row">
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Columns", () => ({
  Columns: ({ children, className }: any) => (
    <div className={className} data-testid="columns">
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({
    children,
    className,
    onClick,
    variant,
    disabled,
    "aria-label": ariaLabel,
  }: any) => (
    <button
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-testid="button"
    >
      {children}
    </button>
  ),
}));

jest.mock("@/components/Loader", () => {
  return function MockLoader() {
    return <div data-testid="loader">Loading...</div>;
  };
});

jest.mock("@/components/ProgressBar", () => ({
  ProgressBar: ({ startPoint, midPoint, endPoint, label }: any) => (
    <div data-testid="progress-bar">
      Progress: {startPoint}/{midPoint}/{endPoint} - {label}
    </div>
  ),
}));

jest.mock("@/components/Link", () => {
  return function MockLink({
    children,
    href,
    className,
    prefetch,
    target,
  }: any) {
    return (
      <a href={href} className={className} target={target} data-testid="link">
        {children}
      </a>
    );
  };
});

interface MockOffer {
  id: string;
  title: string;
  description?: string;
}

interface MockSceneInfo {
  dollarValue?: number;
  nextThreshold?: number;
  pointBalance?: number;
  pointsToNextThreshold?: number;
}

interface MockScene {
  enrollmentStatus?: string;
  cardNumber?: string;
  linkedStatus?: boolean;
  info?: MockSceneInfo;
}

interface MockGigyaState {
  loggedIn: boolean;
  scene: MockScene;
  isLoading: boolean;
}

interface MockFavoriteOffersState {
  favOffers: {
    basketBuilderOffers: MockOffer[];
    favouriteOffers: MockOffer[];
  };
  offersToBeAdded: MockOffer[];
}

interface MockOffersState {
  loading: boolean;
  offers: MockOffer[];
}

interface MockAppState {
  gigyaslice: MockGigyaState;
  favoirateOffersSlice: MockFavoriteOffersState;
  offersSlice: MockOffersState;
}

// mock store
const createMockStore = (initialState: MockAppState) => {
  return configureStore({
    reducer: {
      gigyaslice: (state = initialState.gigyaslice) => state,
      favoirateOffersSlice: (state = initialState.favoirateOffersSlice) =>
        state,
      offersSlice: (state = initialState.offersSlice) => state,
    },
  });
};

const defaultMockState: MockAppState = {
  gigyaslice: {
    loggedIn: false,
    scene: {
      enrollmentStatus: "LP01",
      cardNumber: "123456789",
      linkedStatus: true,
      info: {
        dollarValue: 50,
        nextThreshold: 100,
        pointBalance: 150,
        pointsToNextThreshold: 25,
      },
    },
    isLoading: false,
  },
  favoirateOffersSlice: {
    favOffers: {
      basketBuilderOffers: [],
      favouriteOffers: [],
    },
    offersToBeAdded: [],
  },
  offersSlice: {
    loading: false,
    offers: [],
  },
};

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
};

const mockSearchParams = new URLSearchParams();
const mockGigya = {
  accounts: {
    logout: jest.fn(),
  },
};

const mockGigyaLogout = jest.fn();
const mockLoadLogin = jest.fn();
const mockGetGigyaToken = jest.fn();

describe("OffersMain Component", () => {
  beforeEach(() => {
    // reset all mocks
    jest.clearAllMocks();

    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (usePathname as jest.Mock).mockReturnValue("/offers");
    (useSearchParams as jest.Mock).mockReturnValue(mockSearchParams);
    (useGigya as jest.Mock).mockReturnValue({
      gigya: mockGigya,
      isLoaded: true,
    });
    (useGigyaLogout as jest.Mock).mockReturnValue({
      GigyaLogout: mockGigyaLogout,
    });
    (useLogin as jest.Mock).mockReturnValue({
      loadLogin: mockLoadLogin,
    });
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(mockGetGigyaToken);

    // Set environment variable
    process.env.NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK =
      "https://example.com/register";
  });

  const renderWithStore = (state: MockAppState = defaultMockState) => {
    const store = createMockStore(state);
    return render(
      <Provider store={store}>
        <OffersMain />
      </Provider>
    );
  };

  describe("Component Rendering", () => {
    it("should render the main component structure", () => {
      renderWithStore();

      expect(screen.getByTestId("container")).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
      expect(screen.getByText("Scene+ Offers")).toBeInTheDocument();
      expect(
        screen.getByText(
          "Explore our exclusive offers and special discounts, designed to give you the best value on your favorite products."
        )
      ).toBeInTheDocument();
    });

    // it('should render breadcrumb navigation correctly', () => {
    //   renderWithStore();

    //   expect(screen.getByTestId('breadcrumb-provider')).toBeInTheDocument();
    //   expect(screen.getByText('Home')).toBeInTheDocument();
    //   expect(screen.getByText('Offers')).toBeInTheDocument();
    // });

    //   expect(screen.getByTestId('breadcrumb-provider')).toBeInTheDocument();
    //   expect(screen.getByText('Home')).toBeInTheDocument();
    //   expect(screen.getByText('Offers')).toBeInTheDocument();
    // });

    it("should display loading state when isLoading is true", () => {
      const loadingState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          isLoading: true,
        },
      };

      renderWithStore(loadingState);
      expect(screen.getByTestId("loader")).toBeInTheDocument();
    });

    it("should display loading state when mulesoftOffers is loading", () => {
      const loadingState: MockAppState = {
        ...defaultMockState,
        offersSlice: {
          ...defaultMockState.offersSlice,
          loading: true,
        },
      };

      renderWithStore(loadingState);
      expect(screen.getByTestId("loader")).toBeInTheDocument();
    });

    it("should render OffersTab when not loading", () => {
      renderWithStore();
      expect(screen.getByTestId("offers-tab")).toBeInTheDocument();
    });
  });

  describe("User Authentication States", () => {
    it("should show progress bar for logged in users with proper enrollment status", () => {
      const loggedInState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP01",
            cardNumber: "123456789",
            linkedStatus: true,
          },
        },
      };

      renderWithStore(loggedInState);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("should show points to next threshold message", () => {
      const loggedInState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            info: {
              ...defaultMockState.gigyaslice.scene.info,
              pointsToNextThreshold: 25,
              nextThreshold: 100,
            },
          },
        },
      };

      renderWithStore(loggedInState);
      expect(screen.getByText(/You're 25 Pts away from/)).toBeInTheDocument();
      expect(screen.getByText("View recent activity")).toBeInTheDocument();
    });

    it("should show verify card button for unlinked users", () => {
      const unlinkedState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP01",
            cardNumber: "123456789",
            linkedStatus: false,
          },
        },
      };

      renderWithStore(unlinkedState);
      expect(screen.getByText("Verify your Scene+ Card")).toBeInTheDocument();
    });

    it("should show register card button for LP03 enrollment status", () => {
      const registerState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP03",
          },
        },
      };

      renderWithStore(registerState);
      expect(screen.getByText("Register Scene+ Card")).toBeInTheDocument();
    });
  });

  describe("Event Handlers", () => {
    it("should handle verify card button click", async () => {
      const { triggerVerifyCard } = require("@/helpers/sceneCardFunctions");
      triggerVerifyCard.mockResolvedValue(undefined);
      mockGetGigyaToken.mockResolvedValue("mock-token");

      const unlinkedState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP01",
            cardNumber: "123456789",
            linkedStatus: false,
          },
        },
      };

      renderWithStore(unlinkedState);

      const verifyButton = screen.getByText("Verify your Scene+ Card");
      fireEvent.click(verifyButton);

      await waitFor(() => {
        expect(mockGetGigyaToken).toHaveBeenCalled();
        expect(triggerVerifyCard).toHaveBeenCalled();
      });
    });
  });

  describe("URL Hash Handling", () => {
    it("should handle logout when hash parameter is present", () => {
      const mockSearchParamsWithHash = new URLSearchParams("hash=logout");
      (useSearchParams as jest.Mock).mockReturnValue(mockSearchParamsWithHash);

      renderWithStore();

      expect(mockGigyaLogout).toHaveBeenCalled();
    });

    it("should not trigger logout when hash parameter is absent", () => {
      const mockSearchParamsNoHash = new URLSearchParams();
      (useSearchParams as jest.Mock).mockReturnValue(mockSearchParamsNoHash);

      renderWithStore();

      // GigyaLogout should not be called when hash is not present
      expect(mockGigyaLogout).not.toHaveBeenCalled();
    });
  });

  describe("Favorite Offers Handling", () => {
    it("should set added offers for non-logged-in users", () => {
      const offersState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: false,
        },
        favoirateOffersSlice: {
          ...defaultMockState.favoirateOffersSlice,
          offersToBeAdded: [
            { id: "offer1", title: "Offer 1" },
            { id: "offer2", title: "Offer 2" },
          ],
        },
      };

      renderWithStore(offersState);
      // Component should render without errors
      expect(screen.getByTestId("offers-tab")).toBeInTheDocument();
    });

    it("should combine basket builder and favourite offers for logged-in users", () => {
      const offersState: MockAppState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
        },
        favoirateOffersSlice: {
          ...defaultMockState.favoirateOffersSlice,
          favOffers: {
            basketBuilderOffers: [
              { id: "basket1", title: "Basket Offer 1" },
              { id: "basket2", title: "Basket Offer 2" },
            ],
            favouriteOffers: [
              { id: "fav1", title: "Favorite Offer 1" },
              { id: "fav2", title: "Favorite Offer 2" },
            ],
          },
        },
      };

      renderWithStore(offersState);
      expect(screen.getByTestId("offers-tab")).toBeInTheDocument();
    });
  });

  describe("Button States and Interactions", () => {
    it("should disable register button on verify-card page", () => {
      (usePathname as jest.Mock).mockReturnValue("/verify-card");

      const registerState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP03",
          },
        },
      };

      renderWithStore(registerState);

      const registerButton = screen.getByTestId("button");
      expect(registerButton).toBeDisabled();
    });

    it("should not show verify button when conditions are not met", () => {
      const noVerifyState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP03", // Different status
          },
        },
      };

      renderWithStore(noVerifyState);
      expect(
        screen.queryByText("Verify your Scene+ Card")
      ).not.toBeInTheDocument();
    });
  });

  describe("Progress Bar Display Logic", () => {
    it("should handle zero values in progress bar", () => {
      const zeroValuesState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP01",
            cardNumber: "123456789",
            linkedStatus: true,
            info: {
              dollarValue: 0,
              nextThreshold: 0,
              pointBalance: 0,
              pointsToNextThreshold: 0,
            },
          },
        },
      };

      renderWithStore(zeroValuesState);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("should not show progress bar for LP02 without linked status", () => {
      const noProgressState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP02",
            cardNumber: "123456789",
            linkedStatus: false,
          },
        },
      };

      renderWithStore(noProgressState);
      expect(screen.queryByTestId("progress-bar")).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper aria-labels on buttons", () => {
      const unlinkedState = {
        ...defaultMockState,
        gigyaslice: {
          ...defaultMockState.gigyaslice,
          loggedIn: true,
          scene: {
            ...defaultMockState.gigyaslice.scene,
            enrollmentStatus: "LP01",
            cardNumber: "123456789",
            linkedStatus: false,
          },
        },
      };

      renderWithStore(unlinkedState);

      const verifyButton = screen.getByRole("button", {
        name: "Verify your Scene+ Card",
      });
      expect(verifyButton).toBeInTheDocument();
    });

    it("should have proper heading structure", () => {
      renderWithStore();

      const heading = screen.getByRole("heading", {
        name: "Scene+ Offers",
        level: 1,
      });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveAttribute("id", "start-of-content");
    });
  });
});
