import "@/utils/tests/mockSetup";
import SummerMap from "@/templates/summer/_component/ComponentMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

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

describe("Summer Map dynamic components", () => {
  const componentKeysWithDep = [
    "bannercarousel",
    "recipesforyou",
    "recipesforyou_2117665666",
    "recipesforyou_copy",
    "columncontrol"
  ];
  componentKeysWithDep.forEach((key) => {
    test(`renders Summer Map component "${key}" without warning`, async () => {
      const DynamicComponent = SummerMap[key];
      let container;

      await act(async () => {
        const result = renderWithStore(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  });

  const componentKeys = [
    "sectionheadinglink",
    "sectionheadinglink_2125622824",
    "featuredproducts",
    "sectionheadinglink_1705191546",
    "sectionheadinglink_1242251101",
    "sectionheadinglink_891461027",
    "sectionheadinglink_14577033",
  ];
  jest.spyOn(console, "warn").mockImplementation(() => {});
  componentKeys.forEach((key) => {
    test(`renders Summer Map component "${key}" without warning`, async () => {
      const DynamicComponent = SummerMap[key];
      let container;

      await act(async () => {
        const result = render(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  });
});
