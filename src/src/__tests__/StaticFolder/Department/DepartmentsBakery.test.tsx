import React from "react";
import Bakery from "@/templates/bakery/index";
import "@/utils/tests/mockSetup";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { renderWithStore } from "@/utils/tests/test-utils";
import {
  gigyaMockData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { mockedProductData } from "@/utils/tests/rostMocdata";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";

Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  value: () => ({
    fillRect: jest.fn(),
    clearRect: jest.fn(),
    getImageData: jest.fn(() => ({ data: [] })),
    putImageData: jest.fn(),
    createImageData: jest.fn(() => []),
    setTransform: jest.fn(),
    drawImage: jest.fn(),
    save: jest.fn(),
    fillText: jest.fn(),
    restore: jest.fn(),
    beginPath: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    closePath: jest.fn(),
    stroke: jest.fn(),
    translate: jest.fn(),
    scale: jest.fn(),
    rotate: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    measureText: jest.fn(() => ({ width: 0 })),
    transform: jest.fn(),
    rect: jest.fn(),
    clip: jest.fn(),
  }),
});

jest.mock("pouchdb", () => {
  return jest.fn().mockImplementation(() => ({
    put: jest.fn(),
    get: jest.fn(),
    allDocs: jest.fn(),
    destroy: jest.fn(),
  }));
});

jest.mock("@/helpers/shoppingListHelper", () => ({
  fetchAlgoliaProduct: jest.fn(() => mockedProductData),
}));

const StoreData = {
  storeID: "0857",
  storeRegion: "Newfoundland and Labrador",
};
jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(() => StoreData),
}));

const mockRef = jest.fn();

const mockApi = {
  scrollNext: jest.fn(),
  scrollPrev: jest.fn(),
  canScrollNext: jest.fn().mockReturnValue(true),
  canScrollPrev: jest.fn().mockReturnValue(true),
  scrollSnapList: jest.fn().mockReturnValue([0, 1, 2]),
  selectedScrollSnap: jest.fn().mockReturnValue(0),
  on: jest.fn().mockImplementation(() => mockApi),
  off: jest.fn().mockImplementation(() => mockApi),
};


  const aemData = {
    brandSlug: "Safeway Canada Homepage | Safeway",
    description: "description",
    ":items": {
      root: {
        ":items": {
          container: {
            ":items": {
              container: {
                ":items": {
                  featuredproducts: {
                    productIds: ["480659", "40168_EA"],
                    ":type": "empire-shared/components/featuredproducts",
                  },
                  columncontrol: {
                    ":items": {
                      "column-2": {
                        ":items": {
                          featuredproducts: {
                            productIds: ["682012", "445085"],
                            ":type":
                              "empire-shared/components/featuredproducts",
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  };
beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation((message) => {
    if (
      typeof message === "string" &&
      message.includes(
        "Warning: An update to Panache inside a test was not wrapped in act"
      )
    ) {
      return;
    }
  });
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useStoreDetails as jest.Mock).mockReturnValue({
    storeID: "0857",
    storeRegion: "Newfoundland and Labrador",
  });
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest
      .fn()
      .mockReturnValue({ userLoggedIn: true, U: userId, loggedIn: true }),
  });
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
   
    })
  );
});

jest.mock("embla-carousel-react", () => ({
  __esModule: true,
  useEmblaCarousel: jest.fn(() => [mockRef, mockApi]),
}));

jest.mock("@/components/AEMBreadcrumb", () => () => (
  <div data-testid="breadcrumb">Breadcrumb</div>
));
jest.mock(
  "@/components/Common/PageContainer",
  () =>
    ({ layout, props }: any) => (
      <div data-testid="page-container">PageContainer</div>
    )
);

describe("Bakery component", () => {
  it("renders Compliments page and subcomponents", async () => {
    renderWithStore(<Bakery data={aemData} />);
  });
  
});
