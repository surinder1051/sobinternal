import { screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import CategorieList from "@/templates/recipes/_components/CategorieList";
import store from "@/utils/redux/store";
import { fetchAemContent } from "@/services/aem";
import { getAemData } from "@/utils/redux/recipes/aemContentSlice/actions";
import { renderWithStore } from "@/utils/tests/test-utils";
import { algoliaClient } from "@dxp-feed/algolia";
import { algoliaConfig } from "@/services/algolia/config";

// Mock the @/services/aem
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(),
  useFilter: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()), // Add mock for useClearFilters
  algoliaClient: jest.fn(),
}));

const categoriesCardLength = 4;

const mockCategories = Array.from(
  { length: categoriesCardLength },
  (_, index) => ({
    label: `Category ${index + 1}`,
    description:
      index % 2 === 0 ? `Description for Category ${index + 1}` : null,
    link: `/recipe-tag/category-${index + 1}`,
    image: `/content/dam/image-category-${index + 1}.jpg`,
    imagealt: `Image for recipe category: Category ${index + 1}`,
  })
);

const aem = {
  ":items": {
    root: {
      ":items": {
        container: {
          ":itemsOrder": ["columncontrol"],
          ":items": {
            columncontrol: {
              ":items": {
                "column-2": {
                  ":items": {
                    recipescategories: {
                      recipesCategoriesList: mockCategories,
                      categoriestitle: "Categories",
                      ":type": "empire-shared/components/recipescategories",
                    },
                  },
                },
              },
            },
          },
          ":type": "empire-sobeys/components/container",
        },
      },
    },
  },
};
beforeEach(() => {
  (fetchAemContent as jest.Mock).mockReturnValue(aem);
  (algoliaClient as jest.Mock).mockReturnValue({
    analytics: {
      transporter: {
        hostsCache: {},
        requester: {},
        timeouts: {
          connect: 2000,
          read: 5000,
          write: 30000,
        },
        logger: {},
        algoliaAgent: {
          value:
            "Algolia for JavaScript (5.23.0); Insights (5.23.0); Node.js (23.6.0)",
        },
        baseHeaders: {
          "content-type": "text/plain",
        "x-algolia-api-key": algoliaConfig.apiKey,
        "x-algolia-application-id": algoliaConfig.appId,
        },
        baseQueryParameters: {},
        hosts: [
          {
            url: "insights.us.algolia.io",
            accept: "readWrite",
            protocol: "https",
          },
        ],
        requestsCache: {},
        responsesCache: {},
      },
      appId: algoliaConfig.appId,
      apiKey: algoliaConfig.apiKey,
      _ua: "Algolia for JavaScript (5.23.0); Insights (5.23.0); Node.js (23.6.0)",
    },
  });
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("Category Component", () => {
  it("renders without crashing", async () => {
    await store.dispatch(getAemData());
    renderWithStore(
      <CategorieList
        aemCategorieData={{
          categoriestitle: "Categories",
          recipesCategoriesList: mockCategories,
        }}
      />
    );
    expect(
      screen.getByRole("heading", { name: /categories/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Categories")).toBeInTheDocument();
  });

  it("Categories length Matching", async () => {
    await store.dispatch(getAemData());
    renderWithStore(
      <CategorieList
        aemCategorieData={{
          categoriestitle: "Categories",
          recipesCategoriesList: mockCategories,
        }}
      />
    );

    await waitFor(() => {
      const links = screen.getAllByRole("link");
      expect(links.length).toBe(mockCategories.length);
    });
  });

  it("renders all category cards with correct attributes", async () => {
    await store.dispatch(getAemData());

    renderWithStore( <CategorieList
        aemCategorieData={{
          categoriestitle: "Categories",
          recipesCategoriesList: mockCategories,
        }}
      />);

    await waitFor(() => {
      const links = screen.getAllByRole("link");
      mockCategories.forEach((category, index) => {
        const link = links[index];
        const image = link.querySelector("img");
        const title = link.querySelector(".text-base.font-bold");

        // Check link href
        expect(link).toHaveAttribute("href", category.link);

        // // Check image src contains the original path
        // expect(image).toHaveAttribute(
        //   "src",
        //   expect.stringContaining(category.image)
        // );

        // Check image alt
        expect(image).toHaveAttribute("alt", category.imagealt);

        // Check title text
        expect(title).toHaveTextContent(category.label);
      });
    });
  });
});
