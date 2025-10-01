import { render } from "@testing-library/react";
import PanacheLandingPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/panache/page";
import { webBaseUrl } from "@/utils/constant";
import { fetchAemContent } from "@/services/aem";

jest.mock("@/templates/panache", () => ({
  __esModule: true,
  default: ({ data }: { data: any }) => (
    <div data-testid="panache-component">{JSON.stringify(data)}</div>
  ),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    PANACHE: "/panache.model.json",
  },
  webBaseUrl: "https://sobeys.com/",
}));

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

describe("PanacheLandingPage", () => {
  const mockData = {
    brandSlug: "Panache Brand",
    description: "Panache Brand description",
  };

  beforeEach(() => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);
  });

  it("calls fetchAemContent and renders Panache with data", async () => {
    const { findByTestId } = render(await PanacheLandingPage());

    const renderedComponent = await findByTestId("panache-component");
    expect(renderedComponent).toBeInTheDocument();
    expect(renderedComponent).toHaveTextContent(JSON.stringify(mockData));
    expect(fetchAemContent).toHaveBeenCalledWith("/panache.model.json");
  });

  it("generateMetadata returns correct metadata", async () => {
    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Panache Brand",
      description: "Panache Brand description",
      alternates: {
        canonical: `${webBaseUrl}/panache`,
      },
    });
  });

  it("generateMetadata uses fallback values when data is missing", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce(null);

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Panache",
      description: "descriptoin",
      alternates: {
        canonical: `${webBaseUrl}/panache`,
      },
    });
  });
});
