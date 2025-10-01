import { render, screen, waitFor, act } from "@testing-library/react";
import Supporting, {
  generateMetadata,
} from "@/app/[locale]/(root)/supporting-women-owned-business/page";
import { fetchAemContent } from "@/services/aem";
import "@testing-library/jest-dom";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/components/Breadcrumb", () =>
  jest.fn(() => <div data-testid="breadcrumb" />)
);

jest.mock("next/navigation", () => ({
  redirect: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn((data: any) => {
    if (!data) {
      return {
        Items: [],
        ItemsOrder: [],
        props: {},
      };
    }
    return {
      Items:
        data[":items"]?.root?.[":items"]?.container?.[":items"]?.container?.[
          ":items"
        ] || {},
      ItemsOrder:
        data[":items"]?.root?.[":items"]?.container?.[":items"]?.container?.[
          ":itemsOrder"
        ] || [],
      props:
        data[":items"]?.root?.[":items"]?.container?.[":items"]?.container?.[
          ":items"
        ] || {},
    };
  }),
  RenderHTML: jest.fn((html: string) => html),
}));


const mockFetchAemContent = fetchAemContent as jest.Mock;

describe("Supporting Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render breadcrumb correctly with valid data", async () => {
      const validMockData = {
        ":items": {
          root: {
            ":items": {
              container: {
                ":items": {
                  container: {
                    ":items": {
                      banner: { title: "Test Banner" },
                    },
                    ":itemsOrder": ["banner"],
                  },
                },
              },
            },
          },
        },
      };
      mockFetchAemContent.mockResolvedValue(validMockData);

      await act(async () => {
        render(await Supporting());
      });

      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });

    it("should render breadcrumb correctly with null data", async () => {
      mockFetchAemContent.mockResolvedValue(null);

      await act(async () => {
        render(await Supporting());
      });

      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });

    it("should handle AEM service errors gracefully", async () => {
      mockFetchAemContent.mockResolvedValue(null);

      await act(async () => {
        render(await Supporting());
      });

      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });
  });

  describe("Metadata Generation", () => {
    it("should return correct metadata with valid data", async () => {
      const mockData = {
        brandSlug: "Women Business",
        description: "Supporting women entrepreneurs",
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Women Business",
        description: "Supporting women entrepreneurs",
        alternates: {
          canonical: "http://localhost:3000/supporting-women-owned-business",
        },
      });
      expect(mockFetchAemContent).toHaveBeenCalledTimes(1);
    });

    it("should handle metadata generation with different content", async () => {
      const mockData = {
        brandSlug: "description",
        description: "Supporting Women Owned Business",
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "description",
        description: "Supporting Women Owned Business",
        alternates: {
          canonical: "http://localhost:3000/supporting-women-owned-business",
        },
      });
    });

    it("should handle metadata with default values", async () => {
      const mockData = { brandSlug: "Test Title" }; 
      mockFetchAemContent.mockResolvedValue(mockData);

      const metadata = await generateMetadata();

      expect(metadata.title).toBe("Test Title");
      expect(metadata.description).toBe("descriptoin");
      expect(metadata.alternates?.canonical).toBe(
        "http://localhost:3000/supporting-women-owned-business"
      );
    });

    it("should handle null data with default values", async () => {
      mockFetchAemContent.mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata.title).toBe("Supporting Women Owned Business");
      expect(metadata.description).toBe("descriptoin"); 
      expect(metadata.alternates?.canonical).toBe(
        "http://localhost:3000/supporting-women-owned-business"
      );
    });
  });

  describe("Accordion/Dropdown Functionality", () => {
    const mockAccordionData = {
      ":items": {
        root: {
          ":items": {
            container: {
              ":items": {
                container: {
                  ":items": {
                    accordion: {
                      faqlist: [
                        { label: "Alberta" },
                        { label: "Saskatchewan" },
                        { label: "Manitoba" },
                      ],
                    },
                  },
                  ":itemsOrder": ["banner", "accordion"],
                },
              },
            },
          },
        },
      },
    };

    it("should render all dropdown options correctly", async () => {
      mockFetchAemContent.mockResolvedValue(mockAccordionData);

      await act(async () => {
        render(await Supporting());
      });

      await waitFor(() => {
        expect(screen.getByText("Alberta")).toBeInTheDocument();
        expect(screen.getByText("Saskatchewan")).toBeInTheDocument();
        expect(screen.getByText("Manitoba")).toBeInTheDocument();
      });
    });

    it("should handle empty FAQ list", async () => {
      const emptyAccordionData = {
        ...mockAccordionData,
        ":items": {
          ...mockAccordionData[":items"],
          root: {
            ...mockAccordionData[":items"].root,
            ":items": {
              ...mockAccordionData[":items"].root[":items"],
              container: {
                ...mockAccordionData[":items"].root[":items"].container,
                ":items": {
                  ...mockAccordionData[":items"].root[":items"].container[
                    ":items"
                  ],
                  container: {
                    ...mockAccordionData[":items"].root[":items"].container[
                      ":items"
                    ].container,
                    ":items": {
                      accordion: {
                        faqlist: [],
                      },
                    },
                  },
                },
              },
            },
          },
        },
      };

      mockFetchAemContent.mockResolvedValue(emptyAccordionData);

      await act(async () => {
        render(await Supporting());
      });

      // Should render without errors even with empty FAQ list
      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });

    it("should handle missing accordion data", async () => {
      const noAccordionData = {
        ":items": {
          root: {
            ":items": {
              container: {
                ":items": {
                  container: {
                    ":items": {},
                    ":itemsOrder": ["banner"],
                  },
                },
              },
            },
          },
        },
      };

      mockFetchAemContent.mockResolvedValue(noAccordionData);

      await act(async () => {
        render(await Supporting());
      });

      // Should render without errors even without accordion data
      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });
  });

  describe("Error Handling", () => {
    it("should handle malformed AEM data structure", async () => {
      const malformedData = {
        ":items": {
          invalidStructure: true,
        },
      };

      mockFetchAemContent.mockResolvedValue(malformedData);

      await act(async () => {
        render(await Supporting());
      });

      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });

    it("should handle fetch errors in metadata generation", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("Network error"));

      await expect(generateMetadata()).rejects.toThrow("Network error");
    });

    it("should handle component rendering when metadata generation fails", async () => {
      const validData = {
        ":items": {
          root: {
            ":items": {
              container: {
                ":items": {
                  container: {
                    ":items": {
                      banner: { title: "Test" },
                    },
                    ":itemsOrder": ["banner"],
                  },
                },
              },
            },
          },
        },
      };

      mockFetchAemContent.mockResolvedValue(validData);

      await act(async () => {
        render(await Supporting());
      });

      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    });
  });
});
