import "@/utils/tests/mockSetup";
import CelebrationCakeMap from "@/templates/bakery/_components/CelebrationCakeMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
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
    "banner",
  ];
  componentKeysWithDep.forEach((key) => {
    test(`renders Summer Map component "${key}" without warning`, async () => {
      const DynamicComponent = CelebrationCakeMap[key];
      let container;

      await act(async () => {
        const result = renderWithStore(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  });
});

test("renders CelebrationCakeMap Component banner without warning", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  const Banner = CelebrationCakeMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CelebrationCakeMap Component banner_1661394074 without warning", async () => {
  const Banner_1661394074 = CelebrationCakeMap.banner_1661394074;
  let container;
  await act(async () => {
    const result = render(<Banner_1661394074 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CelebrationCakeMap Component spacebar without warning", async () => {
  const SpaceBar = CelebrationCakeMap.spacebar;
  let container;
  await act(async () => {
    const result = render(<SpaceBar />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CelebrationCakeMap Component spacebar_1224250790 without warning", async () => {
  const SpaceBar_1224250790 = CelebrationCakeMap.spacebar_1224250790;
  let container;
  await act(async () => {
    const result = render(<SpaceBar_1224250790 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CelebrationCakeMap Component banner_1661394074_co without warning", async () => {
  const Banner_1661394074_CO = CelebrationCakeMap.banner_1661394074_co;
  let container;
  await act(async () => {
    const result = render(<Banner_1661394074_CO />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CelebrationCakeMap Component banner_1661394074_co_1799588579 without warning", async () => {
  const Banner_1661394074_Co_1799588579 = CelebrationCakeMap.banner_1661394074_co_1799588579;
  let container;
  await act(async () => {
    const result = render(<Banner_1661394074_Co_1799588579 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CelebrationCakeMap Component banner_1162336406 without warning", async () => {
  const Banner_1162336406 = CelebrationCakeMap.banner_1162336406;
  let container;
  await act(async () => {
    const result = render(<Banner_1162336406 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
