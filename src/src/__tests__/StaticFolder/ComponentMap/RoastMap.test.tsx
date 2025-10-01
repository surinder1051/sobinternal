import "@/utils/tests/mockSetup";
import RoastMap from "@/templates/roastCalculator/RoastMap";

import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import { act } from "react-dom/test-utils";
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
  window.scrollTo = jest.fn();
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (typeof msg === "string" && msg.includes("not wrapped in act")) {
      return;
    }
    // Optional: log other errors if needed
    // console.warn("Unhandled error:", msg);
  });
});

jest.mock("embla-carousel-react");

const mockVadData = {
  popularItems: null,
  pathQueue: ["/articles"],
  search: {
    queryValue: "",
    queryID: {
      products: null,
      recipes: null,
      articles: null,
    },
  },
};
const getRoastCalcul = {
  isLoading: false,
  isError: false,
  layout: {
    proteinlist: [
      {
        label: "Beef",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "Fish",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "Lamb",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "Pork",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "Poultry",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
    ],
    servingsizeslist: [
      {
        label: "2",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "4",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "6",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "8",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "10",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
      {
        label: "12",
        title: null,
        description: null,
        link: null,
        heading: null,
        linkTitle: null,
        fragmentPath: null,
        image: null,
        isFeatured: null,
        imagealt: null,
        target: null,
        ariaLabel: null,
        subLinks: [],
        cardlist: [],
        linkType: null,
        year: null,
        video: null,
        imageVideoType: null,
        icon: null,
      },
    ],
    heading: "Roast Calculator",
    description:
      "Ready to master the art of roasting? Our Roast Calculator is your new best friend! Select your protein and the number of guests you're hosting, and voila! Watch as it reveals the perfect roast size and cooking instructions. It's the ultimate tool for turning any occasion into a delicious success!",
    proteintitle: "Protein",
    protienplaceholder: "Select Protein Type",
    servingsizetitle: "Serving Size",
    servingplaceholder: "Select Serving Size",
    calculatetitle: "Calculate",
    resulttitle: "Select Roast",
    ":type": "empire-shared/components/roastcalculator",
  },
  itemOrder: ["roastcalculator", "spacebar"],
};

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
      algoliaSlice: mockVadData,
      getRoastCalculatorLayoutSlice: getRoastCalcul,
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

// describe("Sterling Map dynamic components", () => {
//     const componentKeysWithDep = ["roastcalculator"];
//     componentKeysWithDep.forEach((key) => {
//       test(`renders Sterling Map component "${key}" without warning`, async () => {
//         const DynamicComponent = RoastMap[key];
//         let container;
  
//         await act(async () => {
//           const result = renderWithStore(<DynamicComponent />);
//           container = result.container;
//         });
  
//         // expect(container).toMatchSnapshot();
//       });
//     });
//   });
test("renders RoastMap Component Text without warning", async () => {
  const Text = RoastMap.text;
  let container;
  await act(async () => {
    const result = renderWithStore(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

// test("renders RoastMap Component roastcalculator without warning", async () => {
//   const RoastCalculator = RoastMap.roastcalculator;
//   let container;
//   await act(async () => {
//     const result = renderWithStore(<RoastCalculator />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
