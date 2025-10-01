// __tests__/SummerBqPage.test.tsx

import React from "react";
import { render } from "@testing-library/react";
import SummerBqPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/[...slug]/page";
import * as aemService from "@/services/aem";

// Mock all the dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    SLUG_PAGE: "/mock/slug-base/",
  },
  webBaseUrl: "https://dxp-dev.freshco.com",
  WEB_META_TITLE: "Sobeys Inc.",
}));

jest.mock("@/app/not-found", () => jest.fn(() => <div>404 Not Found</div>));
jest.mock("@/components/AEMBreadcrumb", () => () => <div>Mock Breadcrumb</div>);
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));
jest.mock("@/templates/slugSolution/_components", () => () => (
  <div>Mock SlugMain</div>
));

const mockSlug = ["summer-bbq"];

const mockData = {
  brandSlug: "Summer BBQ",
  description: "Enjoy summer grilling with our top BBQ picks!",
};

describe("SummerBqPage Component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders NotFound when fetchAemContent returns null", async () => {
    (aemService.fetchAemContent as jest.Mock).mockResolvedValue(null);

    const result = await SummerBqPage({
      params: Promise.resolve({ slug: ["invalid-slug"] }),
    });

    const { getByText } = render(result as React.ReactElement);
    expect(getByText("404 Not Found")).toBeInTheDocument();
  });

  it("renders breadcrumb and slug main when data is returned", async () => {
    (aemService.fetchAemContent as jest.Mock).mockResolvedValue(mockData);

    const result = await SummerBqPage({
      params: Promise.resolve({ slug: mockSlug }),
    });

    const { getByText } = render(result as React.ReactElement);
    expect(getByText("Mock Breadcrumb")).toBeInTheDocument();
    expect(getByText("Mock SlugMain")).toBeInTheDocument();
  });
});

describe("generateMetadata function", () => {
  it("returns fallback metadata if slug is missing", async () => {
    const metadata = await generateMetadata({ params: {} as any });
    expect(metadata.title).toBe("Page not found | Sobeys Inc.");
    expect(metadata.description).toBe("Description");
  });

  it("returns metadata from fetched content", async () => {
    (aemService.fetchAemContent as jest.Mock).mockResolvedValue(mockData);

    const metadata = await generateMetadata({
      params: { slug: mockSlug } as any,
    });

    expect(metadata.title).toBe("Summer BBQ");
    expect(metadata.description).toBe(
      "Enjoy summer grilling with our top BBQ picks!"
    );
    expect(metadata.alternates?.canonical).toBe(
      "https://dxp-dev.freshco.com/summer-bbq"
    );
  });

  it("returns metadata from empty content", async () => {
    (aemService.fetchAemContent as jest.Mock).mockResolvedValue({});

    const metadata = await generateMetadata({
      params: { slug: mockSlug } as any,
    });

    expect(metadata.title).toBe("Page not found | Sobeys Inc.");
    expect(metadata.description).toBe(
      "Sorry, the page you’re looking for doesn’t exist"
    );
  });
});
