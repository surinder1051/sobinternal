import "@/utils/tests/mockSetup";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { waitFor } from "@testing-library/react";
import useEmblaCarousel from "embla-carousel-react";
import { renderWithStore } from "@/utils/tests/test-utils";
import { fireEvent, screen } from "@testing-library/react";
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
import EmblaFoodRescue from "@/templates/foodrescue/_components/EmblaFoodRescue";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
jest.mock("embla-carousel-react");

const mockVadData = {
  list: [
    {
      label: "Broccoli Apple & Bacon",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/thumbnail1.png",
      isFeatured: null,
      imagealt: "Broccoli Apple & Bacon",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video:
        "https://player.vimeo.com/video/873642254?badge=0&autopause=0&quality_selector=1&progress_bar=1&player_id=0&app_id=58479",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Pineapple Core Applesauce",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/thumbnail2.png",
      isFeatured: null,
      imagealt: "Pineapple Core Applesauce",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/796541302",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Egg-Free Aquafaba (chickpea water) Meringue Kisses",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/thumbnail3.png",
      isFeatured: null,
      imagealt: "Egg-Free Aquafaba (chickpea water) Meringue Kisses",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/796541373",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Roasted Cauliflower Leaves and Stalks",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/thumbnail4.png",
      isFeatured: null,
      imagealt: "Roasted Cauliflower Leaves and Stalks",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/796541467",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Crispy Potato Skins",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/CrispyPotatoSkins.jpg",
      isFeatured: null,
      imagealt: "Crispy Potato Skins",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/796541610",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Jam Jar Vinaigrette",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/JamJar-Vinaigrette.jpg",
      isFeatured: null,
      imagealt: "Jam Jar Vinaigrette",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/796541550",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Veggie Confetti Cream Cheese",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/Veggie-Confetti-Cream-Cheese.jpg",
      isFeatured: null,
      imagealt: "Veggie Confetti Cream Cheese",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/797248683",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Roasted Fennel Stalks with Frond Dressing",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/Roasted-Fennel-Stalks-with-Frond-Dressing.jpg",
      isFeatured: null,
      imagealt: "Roasted Fennel Stalks with Frond Dressing",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/797248758",
      imageVideoType: null,
      icon: null,
    },
    {
      label: "Onion Peel Seasoning Salt",
      title: null,
      description: null,
      link: null,
      heading: null,
      linkTitle: null,
      fragmentPath: null,
      image:
        "/content/dam/empire/safeway/assets/food-rescue-page/video-thumbnail/Onion-Peel-Seasoning-Salt.jpg",
      isFeatured: null,
      imagealt: "Onion Peel Seasoning Salt",
      target: null,
      ariaLabel: null,
      subLinks: [],
      cardlist: [],
      linkType: null,
      year: null,
      video: "https://player.vimeo.com/video/797248919",
      imageVideoType: null,
      icon: null,
    },
  ],
  label: "Rescue every scrap of food.",
  ":type": "empire-shared/components/videoslider",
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
    renderWithStore(<EmblaFoodRescue props={mockVadData} />);
    await waitFor(() => {
      const el = document.querySelector(".embla__row");
      expect(el).toBeInTheDocument();
    });
  });
  it("does not render a video card if video or image is missing", async () => {
    const incompleteData = {
      ...mockVadData,
      list: [
        { label: "Missing Video", image: "/test.jpg", video: null },
        {
          label: "Missing Image",
          image: null,
          video: "https://player.vimeo.com/video/873642254",
        },
      ],
    };

    const { queryByText } = renderWithStore(
      <EmblaFoodRescue props={incompleteData} />
    );

    // Should not find these labels in the DOM since they should be excluded
    expect(queryByText("Missing Video")).not.toBeInTheDocument();
    expect(queryByText("Missing Image")).not.toBeInTheDocument();
  });

  it("should update selectedVideoUrl when thumbnail is clicked (line 16)", async () => {
    const mockData = {
      label: "Test Food Rescue",
      list: [
        {
          id: "1",
          label: "Test Video",
          image: "/test-image.jpg",
          imagealt: "Test Image",
          video: "https://player.vimeo.com/video/12345678",
        },
      ],
    };

    renderWithStore(<EmblaFoodRescue props={mockData} />);

    const playButton = await screen.findByLabelText("click to play video");
    fireEvent.click(playButton);
    const iframe = await screen.findByTitle("Video Player");
    expect(iframe).toBeInTheDocument();

    expect(iframe).toHaveAttribute(
      "src",
      "https://player.vimeo.com/video/12345678"
    );
  });
});
