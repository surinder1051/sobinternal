import React from "react";
import TimeLineSlider from "@/templates/timeline/_components/TimeLineSlider";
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
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

// beforeAll(() => {
//   jest.spyOn(console, "error").mockImplementation((msg) => {
//     if (msg.includes("not wrapped in act")) return;
//   });
// });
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

const mockTimelineData = {
  timeline: [
    { title: "Where It All Began", description: "<p>Test Description 1</p>" },
    { title: "Safeway expands", description: "<p>Test Description 2</p>" },
    { title: "New Distribution Philosophy", description: "<p>Test 3</p>" },
    { title: "A New Beginning", description: "<p>Test 4</p>" },
    { title: "Then, Now, Always", description: "<p>Test 5</p>" },
  ],
};

describe("FeaturedProductListing component", () => {
  it("renders product slider with OfferCards when products are available", async () => {
    renderWithStore(<TimeLineSlider props={mockTimelineData} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
  });
});
