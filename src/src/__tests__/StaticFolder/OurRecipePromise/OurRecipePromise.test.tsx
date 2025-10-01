import React from "react";
import { render, screen } from "@testing-library/react";
import RecipePromise, {
  generateMetadata,
} from "@/app/[locale]/(root)/our-recipe-promise/page";
import { fetchAemContent } from "@/services/aem";
import { AemHost, webBaseUrl } from "@/utils/constant";

// Mock dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({
    children,
    as,
    ...props
  }: {
    children: React.ReactNode;
    as?: string;
  }) => (
    <div data-testid={as ? `box-${as}` : "box"} {...props}>
      {children}
    </div>
  ),
}));

jest.mock("@/components/ImageWrapper", () =>
  jest.fn(({ src, alt }: { src: string; alt: string }) => (
    <img data-testid="image-wrapper" src={src} alt={alt} />
  ))
);

jest.mock("@/components/AEMBreadcrumb", () =>
  jest.fn(({ breadcrumb }: { breadcrumb: any }) => (
    <nav data-testid="breadcrumb">
      {breadcrumb.map((item: any) => (
        <span key={item.text} data-testid={`breadcrumb-item-${item.text}`}>
          {item.text}
        </span>
      ))}
    </nav>
  ))
);

jest.mock("@/components/Common/PageContainer", () =>
  jest.fn(
    ({
      layout,
      componentMap,
      props,
    }: {
      layout: any;
      componentMap: any;
      props: any;
    }) => (
      <div data-testid="page-container">
        {JSON.stringify({ layout, props })}
      </div>
    )
  )
);

jest.mock("@/templates/recipePromise/_component/PromiseMap", () => ({}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;

describe("RecipePromise Component", () => {
  const mockData = {
    brandSlug: "Our Recipe Promise",
    description: "Our commitment to quality recipes",
    ":items": {
      root: {
        ":items": {
          container: {
            ":items": {
              container: {
                ":itemsOrder": ["text", "columncontrol", "text_1275787497"],
                ":items": {
                  text: {
                    text: "<h1>Our Recipe Promise</h1>",
                  },
                  columncontrol: {
                    ":items": {
                      "column-1": {
                        ":items": {
                          text: {
                            text: "<p>Quality ingredients promise</p>",
                          },
                        },
                      },
                      "column-2": {
                        ":items": {
                          image: {
                            src: "/content/dam/image.jpg",
                            alt: "Recipe Promise Image",
                            componentData: {
                              image: {
                                "repo:path": "/content/dam/image.jpg",
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                  text_1275787497: {
                    text: "<h2>Our Commitment</h2><p>Detailed promise text</p>",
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
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockData);
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Our Recipe Promise",
        description: "Our commitment to quality recipes",
        alternates: {
          canonical: `${webBaseUrl}/our-recipe-promise`,
        },
      });
    });

    it("should use defaults when AEM data is empty", async () => {
      mockFetchAemContent.mockResolvedValueOnce({});

      const metadata = await generateMetadata();

      expect(metadata.title).toBe("Our Recipe Promise");
      expect(metadata.description).toBe("descriptoin");
    });
  });

  describe("Component Rendering", () => {
    it("should render breadcrumb correctly", async () => {
      render(await RecipePromise());

      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb-item-Home")).toBeInTheDocument();
      expect(
        screen.getByTestId("breadcrumb-item-Our Recipe Promise")
      ).toBeInTheDocument();
    });

    it("should render column content when available", async () => {
      render(await RecipePromise());
      expect(
        screen.getByText("Quality ingredients promise")
      ).toBeInTheDocument();
    });

    it("should render image when available", async () => {
      render(await RecipePromise());
      const image = screen.getByTestId("image-wrapper");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", `${AemHost}/content/dam/image.jpg`);
      expect(image).toHaveAttribute("alt", "Recipe Promise Image");
    });

    it("should render secondary text content when available", async () => {
      render(await RecipePromise());
      expect(screen.getByText("Our Commitment")).toBeInTheDocument();
      expect(screen.getByText("Detailed promise text")).toBeInTheDocument();
    });

    it("should render PageContainer with correct props", async () => {
      render(await RecipePromise());
      const pageContainer = screen.getByTestId("page-container");
      expect(pageContainer.textContent).toContain("text_1275787497");
      expect(pageContainer.textContent).toContain("Our Recipe Promise");
    });
  });
});
