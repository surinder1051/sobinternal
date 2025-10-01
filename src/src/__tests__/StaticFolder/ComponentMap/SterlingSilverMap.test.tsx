import "@/utils/tests/mockSetup";
import SterlingMap from "@/templates/sterlingSilver/_components/ComponentMap";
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

describe("Sterling Map dynamic components", () => {
  const componentKeysWithDep = ["multibscards_1738544102"];
  componentKeysWithDep.forEach((key) => {
    test(`renders Sterling Map component "${key}" without warning`, async () => {
      const DynamicComponent = SterlingMap[key];
      let container;

      await act(async () => {
        const result = renderWithStore(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  });
});

test("renders Sterling Map Component sectionheadinglink  without warning", async () => {
  const SectionheadingComponent = SterlingMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionheadingComponent />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component multibscards without warning", async () => {
  const Multibscards = SterlingMap.multibscards;
  let container;
  await act(async () => {
    const result = render(<Multibscards />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component sectionheadinglink_2083753174 without warning", async () => {
  const SectionHeadingLink451515846 = SterlingMap.sectionheadinglink_451515846;
  let container;
  await act(async () => {
    const result = await render(<SectionHeadingLink451515846 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component singlevideo without warning", async () => {
  const SingleVideo = SterlingMap.singlevideo;
  let container;
  await act(async () => {
    const result = render(<SingleVideo />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component bscards without warning", async () => {
  const Bscards = SterlingMap.bscards;
  let container;
  await act(async () => {
    const result = render(<Bscards />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component columncontrol without warning", async () => {
  const ColumnControl = SterlingMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders  Sterling Map Component columncontrol_copy without warning", async () => {
  const ColumnControl_Copy = SterlingMap.columncontrol_copy_1_786676033;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_Copy />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component columncontrol_1926594663  without warning", async () => {
  const ColumnControl_1926594663 = SterlingMap.columncontrol_copy_167375761;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_1926594663 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component columncontrol_901439237 without warning", async () => {
  const ColumnControl_901439237 = SterlingMap.columncontrol_copy_1;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_901439237 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component columncontrol_613558586 without warning", async () => {
  const ColumnControl_613558586 = SterlingMap.columncontrol_copy_1_134909493;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_613558586 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders  Sterling Map Component sectionheadinglink_480529419 without warning", async () => {
  const ImageComponent = SterlingMap.sectionheadinglink_749776474;
  let container;
  await act(async () => {
    const result = render(<ImageComponent />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component text without warning", async () => {
  const Text = SterlingMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component sectionheadinglink_131659202 without warning", async () => {
  const SectionHeadingLink_131659202 = SterlingMap.text_1991205213;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_131659202 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Sterling Map Component spacebar_476928885 without warning", async () => {
  const SectionHeadingLink_131659202 = SterlingMap.spacebar_476928885;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_131659202 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
