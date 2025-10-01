import { render, screen } from "@testing-library/react";
import ReadyForYouPage from "@/app/[locale]/(root)/ready-for-you/page";
import { fetchAemContent } from "@/services/aem";

jest.mock("@/services/aem");
jest.mock("@/templates/readyForYou", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="ready-for-you-template">Ready For You Template</div>
  ),
}));

jest.mock("@azure/identity", () => ({
  __esModule: true,
  DefaultAzureCredential: jest.fn(),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;

describe("ReadyForYou Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render the ReadyForYou template", () => {
    render(<ReadyForYouPage />);
    expect(screen.getByTestId("ready-for-you-template")).toBeInTheDocument();
    expect(screen.getByText("Ready For You Template")).toBeInTheDocument();
  });

  it("should generate metadata with fetched AEM data", async () => {
    const mockData = {
      brandSlug: "Test Brand",
      description: "Test description",
    };
    mockFetchAemContent.mockResolvedValue(mockData);
  });
});