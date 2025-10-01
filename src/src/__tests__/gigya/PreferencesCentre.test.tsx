import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import Wrapper from "@/templates/gigya/PreferencesCentre"; // adjust path

// Mocks
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  ScreenSetComponent: jest.fn(() => null),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  useLogin: jest.fn(() => ({ loadLogin: jest.fn() })),
  SpoonguruHook: jest.fn(() => ({
    setPreferencesOnspoonguru: jest.fn(),
  })),
}));

jest.mock("@/helpers/storageHelper", () => ({
  getFromLocalStorage: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

jest.mock("@/components/Breadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumbList }: { breadcrumbList: any[] }) => (
    <nav data-testid="breadcrumb">
      {breadcrumbList.map((b, i) => (
        <span key={i}>{b.text}</span>
      ))}
    </nav>
  ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/Accordion", () => ({
  Accordion: ({ children }: any) => <div>{children}</div>,
  AccordionItem: ({ children }: any) => <div>{children}</div>,
  AccordionHeader: ({ children }: any) => <div>{children}</div>,
  AccordionPanel: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@/utils/constant", () => ({
  GigyaScreenSet: {
    preferencesCentre: {
      screenset: "PreferenceCentreScreenset",
      screen: [
        { title: "Email Preferences", page: "email-page", icon: "icon-email" },
        { title: "Lifestyle Preferences", page: "lifestyle-page", icon: "icon-lifestyle" },
      ],
    },
  },
}));

// Import mocks
import { useGigya, ScreenSetComponent } from "@dxp-feed/gigya";
import { useLogin, SpoonguruHook } from "@/helpers/useCommonFunctions";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

describe("PreferenceCentre Wrapper", () => {
  let mockLoadLogin: jest.Mock;
  let mockSetPreferences: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockLoadLogin = jest.fn();
    mockSetPreferences = jest.fn();
    (useLogin as jest.Mock).mockReturnValue({ loadLogin: mockLoadLogin });
    (SpoonguruHook as jest.Mock).mockReturnValue({
      setPreferencesOnspoonguru: mockSetPreferences,
    });
    (getFromLocalStorage as jest.Mock).mockReturnValue("us");
    (useAppSelector as jest.Mock).mockImplementation((selector: any) =>
      selector({ gigyaslice: { loggedIn: true } })
    );
  });

  it("should not render content if Gigya is not loaded", () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: null, isLoaded: false });

    const { container } = render(<Wrapper />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should call loadLogin when logged out", () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: {}, isLoaded: true });
    (useAppSelector as jest.Mock).mockImplementation((selector: any) =>
      selector({ gigyaslice: { loggedIn: false } })
    );

    render(<Wrapper />);
    expect(mockLoadLogin).toHaveBeenCalledWith("login");
  });

  it("should render ScreenSetComponent for each preference item", async () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: {}, isLoaded: true });

    render(<Wrapper />);

    await waitFor(() => {
      expect(ScreenSetComponent).toHaveBeenCalledTimes(2);
    });

    expect(ScreenSetComponent).toHaveBeenCalledWith(
      expect.objectContaining({
        componentId: "Email Preferences-container",
        screenset: "PreferenceCentreScreenset",
        page: "email-page",
        context: expect.objectContaining({ region: "us" }),
      }),
      {}
    );

    expect(ScreenSetComponent).toHaveBeenCalledWith(
      expect.objectContaining({
        componentId: "Lifestyle Preferences-container",
        screenset: "PreferenceCentreScreenset",
        page: "lifestyle-page",
      }),
      {}
    );
  });

  it("should attach setPreferencesOnspoonguru to window object", () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: {}, isLoaded: true });

    render(<Wrapper />);
    expect((window as any).setPreferencesToSpoonguru).toBe(mockSetPreferences);
  });
});
