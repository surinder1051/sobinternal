import "@/utils/tests/mockSetup";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import {  waitFor } from "@testing-library/react";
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
import FeatureList from "@/templates/sterlingSilver/_components/FeaturedList";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
jest.mock("embla-carousel-react");

const mockVadData = {
  multicards: [
    {
      label: null,
      title: null,
      description:
        "<p>Well-marbled, balanced flavour and tenderness. Perfect for grilling.</p>\r\n<p><b>Certified Tender</b></p>\r\n",
      link: null,
      heading: "Striploin",
      linkTitle: null,
      fragmentPath: null,
      image: "/content/dam/empire/safeway/assets/sterling-silver/striploin.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Leaner cut of meat featuring great steak flavour, and a firmer bite than other alternatives.</p>\r\n<p><b>Certified Tender</b></p>\r\n",
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/ways-to-better-baking-xsd.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Generously marbled. Spectacular richness. Also called rib steak.</p>\r\n<p><b>Certified Tender</b></p>\r\n",
      link: null,
      heading: "Prime Rib Steak",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/prime-rib-steak.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Full-flavoured, lean and tender. Grill or pan-cook.</p>\r\n<p><b>Certified Tender</b></p>\r\n",
      link: null,
      heading: "Beef Tenderloin Steaks",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/beef-tenderloin-steaks.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Flavourful boneless roast, ideal for roasting or braising.&nbsp;</p>\r\n",
      link: null,
      heading: "Inside round roast:",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/Inside-round-roast-desk.jpg",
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
      label: null,
      title: null,
      description:
        "<p>This cut offers a strip loin on one side and a&nbsp; tenderloin on the other. Richly flavoured and juicy, it's great grilled, broiled or pan-fried.</p>\r\n<p><b>Certified Tender</b></p>\r\n",
      link: null,
      heading: "T-bone steaks",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/t-bone-steak-desk.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Exceptionally full-flavoured, this cut is perfect for braising or any &quot;slow and low&quot; moist heat method of cooking.</p>\r\n",
      link: null,
      heading: "Cross rib roast",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/cross-rib-roast-desk.jpg",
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
      label: null,
      title: null,
      description:
        "<p>This small, disc-shaped, boneless cut is especially well-suited to slow cooker braising, stewing and broiling.</p>\r\n",
      link: null,
      heading: "Eye of round",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/eye-of-round-desk.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Tender and delicious as a pot roast or diced into stewing meat for a slow braise.</p>\r\n",
      link: null,
      heading: "Boneless blade pot roast",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/boneless-pot-roast-desk.jpg",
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
      label: null,
      title: null,
      description:
        "<p>Our store’s expert butchers help make this flavourful steak one of the most tender cuts.</p>\r\n",
      link: null,
      heading: "Flat Iron Top Blade Steak & Roasts",
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/flat-iron-steak-desk.jpg",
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
  columntype: "aemCol-all-3",
  bordertype: "border",
  textColor: "text-black",
  isSlider: "slider-4",
  ":type": "empire-shared/components/multibscards",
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

describe("EmblaFoodRescue", () => {
  it("renders embla slider", async () => {
    renderWithStore(<FeatureList props={mockVadData} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
  })
});
