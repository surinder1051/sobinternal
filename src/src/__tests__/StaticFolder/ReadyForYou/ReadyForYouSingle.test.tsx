import "@/utils/tests/mockSetup";
import ReadyForYouSingle from "@/templates/readyForYou/ReadyForYouSingle/index";
import { render, screen, waitFor } from "@testing-library/react";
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
  mockReadyForYouSingle,
  MockMealMessages,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { useRouter } from "next/navigation";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

jest.mock("embla-carousel-react");
jest.mock("@/components/AEMBreadcrumb", () => (props: any) => {
  return (
    <div data-testid="breadcrumb">
      {props.breadcrumb.map((item: any, i: number) => (
        <span key={i}>{item.text}</span>
      ))}
    </div>
  );
});
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/components/Loader", () => () => <div>Loader</div>);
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
      getReadyForYouDataSlice: mockReadyForYouSingle,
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
describe("ReadyForYou Single Component", () => {
  it("should render Reday For you single component", () => {
    const mockData = {
      id: "page-7110eaad4e",
      title: "Details",
      ":items": {
        root: {
          ":items": {
            "experiencefragment-header": {
              ":items": {
                root: {
                  ":items": {
                    breadcrumb: {
                      items: [
                        { title: "Home", href: "/" },
                        { title: "Ready For You", href: "/ready-for-you" },
                        { title: "Placeholder", href: null },
                      ],
                    },
                  },
                },
              },
            },
            container: {
              ":items": {
                container: {
                  ":items": {
                    text: {
                      text: `<h2 style="text-align: center;">Other Ready For You&nbsp;products to explore</h2>`,
                    },
                  },
                },
              },
            },
          },
        },
      },
    };
    renderWithStore(
      <ReadyForYouSingle slug="pork-kabobs-with-vegetables" data={mockData} />
    );
  });

  it("redirects to /not-found if recipe is not found for slug", () => {
    const pushMock = jest.fn();

    (useRouter as jest.Mock).mockReturnValue({ push: pushMock });

    renderWithStore(
      <ReadyForYouSingle slug="non-existent-recipe" data={MockAemFetchedData} />
    );

    expect(pushMock).toHaveBeenCalledWith("/not-found");
  });
  it("sets image size when image loads", async () => {
    const { getByAltText } = renderWithStore(
      <ReadyForYouSingle
        slug="pork-kabobs-with-vegetables"
        data={MockAemFetchedData}
      />
    );

    const img = getByAltText("Pork Kabobs with Vegetables") as HTMLImageElement;

    await act(() => {
      const event = new Event("load");
      Object.defineProperty(img, "naturalWidth", { value: 600 });
      Object.defineProperty(img, "naturalHeight", { value: 400 });
      img.dispatchEvent(event);
      return Promise.resolve();
    });
  });

  it("renders loader when isLoading is true", () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        getReadyForYouDataSlice: {
          ...mockReadyForYouSingle,
          isLoading: true,
        },
      })
    );
    renderWithStore(
      <ReadyForYouSingle
        slug="pork-kabobs-with-vegetables"
        data={MockAemFetchedData}
      />
    );

    expect(screen.getByText("Loader")).toBeInTheDocument();
  });
});
