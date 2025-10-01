// src/__tests__/StaticFolder/Articles/ArticlePage.test.tsx
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import ArticlePage from "@/templates/articles/ArticleSingle/ArticlePage";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import { analyticsViewEvent } from "@/services/algolia/analytics";
import { setCurrentPage } from "@/utils/redux/ads";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
});

// --- Mocks ---
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: () => jest.fn(),
  useAppSelector: jest.fn(() => ({ uid: "mock-uid" })),
  useEffect: jest.requireActual("react").useEffect,
  useState: jest.requireActual("react").useState,
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: () => ({ storeID: "store123", storeRegion: "region123" }),
}));

jest.mock("@/helpers/shoppingListHelper", () => ({
  fetchAlgoliaProduct: jest.fn(),
}));

jest.mock("@/services/algolia/analytics", () => ({
  analyticsViewEvent: jest.fn(),
}));

jest.mock("@/utils/redux/ads", () => ({
  setCurrentPage: jest.fn(),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/Breadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumbList }: any) => (
    <nav data-testid="breadcrumb">
      {breadcrumbList.map((b: any) => (
        <span key={b.text}>{b.text}</span>
      ))}
    </nav>
  ),
}));

jest.mock("@/templates/articles/ArticleSingle/_component/ArticleSingle", () => ({
  __esModule: true,
  default: ({ children, bannertitle }: any) => (
    <div data-testid="article-single">
      <h1>{bannertitle}</h1>
      {children}
    </div>
  ),
}));

jest.mock("@/app/not-found", () => ({
  __esModule: true,
  default: () => <div data-testid="not-found">Not Found</div>,
}));

// --- Test data ---
const baseData = {
  objectID: "obj-1",
  bannerText: "Test Banner",
  bannerImage: "/banner.jpg",
  postedDate: "2024-08-01",
  postedBy: "Jane Doe",
  discoverMoreInspiration: "Read More",
  discoverMoreInspirationurl: "/inspiration",
  articleType: "how-to",
  articleList: [{ title: "Related 1" }],
  videoUrl: "",
  videoThumbnail: "",
};

describe("ArticlePage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAlgoliaProduct as jest.Mock).mockResolvedValue([{ id: "prod1" }]);
  });

  it("renders ArticleSingle with breadcrumbs when articleType exists", async () => {
  render(<ArticlePage layout="how-to" data={baseData} />);

  expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
  expect(screen.getByTestId("article-single")).toBeInTheDocument();

  // check that the heading appears inside ArticleSingle
  const articleSingle = screen.getByTestId("article-single");
  expect(articleSingle).toHaveTextContent("Test Banner");

  await waitFor(() => {
    expect(fetchAlgoliaProduct).toHaveBeenCalled();
  });
  expect(analyticsViewEvent).toHaveBeenCalled();
  expect(setCurrentPage).toHaveBeenCalledWith("/articles/[slug]");
});


  it("renders NotFound when articleType is missing", () => {
    render(<ArticlePage layout="how-to" data={{ ...baseData, articleType: null }} />);
    expect(screen.getByTestId("not-found")).toBeInTheDocument();
  });

  it("passes children (dynamic page) into ArticleSingle", () => {
    render(<ArticlePage layout="how-to" data={baseData} />);
    // since dynamic import is mocked, just ensure ArticleSingle renders children
    expect(screen.getByTestId("article-single")).toBeInTheDocument();
  });

it("fires analytics and sets current page", async () => {
  render(<ArticlePage layout="how-to" data={baseData} />);
  await waitFor(() => {
    expect(analyticsViewEvent).toHaveBeenCalled();
    expect(setCurrentPage).toHaveBeenCalledWith("/articles/[slug]");
  });
});

});
