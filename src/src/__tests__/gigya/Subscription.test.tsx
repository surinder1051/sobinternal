import React from "react";
import { render, screen, waitFor, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import Wrapper from "@/templates/gigya/Subscription";
import { useGigya, ScreenSetComponent } from "@dxp-feed/gigya";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useRouter } from "next/navigation";
import { fetchAemContent } from "@/services/aem";

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  ScreenSetComponent: jest.fn(() => null),
}));

jest.mock("@/helpers/storageHelper", () => ({
  getFromLocalStorage: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useRef: jest.fn((initial) => ({ current: initial })),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("html-react-parser", () => ({
  __esModule: true,
  default: jest.fn((html) => html),
}));

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt, width, height }: any) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      data-testid="image-wrapper"
      src={src}
      alt={alt}
      width={width}
      height={height}
    />
  ),
}));

// Mocks for window.scrollTo and location
beforeAll(() => {
  window.scrollTo = jest.fn();
  delete (window as any).location;
  (window as any).location = { href: "" };
});

describe("Subscription Wrapper Component", () => {
  let mockRouterPush: jest.Mock;
  let mockGigyaAccounts: any;

  beforeEach(() => {
    jest.clearAllMocks();

    mockRouterPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockRouterPush });

    mockGigyaAccounts = {
      accounts: {
        getAccountInfo: jest.fn(({ callback }) => callback()),
        addEventHandlers: jest.fn(),
      },
    };

    (useGigya as jest.Mock).mockReturnValue({
      isLoaded: true,
      gigya: mockGigyaAccounts,
    });
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({ gigyaslice: { loggedIn: false, isLoading: false } })
    );
    (getFromLocalStorage as jest.Mock).mockReturnValue("us");

    (fetchAemContent as jest.Mock).mockResolvedValue({
      data: {
        subscriptionPageContentList: {
          items: [
            {
              subscriptionBannerImage: {
                _publishUrl: "https://example.com/banner.jpg",
              },
              whySubscribeHeading: "Why Subscribe?",
              yourWeeklyFlyerTitle: "Weekly Flyer",
              yourWeeklyFlyerDescription: {
                html: "<p>Weekly Flyer Description</p>",
              },
              yourWeeklyFlyerIcon: { _publishUrl: "weekly_icon.png" },
              saveCouponTitle: "Save Coupons",
              saveCouponDescription: {
                html: "<p>Save Coupons Description</p>",
              },
              saveCouponIcon: { _publishUrl: "coupon_icon.png" },
              customerExperiencesTitle: "Customer Experiences",
              customerExperiencesDescription: {
                html: "<p>Customer Experiences Description</p>",
              },
              customerExperiencesIcon: { _publishUrl: "experiences_icon.png" },
            },
          ],
        },
      },
    });
  });

  it("renders subscription page content", async () => {
    await act(async () => {
      render(<Wrapper />);
    });

    await waitFor(() => {
      expect(screen.getByText("Why Subscribe?")).toBeInTheDocument();
      expect(screen.getByText("Weekly Flyer")).toBeInTheDocument();
      expect(screen.getByText("Save Coupons")).toBeInTheDocument();
      expect(screen.getByText("Customer Experiences")).toBeInTheDocument();
    });

    expect(ScreenSetComponent).toHaveBeenCalled();
  });

  it("redirects to preferences-centre if user is logged in", async () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({ gigyaslice: { loggedIn: true, isLoading: false } })
    );

    await act(async () => {
      render(<Wrapper />);
    });

    await waitFor(() => {
      expect(mockRouterPush).toHaveBeenCalledWith("/preferences-centre");
    });
  });

  it("calls gigya accounts.getAccountInfo and addEventHandlers", async () => {
    await act(async () => {
      render(<Wrapper />);
    });

    expect(mockGigyaAccounts.accounts.getAccountInfo).toHaveBeenCalled();
    expect(mockGigyaAccounts.accounts.addEventHandlers).toHaveBeenCalled();
  });

  it("handles AEM fetch errors gracefully", async () => {
    (fetchAemContent as jest.Mock).mockRejectedValue(
      new Error("Failed to fetch AEM")
    );
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await act(async () => {
      render(<Wrapper />);
    });

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "Error fetching AEM content:",
        expect.any(Error)
      );
    });

    consoleErrorSpy.mockRestore();
  });

  it("handles paste event on gigya textbox", async () => {
    const clipboardData = {
      getData: jest.fn(() => "pasted-text"),
    };
    const pasteEvent = new Event("paste");
    Object.defineProperty(pasteEvent, "clipboardData", {
      value: clipboardData,
    });

    await act(async () => {
      render(<Wrapper />);
    });

    const input = document.createElement("input");
    input.id = "gigya-textbox-code";
    document.body.appendChild(input);

    act(() => {
      window.dispatchEvent(pasteEvent);
    });

    expect(input.value).toBe("pasted-text");
  });
});
