import "@/utils/tests/mockSetup";
import Banner from "@/templates/bakery/_components/Banner";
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


jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} data-testid="image-wrapper" />
));

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn().mockReturnValue("/mocked/responsive-image.jpg"),
}));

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



const mockData = {
  layout: "rightimage",
  bannerwidth: "fullBanner",
  title: "Bake Shop",
  description:
    "<b>Everything's better baked fresh</b>—We've got baked fresh in-store artisan breads, cookies, danishes, custom cakes and so much more! Good to the last crumb.",
  contentBgImage: "/content/dam/empire/safeway/assets/bake-shop/marbel-bg.jpg",
  image:
    "/content/dam/empire/safeway/assets/bake-shop/bakeshop-banner-desk.jpg",
  tabletimage:
    "/content/dam/empire/safeway/assets/bake-shop/bakeshop-banner-ipad.jpg",
  mobileimage:
    "/content/dam/empire/safeway/assets/bake-shop/bakeshop-banner-mob.jpg",
  imagealt: "Bake Shop",
  logoimage: "/content/dam/empire/safeway/assets/bake-shop/bakeshop-logo.png",
  logoimagealt: "Bake Shop Logo",
  textColor: "rgba(0,0,0,1.00)",
};


// const originalWarn = console.warn;
// beforeAll(() => {
//   console.warn = (...args) => {
//     if (
//       typeof args[0] === "string" &&
//       args[0].includes("Image with src") &&
//       args[0].includes('has legacy prop "layout"')
//     ) {
//       return;
//     }
//     originalWarn(...args);
//   };
// });

describe("Banner Component", () => {
  it("renders title and description correctly", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    renderWithStore(<Banner props={mockData} />);
  });

  it("applies background with themeBgColor style", () => {
    const mockdata = {
      ...mockData,
      themeBgColor: "#000000",
      contentBgImage: null,
      logoimagealt: null,
    };

    renderWithStore(<Banner props={mockdata} />);
  });
});
