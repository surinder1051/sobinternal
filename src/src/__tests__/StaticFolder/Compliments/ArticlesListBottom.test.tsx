import "@/utils/tests/mockSetup"; // Must be on top
import { screen } from "@testing-library/react";
import ArticleListRelated from "@/templates/Compliments/_component/ArticlesListBottom";
import ArticleList from "@/templates/Compliments/_component/ArticlesList";

import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";

import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { waitFor } from "@testing-library/react";
import useEmblaCarousel from "embla-carousel-react";
import { renderWithStore } from "@/utils/tests/test-utils";
import {
  gigyaMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";

jest.mock("embla-carousel-react");

beforeEach(() => {
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest
      .fn()
      .mockReturnValue({ userLoggedIn: true, U: userId, loggedIn: true }),
  });
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
});
const mockProps = {
  recipeslist: [],
  learnMoretext: "Learn More",
  columntype: "aemCol-all-3",
  recipeDetailsList: [
    {
      id: "",
      title: "",
      description: "",
      image: "",
      rating: "",
      preparationTime: "",
      bannerText: "10 Very Canadian Foods",
      postedDate: "",
      startDate: "",
      endDate: "",
      ctaTitle: "",
      ctaLink: "",
      bannerImage:
        "/content/dam/empire/safeway/assets/images/uploads/2019/10/10-Quintessentially-Canadian-Foods.jpg",
      contestDate: " - ",
      pageSlug: "10-quintessentially-canadian-foods",
      isFeatured: "false",
      _Path: null,
    },
  ],
  ":type": "empire-shared/components/recipesforyou",
};
const mockRef = jest.fn();

const mockApi = {
  scrollNext: jest.fn(),
  scrollPrev: jest.fn(),
  canScrollNext: jest.fn().mockReturnValue(true),
  canScrollPrev: jest.fn().mockReturnValue(false),
  scrollSnapList: jest.fn().mockReturnValue([0, 1, 2]),
  selectedScrollSnap: jest.fn().mockReturnValue(0),
  on: jest.fn().mockImplementation(() => mockApi),
  off: jest.fn().mockImplementation(() => mockApi),
};

(useEmblaCarousel as unknown as jest.Mock).mockReturnValue([mockRef, mockApi]);
describe("ArticleListRelated Component", () => {
  it("renders the correct number of articles", async () => {
    renderWithStore(<ArticleListRelated props={mockProps} />);
    renderWithStore(<ArticleList props={mockProps} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
    const articles = screen.getAllByRole("article");
    expect(articles.length).toBe(2);
  });

  it("renders the correct number of articles if learnMoretext is missing", async () => {
    const mockrops = { ...mockProps, learnMoretext: null };
    renderWithStore(<ArticleListRelated props={mockrops} />);
    renderWithStore(<ArticleList props={mockrops} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
  });
});
