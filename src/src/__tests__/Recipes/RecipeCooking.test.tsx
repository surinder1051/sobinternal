import "../../utils/tests/mockSetup"; // Must be on top
import { render, screen } from "@testing-library/react";
import RecipeCooking from "@/templates/recipes/_components/RecipeCooking";
import { capitalizeWords } from "@/helpers/useCommonFunctions";
import { MockData } from "../../utils/tests/aemConstantData";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import {
  setAemData,
  setAemDetail,
} from "@/utils/redux/recipes/aemContentSlice";
import store from "@/utils/redux/store";

jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

// Mock the capitalizeWords function
jest.mock("@/helpers/useCommonFunctions", () => ({
  ...jest.requireActual("@/helpers/useCommonFunctions"),
  capitalizeWords: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  useHits: jest.fn(),
  usePagination: jest.fn(),
  useHierarchicalMenu: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
}));

beforeEach(() => {
  store.dispatch(setMessages(MockData));
  store.dispatch(setAemData(MockData.aemData));
  store.dispatch(setAemDetail(MockData?.aemDetail));
});
afterEach(() => {
  jest.clearAllMocks();
});

describe("RecipeCooking", () => {
  const mockProps = {
    totalTime: "30 min",
    skillLevel: "easy",
    serving: "4",
    aemData: {
      totalTime: "Cooking Time",
      level: "Difficulty",
      serving: "Serves",
    },
  };

  it("renders total time correctly", () => {
    render(<RecipeCooking {...mockProps} />);
    expect(screen.getByText("30 min")).toBeInTheDocument();
  });

  it("renders component for branch coverage", () => {
    const mockProp = {
      totalTime:"12 min",
      skillLevel: "",
      serving: "  ",
      aemData: {
        totalTime: null,
        level: null,
        serving: null,
      },
    };
    render(<RecipeCooking {...mockProp} />);
    // expect(screen.getByText("30 min")).toBeInTheDocument();
  });

    it("renders component for aemdata level ", () => {
    const mockProp = {
      totalTime:"12 min",
      skillLevel: "4",
      serving: "  ",
      aemData: {
        totalTime: null,
        level: null,
        serving: null,
      },
    };
    render(<RecipeCooking {...mockProp} />);
    // expect(screen.getByText("30 min")).toBeInTheDocument();
  });


  it("renders serving correctly when just number is provided", () => {
    render(<RecipeCooking {...mockProps} />);
    expect(screen.getByText("Serves")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("renders skill level with capitalizeWords", () => {
    (capitalizeWords as jest.Mock).mockImplementation(
      (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );
    render(<RecipeCooking {...mockProps} />);
    expect(screen.getByText("Easy")).toBeInTheDocument();
    expect(capitalizeWords).toHaveBeenCalledWith(mockProps.skillLevel);
  });

  it("handles serving with colon (Serves: 4)", () => {
    render(<RecipeCooking {...mockProps} serving="Serves: 4" />);
    expect(screen.getByText("Serves")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("handles serving starting with number (4 people)", () => {
    render(<RecipeCooking {...mockProps} serving="4 people" />);
    // label should come from aemData.serving
    expect(screen.getByText("Serves")).toBeInTheDocument();
    expect(screen.getByText("4 people")).toBeInTheDocument();
  });

  it("handles serving starting with word (Serves 4)", () => {
    render(<RecipeCooking {...mockProps} serving="Serves 4" />);
    expect(screen.getByText("Serves")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("handles missing props gracefully", () => {
    render(
      <RecipeCooking totalTime="" skillLevel="" serving="" aemData={{}} />
    );
    expect(screen.queryByText("Cooking Time")).not.toBeInTheDocument();
  });
});
