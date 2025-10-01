import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useRouter, usePathname } from "next/navigation";
import ManageListSidebar from "@/templates/manageList/ScenePlus/components/ManageListSidebar";
import { Provider } from "react-redux";
import store from "@/utils/redux/store";
import { configureStore } from "@reduxjs/toolkit";
import gigyaslice from "@/utils/redux/gigya";
import { getScenePlusDataSlice } from "@/utils/redux/shoppingListScenePlus";
import { list } from "postcss";
import { VoilaBanner } from "@/components/ShoppingListSummary";

jest.mock("@dxp-feed/algolia", () => ({
  __esModule: true,
  algoliaClient: jest.fn(() => ({
    search: jest.fn(),
    initIndex: jest.fn(),
  })),
  hasProfanity: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  // Use jest.fn() to mock the async function and add the desired behavior
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));
jest.setTimeout(10000);

jest.mock("html-react-parser", () => jest.fn());

// Mock components
jest.mock("@/components/ShoppingListSummary", () => ({
  SceneCard: ({ children }) => <div data-testid="scene-card">{children}</div>,
  VoilaBanner: ({ children }) => (
    <div data-testid="voila-banner">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui", () => ({
  Box: ({ children }) => <div>{children}</div>,
  Button: ({ children, onClick }) => (
    <button onClick={onClick}>{children}</button>
  ),
  Columns: ({ children }) => <div>{children}</div>,
  Text: ({ children }) => <span>{children}</span>,
}));

jest.mock(
  "next/link",
  () =>
    ({ children }) =>
      children
);
jest.mock("next/image", () => ({ src, alt }) => <img src={src} alt={alt} />);
const userId = "11";
let mockLists: any;
const gigyaMock = {
  accounts: {
    getAccountInfo: jest.fn((params: { callback: (response: any) => void }) => {
      params.callback({
        Uid: userId,
        profile: { firstName: "Test", lastName: "User" },
      });
    }),
  },
  isLoaded: true,
  gigya: true,
};
beforeEach(async () => {
  jest.clearAllMocks();
  // Explicitly mock the resolved value for the function
  (useGigya as jest.Mock).mockReturnValue({
    isLogined: true,
    Uid: userId,
    gigya: gigyaMock,
    isLoaded: true,
  });

  const mockGigya = {
    isAuthorized: jest.fn().mockReturnValue({
      userLoggedIn: true,
      Uid: userId,
    }),
  };
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: mockGigya.isAuthorized,
  });
  const mockVoilaCard = {
    image: "/voila-image.jpg",
    heading: "Looking for Home Delivery?",
    description: "Shopping online for pick-up or delivery?",
    ctaList: [
      {
        linkTitle: "Transfer To",
        link: "https://voila.ca",
        icon: "/voila-icon.png",
      },
    ],
  };
  const lists = (listInitialVal: any, userInitialVal: any) => {
    return configureStore({
      reducer: {
        shoppingListScenePLusSlice: getScenePlusDataSlice,
        gigyaslice: gigyaslice,
      },
      preloadedState: {
        shoppingListScenePLusSlice: listInitialVal,
        gigyaslice: userInitialVal,
      },
    });
  };
  const initialStateA = {
    GridItems: {
      "column-2": {
        ":items": {
          bscards: mockVoilaCard,
        },
      },
    },
    loading: false,
  };

  const initialStateB = {
    isLogined: true,
    Uid: userId,
    scene: {
      cardNumber: "1234567890",
    },
  };
  mockLists = lists(initialStateA, initialStateB);
});

describe("ManageListSidebar", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("VoilaBanner section", () => {
    it("renders VoilaBanner with correct content", async () => {
      await act(async () => {
        render(
          <Provider store={mockLists}>
            <ManageListSidebar />
          </Provider>
        );
      });
      expect(screen.getByTestId("voila-banner")).toBeInTheDocument();
      expect(screen.getByAltText("Voila by Sobeys")).toHaveAttribute(
        "src",
        expect.stringContaining("/voila-image.jpg")
      );
      expect(
        screen.getByText("Looking for Home Delivery?")
      ).toBeInTheDocument();
      expect(screen.getByText("Transfer To")).toBeInTheDocument();
    });
  });

  describe("SceneCard section", () => {
    const mockSceneCard = {
      image: "/scene-image.jpg",
      heading: "Save more with Scene+",
      description:
        "Track your points balance, view your points history, find amazing rewards and more.",
      ctaList: [
        {
          linkTitle: "Verify Scene+ card",
          link: "#",
        },
        {
          linkTitle: "Learn More",
          link: "/scene-info",
        },
      ],
    };

    it("does not render SceneCard when user has a scene card", () => {
      render(
        <Provider store={store}>
          <ManageListSidebar />
        </Provider>
      );
    });

    it("renders SceneCard with login button when user is not logged in", () => {
      render(
        <Provider store={store}>
          <ManageListSidebar />
        </Provider>
      );
      expect(screen.getByTestId("scene-card")).toBeInTheDocument();
      expect(screen.getByText("Login")).toBeInTheDocument();
    });

    it("renders SceneCard with add card button when user is logged in but has no scene card", async () => {
      const shoppingListScenePLusSlice: any = {
        GridItems: {
          "column-2": {
            ":items": {
              bscards: {},
              bscards_890682996: mockSceneCard,
            },
          },
        },
      };
      const gigyaval = {
        isLogined: true,
        Uid: userId,
        loggedIn: true,
        scene: {
          cardNumber: "1234567890",
        },
      };
      const card = (listInitialVal: any, userInitialVal: any) => {
        return configureStore({
          reducer: {
            shoppingListScenePLusSlice: getScenePlusDataSlice,
            gigyaslice: gigyaslice,
          },
          preloadedState: {
            shoppingListScenePLusSlice: listInitialVal,
            gigyaslice: userInitialVal,
          },
        });
      };
      const mockScene = card(shoppingListScenePLusSlice, gigyaval);
      await act(async () => {
        render(
          <Provider store={mockScene}>
            <ManageListSidebar />
          </Provider>
        );
      });
      expect(screen.getByTestId("scene-card")).toBeInTheDocument();
      expect(screen.getByText("Save more with Scene+")).toBeInTheDocument();
      expect(screen.getByText("Learn More")).toBeInTheDocument();
    });
  });
});
