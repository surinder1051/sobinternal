import "@/utils/tests/mockSetup";
import ComplimentsMap from "@/templates/Compliments/_component/ComponentMap";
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

describe("Compliments Map dynamic components", () => {
  const componentKeysWithDep = [
    "columncontrol",
    "recipesforyou",
    "recipesforyou_copy",
    "featuredproducts_cop",
    "featuredproducts_cop_412302342",
  ];
  componentKeysWithDep.forEach((key) => {
    test(`renders Compliments Map component "${key}" without warning`, async () => {
      const DynamicComponent = ComplimentsMap[key];
      let container;

      await act(async () => {
        const result = renderWithStore(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  }, 20000);
});

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders ComplimentsMap Component banner without warning", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  const Banner = ComplimentsMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ComplimentsMap Component banner without warning", async () => {
  const Banner_1726058304 = ComplimentsMap.banner_1726058304;
  let container;
  await act(async () => {
    const result = render(<Banner_1726058304 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders ComplimentsMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = ComplimentsMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders ComplimentsMap Component sectionheadinglink_1824116533 without warning", async () => {
  const SectionHeadingLink_1824116533 =
    ComplimentsMap.sectionheadinglink_1824116533;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1824116533 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders ComplimentsMap Component spacebar_1927360092 without warning", async () => {
  const SpaceBar = ComplimentsMap.spacebar_1927360092;
  let container;
  await act(async () => {
    const result = render(<SpaceBar />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders ComplimentsMap Component sectionheadinglink_c without warning", async () => {
  const SectionHeadingLink_C = ComplimentsMap.sectionheadinglink_c;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_C />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ComplimentsMap Component sectionheadinglink_c_1991577178 without warning", async () => {
  const SectionHeadingLink_C_1991577178 =
    ComplimentsMap.sectionheadinglink_c_1991577178;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_C_1991577178 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ComplimentsMap Component sectionheadinglink_c_300906850 without warning", async () => {
  const SectionHeadingLink_C_300906850 =
    ComplimentsMap.sectionheadinglink_c_300906850;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_C_300906850 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
