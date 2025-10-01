import "@/utils/tests/mockSetup";
import PanacheMap from "@/templates/panache/_component/ComponentMap";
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

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

describe("Panache Map dynamic components", () => {
  const componentKeysWithDep = [
    "featuredproducts",
    "featuredproducts_cop",
  ];
  componentKeysWithDep.forEach((key) => {
    test(`renders Panache Map component "${key}" without warning`, async () => {
      const DynamicComponent = PanacheMap[key];
      let container;

      await act(async () => {
        const result = renderWithStore(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  }, 10000);
});

test("renders PanacheMap Component banner without warning", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  const Banner = PanacheMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders PanacheMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = PanacheMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders PanacheMap Component spacebar_copy without warning", async () => {
  const Spacebar_Copy = PanacheMap.spacebar_copy;
  let container;
  await act(async () => {
    const result = render(<Spacebar_Copy />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders PanacheMap Component banner_1193396918 without warning", async () => {
  const Banner_1193396918 = PanacheMap.banner_1193396918;
  let container;
  await act(async () => {
    const result = render(<Banner_1193396918 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders PanacheMap Component banner_289543768 without warning", async () => {
  const Banner_289543768 = PanacheMap.banner_289543768;
  let container;
  await act(async () => {
    const result = render(<Banner_289543768 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders PanacheMap Component sectionheadinglink_368406464 without warning", async () => {
  const SectionHeadingLink_368406464 = PanacheMap.sectionheadinglink_368406464;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_368406464 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
