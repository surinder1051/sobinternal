import React from "react";
import ProductListWithoutSlider from "@/templates/Compliments/_component/ProductListWithoutSlider";
import "@testing-library/jest-dom";
import "@/utils/tests/mockSetup";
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

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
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

jest.mock("@/components/OfferCard", () => (props: any) => (
  <div data-testid="offer-card">{props.item?.name}</div>
));

const mockPropsWithProducts = {
  products: [
    {
      articleNumber: "133590",
      name: "Compliments Gala 3 Pounds Apples 1.36 kg",
      pageSlug: "compliments-gala-3-pounds-apples-1.36-kg",
    },
    {
      articleNumber: "133597",
      name: "Compliments MacIntosh Apples 1.36 KG",
      pageSlug: "compliments-macintosh-apples-1.36-kg",
    },
  ],
};
describe("ProductListWithoutSlider component", () => {
  it("renders product slider with OfferCards when products are available", async () => {
    renderWithStore(<ProductListWithoutSlider props={mockPropsWithProducts} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
  });
});
