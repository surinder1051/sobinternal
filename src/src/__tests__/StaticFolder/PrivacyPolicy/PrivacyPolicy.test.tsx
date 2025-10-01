import React from "react";
import { render } from "@testing-library/react";
import { generateMetadata } from "@/app/[locale]/(root)/privacy-policy/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PrivacyPolicyPage from "@/app/[locale]/(root)/privacy-policy/page";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/privacyPolicy", () =>
  jest.fn(({ data }) => (
    <div data-testid="privacy-policy-component">
      {data ? `With Data: ${data.brandSlug}` : "No Data"}
    </div>
  ))
);

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(() => ({
    ItemsOrder: [],
    Items: {},
  })),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("PrivacyPolicyPage", () => {
  const mockAemData = {
    brandSlug: "Test Privacy Policy",
    description: "Test privacy policy description",
    content: "Mock content",
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
  });

  describe("generateMetadata", () => {
    it("generates complete metadata with AEM data", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: mockAemData.brandSlug,
        description: mockAemData.description,
        alternates: {
          canonical: `${webBaseUrl}/privacy-policy`,
        },
      });

      expect(mockFetchAemContent).toHaveBeenCalledTimes(1);
      expect(mockFetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.PRIVACY_POLICY);
    });

    it("uses default values when AEM data is null", async () => {
      mockFetchAemContent.mockResolvedValueOnce(null);
      const metadata = await generateMetadata();
      expect(metadata.title).toBe("Privacy policy");
      expect(metadata.description).toContain("Privacy Policy Sobeys Capital Incorporated");
    });
  });

  describe("PrivacyPolicyPage Component", () => {

    it("returns rendered component with no data", async () => {
      // Avoid redirect by mocking DestructureAEMLayout to return empty instead of redirecting
      const { DestructureAEMLayout } = jest.requireMock("@/helpers/ServerFuncytions");
      DestructureAEMLayout.mockReturnValueOnce({ ItemsOrder: [], Items: {} });

      mockFetchAemContent.mockResolvedValueOnce(null);

      const page = await PrivacyPolicyPage();
      const { getByTestId } = render(page as React.ReactElement);
      expect(getByTestId("privacy-policy-component")).toBeInTheDocument();
      expect(getByTestId("privacy-policy-component")).toHaveTextContent("No Data");
    });
  });
});
