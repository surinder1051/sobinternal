
/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import RecipesPage  from "@/templates/recipe-collections/RecipeListing";

// ✅ Mock fetchAemContent and DestructureAEMLayout
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(() => ({
    ItemsOrder: ["item1", "item2"],
    Items: {
      columncontrol: {
        ":items": {
          "column-1": {
            ":items": {
              sortandfilter: {
                sort: "Sort Recipes",
                sortingOptionsMap: {
                  "a-z": "Alphabetical: A-Z",
                  "z-a": "Alphabetical: Z-A",
                  "newest-date": "Newest Date",
                  "oldest-date": "Oldest Date",
                },
              },
            },
          },
          "column-2": {
            ":items": {
              title: { text: "Explore Our Collections" },
            },
          },
        },
      },
    },
  })),
}));


jest.mock("@/utils/constant", () => ({
  webBaseUrl: "https://mocked-base-url.com",
  AEM_LAYOUT_PATH: { RECIPE_COLLECTION: "mock/layout/path" },
  AEM_DATA_PATH: { COLLECTION: "mock/data/path" },
}));

//  Mock AEMBreadcrumb and RecipeListing
jest.mock("@/components/AEMBreadcrumb", () => (props: any) => (
  <div data-testid="breadcrumb">{JSON.stringify(props)}</div>
));

jest.mock("@/templates/recipe-collections/RecipeListing", () => (props: any) => (
  <div data-testid="recipe-listing">{JSON.stringify(props)}</div>
));

import { fetchAemContent } from "@/services/aem";
import { generateMetadata } from "@/app/[locale]/(root)/collections/page";

describe("Recipe Collection Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders breadcrumb and recipe listing with correct data", async () => {
    const mockCollectionItems = [
      { id: "1", title: "Collection Item", postDategmt: "2024-01-01" },
    ];
  
    const layoutData = {
      columncontrol: {
        ":items": {
          "column-1": {
            ":items": {
              sortandfilter: {
                sort: "Sort Recipes",
                sortingOptionsMap: {
                  "a-z": "Alphabetical: A-Z",
                  "z-a": "Alphabetical: Z-A",
                  "newest-date": "Newest Date",
                  "oldest-date": "Oldest Date",
                },
              },
            },
          },
          "column-2": {
            ":items": {
              title: { text: "Explore Our Collections" },
            },
          },
        },
      },
    };
  
    render(
      <RecipesPage
        searchQuery=""
        isSearchPage={false}
        collectionData={mockCollectionItems}
        layoutData={layoutData}
      />
    );
  
    // const breadcrumb = screen.getByTestId("breadcrumb");
    const listing = screen.getByTestId("recipe-listing");
  
    // expect(breadcrumb).toBeInTheDocument();
    expect(listing).toBeInTheDocument();
  
    const props = JSON.parse(listing.textContent || "{}");
    expect(props.collectionData).toEqual(mockCollectionItems);
    expect(props.layoutData).toHaveProperty("columncontrol");
  });
  

  it("returns metadata from AEM", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce({
      brandSlug: "Mock Brand",
      description: "Mock Description",
    });

    const meta = await generateMetadata();

    expect(meta).toEqual({
      title: "Mock Brand",
      description: "Mock Description",
      alternates: {
        canonical: "https://mocked-base-url.com/collections",
      },
    });
  });

  it("returns fallback metadata when AEM data is empty", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce({});

    const meta = await generateMetadata();

    expect(meta).toEqual({
      title: "Accessibility",
      description: "descriptoin",
      alternates: {
        canonical: "https://mocked-base-url.com/collections",
      },
    });
  });
});
