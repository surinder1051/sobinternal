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
import Testimonial from "@/templates/localSupplier/_components/Testimonial";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
jest.mock("embla-carousel-react");

const mockVadData = {
  list: [
    {
      label: "Avi Gill",
      title: "Owner and President, Farming Karma Fruit Co. - Kelowna, BC",
      description:
        "<p>My family and I made our first fruit beverage drinks in 2019, and Safeway has been an amazing partner from the beginning! Their Local Program has been a huge success for us and has really helped further our brand recognition tremendously. The Safeway team is always available to provide guidance and support and has truly helped us make our beverages a success! We are grateful for their mentorship and their willingness to go above and beyond to help local companies succeed.</p>\r\n",
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/local-supplies-page/local-supplier-carousel/Avi-Gill.jpg",
      isFeatured: null,
      imagealt: "Avi Gill",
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
      label: "Ashley Ehmann",
      title: "Co-Founder, Twigz Prezels – Calgary, Alberta",
      description:
        "<p>My family and I created Twigz Prezels two years ago as we wanted a snack that was baked, not fried, and packed with flavour. We knew our pretzels were too good to keep within the family, so we decided to start a business and share them with others. With the help of the local program, our pretzels were sold in more than locations across Alberta within a year and a half of launching!</p>\r\n<p>The Local Program has played a key role in helping our business grow. The support, communications, and willingness to work with our brand to help us learn and expand has been remarkable.</p>\r\n",
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/local-supplies-page/local-supplier-carousel/carousel1.png",
      isFeatured: null,
      imagealt: "Ashley Ehmann",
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
      label: "Colleen Wohlgemuth",
      title: "Owner, Stone City Coffee – Steinbach, Manitoba",
      description:
        "<p>My love for freshly roasted specialty coffee began many years on vacation to my sister's roastery in California. We brought home beans to serve to our friends and we kept hearing, “this is the best coffee I have ever had,” and we began to dream. What started as a dream, part-time side gig has now become a full-time roasting job for me.</p>\r\n<p>Our hand-crafted, small-batch approach is what makes our relationship with our coffee unique.&nbsp; Our purpose is to create belonging within the community - through coffee. Why coffee? A really good cup of coffee is often shared and it brings people together.&nbsp;</p>\r\n<p>The Local Program has played a key role in our growth. The support we have received from the local development manager, to the store owners/managers has helped us bring awareness to our brand. The willingness to work with us has been remarkable. Our freshly roasted 100% Arabica specialty coffee is now available all across Manitoba!</p>\r\n",
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/local-supplies-page/local-supplier-carousel/Stone-City-Coffee-owner_Colleen.jpg",
      isFeatured: null,
      imagealt: "Stone City Coffee owner Colleen",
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
  heading: "What our Local Suppliers have to say",
  ":type": "empire-shared/components/testimonial",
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

describe("EmblaLocalSupplier", () => {
  it("renders embla slider", async () => {
    renderWithStore(<Testimonial props={mockVadData} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
  });
});
