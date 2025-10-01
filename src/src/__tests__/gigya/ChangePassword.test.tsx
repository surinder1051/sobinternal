import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Wrapper from "@/templates/gigya/ChangePassword"; // adjust path if needed

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  ScreenSetComponent: jest.fn(() => null),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => (
    <div {...props} data-testid="change-password-box">
      {children}
    </div>
  ),
}));

jest.mock("@/helpers/storageHelper", () => ({
  getFromLocalStorage: jest.fn(),
}));

import { useGigya, ScreenSetComponent } from "@dxp-feed/gigya";
import { getFromLocalStorage } from "@/helpers/storageHelper";

const MOCKED_ENV = {
  NEXT_PUBLIC_DEFAULT_REGION: "us",
  NEXT_PUBLIC_DEFAULT_BRAND: "brandA",
  NEXT_PUBLIC_DEFAULT_LOCALE: "en-US",
  NEXT_PUBLIC_DEFAULT_HOME_BANNER: "banner123",
};

describe("Wrapper", () => {
  const originalEnv = process.env;

  beforeAll(() => {
    process.env = {
      ...originalEnv,
      ...MOCKED_ENV,
    };
  });

  beforeEach(() => {
    (useGigya as jest.Mock).mockClear();
    (ScreenSetComponent as jest.Mock).mockClear();
    (getFromLocalStorage as jest.Mock).mockClear();
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("should not render ScreenSetComponent initially if Gigya is not loaded", () => {
    (useGigya as jest.Mock).mockReturnValue({ isLoaded: false, gigya: null });
    (getFromLocalStorage as jest.Mock).mockReturnValue(null);

    render(<Wrapper />);

    expect(ScreenSetComponent).not.toHaveBeenCalled();
    expect(screen.queryByTestId("change-password-box")).not.toBeInTheDocument();
  });

  it("should render ScreenSetComponent when Gigya is loaded", async () => {
    (useGigya as jest.Mock).mockReturnValue({ isLoaded: true, gigya: {} });
    (getFromLocalStorage as jest.Mock).mockReturnValue(null);

    render(<Wrapper />);

    await waitFor(() => {
      expect(ScreenSetComponent).toHaveBeenCalledTimes(1);
    });

    const boxElement = screen.getByTestId("change-password-box");
    expect(boxElement).toHaveClass("common-gigya change-password py-6 px-6");

    expect(ScreenSetComponent).toHaveBeenCalledWith(
      expect.objectContaining({
        componentId: "change-password-container",
        screenset: "Sobeys-RegistrationLogin-DXP",
        page: "gigya-reset-password-screen",
        context: {
          region: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_REGION,
          brand: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_BRAND,
          lang: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_LOCALE,
          homeBanner: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_HOME_BANNER,
          locale: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_LOCALE,
        },
      }),
      {}
    );
  });

  it("should pass the region from local storage to ScreenSetComponent context", async () => {
    const mockRegion = "eu";
    (useGigya as jest.Mock).mockReturnValue({ isLoaded: true, gigya: {} });
    (getFromLocalStorage as jest.Mock).mockReturnValue(mockRegion);

    render(<Wrapper />);

    await waitFor(() => {
      expect(ScreenSetComponent).toHaveBeenCalledTimes(1);
    });

    expect(ScreenSetComponent).toHaveBeenCalledWith(
      expect.objectContaining({
        context: {
          region: mockRegion,
          brand: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_BRAND,
          lang: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_LOCALE,
          homeBanner: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_HOME_BANNER,
          locale: MOCKED_ENV.NEXT_PUBLIC_DEFAULT_LOCALE,
        },
      }),
      {}
    );
  });
});
