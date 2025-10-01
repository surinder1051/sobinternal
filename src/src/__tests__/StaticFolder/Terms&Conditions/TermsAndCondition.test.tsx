import { render, screen, act } from "@testing-library/react";
import TermsConditions, { generateMetadata } from "@/app/[locale]/(root)/terms-and-conditions/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import "@testing-library/jest-dom";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as = "div", className, dangerouslySetInnerHTML }: any) => {
    const Component = as;
    return (
      <Component 
        data-testid="box" 
        className={className}
        dangerouslySetInnerHTML={dangerouslySetInnerHTML}
      >
        {children}
      </Component>
    );
  },
}));

jest.mock("@/components/AEMBreadcrumb", () => 
  jest.fn(({ data, breadcrumb }) => (
    <div data-testid="aem-breadcrumb">
      {breadcrumb.map((item: any, index: number) => (
        <span key={index} data-testid={`breadcrumb-item-${index}`}>
          {item.text}
        </span>
      ))}
    </div>
  ))
);

jest.mock("next/navigation", () => ({
  redirect: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
  RenderHTML: jest.fn((html) => html), // Return raw string or mock JSX
}));


jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn((data: any) => {
    if (!data) {
      return {
        Items: {},
        ItemsOrder: [],
        props: {}
      };
    }
    return {
      Items: data?.text ? { text: data.text } : {},
      ItemsOrder: [],
      props: {}
    };
  }),
  RenderHTML: jest.fn((html) => html), // ⬅️ Add this line
}));


jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    TERMS_AND_CONDITIONS: "/path/to/terms-conditions"
  },
  webBaseUrl: "http://localhost:3000"
}));

const mockFetchAemContent = fetchAemContent as jest.Mock;

describe("Terms and Conditions Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("should render the basic structure with breadcrumb", async () => {
      const mockData = {
        text: {
          text: "<h1>Terms and Conditions</h1><p>This is the terms content.</p>"
        }
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      await act(async () => {
        render(await TermsConditions());
      });

      expect(screen.getAllByTestId("site-container")).toHaveLength(2);
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb-item-0")).toHaveTextContent("Home");
      expect(screen.getByTestId("breadcrumb-item-1")).toHaveTextContent("Terms & Conditions");
    });

    it("should handle null data gracefully", async () => {
      mockFetchAemContent.mockResolvedValue(null);

      await act(async () => {
        render(await TermsConditions());
      });

      expect(screen.getAllByTestId("site-container")).toHaveLength(2);
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    });

    it("should handle missing text content", async () => {
      const mockData = {
        otherData: "some data"
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      await act(async () => {
        render(await TermsConditions());
      });

      expect(screen.getAllByTestId("site-container")).toHaveLength(2);
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    });

    it("should apply correct CSS classes to content container", async () => {
      const mockData = {
        text: {
          text: "<h1>Test Content</h1>"
        }
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      await act(async () => {
        render(await TermsConditions());
      });

      const contentBox = screen.getAllByTestId("box").find(box => 
        box.className?.includes("[&>p]:text-body")
      );
      
      expect(contentBox).toHaveClass(
        "[&>p]:text-body",
        "[&>h1]:text-3xl",
        "[&>h2]:text-2xl",
        "[&>ul]:list-disc"
      );
    });

    it("should have correct breadcrumb structure", async () => {
      mockFetchAemContent.mockResolvedValue({});

      await act(async () => {
        render(await TermsConditions());
      });

      expect(screen.getByTestId("breadcrumb-item-0")).toHaveTextContent("Home");
      expect(screen.getByTestId("breadcrumb-item-1")).toHaveTextContent("Terms & Conditions");
    });

    it("should return correct metadata with valid data", async () => {
      const mockData = {
        brandSlug: "Custom Terms Title",
        description: "Custom terms description"
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Custom Terms Title",
        description: "Custom terms description",
        alternates: {
          canonical: "http://localhost:3000/terms-and-conditions",
        },
      });
      expect(mockFetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.TERMS_AND_CONDITIONS);
    });

    it("should return default metadata when data is null", async () => {
      mockFetchAemContent.mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Terms And Conditions",
        description: "Description",
        alternates: {
          canonical: "http://localhost:3000/terms-and-conditions",
        },
      });
    });

    it("should return default metadata when brandSlug is missing", async () => {
      const mockData = {
        description: "Custom description"
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Terms And Conditions",
        description: "Custom description",
        alternates: {
          canonical: "http://localhost:3000/terms-and-conditions",
        },
      });
    });

    it("should return default metadata when description is missing", async () => {
      const mockData = {
        brandSlug: "Custom Title"
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Custom Title",
        description: "Description",
        alternates: {
          canonical: "http://localhost:3000/terms-and-conditions",
        },
      });
    });

    it("should handle fetch errors in metadata generation", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("AEM service error"));

      await expect(generateMetadata()).rejects.toThrow("AEM service error");
    });

    it("should handle empty text content", async () => {
      const mockData = {
        text: {
          text: ""
        }
      };
      mockFetchAemContent.mockResolvedValue(mockData);

      await act(async () => {
        render(await TermsConditions());
      });

      const contentBox = screen.getAllByTestId("box").find(box => 
        box.className?.includes("[&>p]:text-body")
      );
      expect(contentBox).toHaveProperty("innerHTML", "");
    });

    it("should call fetchAemContent with correct path for component rendering", async () => {
      mockFetchAemContent.mockResolvedValue({});

      await act(async () => {
        render(await TermsConditions());
      });

      expect(mockFetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.TERMS_AND_CONDITIONS);
    });

    it("should call fetchAemContent with correct path for metadata generation", async () => {
      mockFetchAemContent.mockResolvedValue({});

      await generateMetadata();

      expect(mockFetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.TERMS_AND_CONDITIONS);
    });

    it("should handle malformed AEM data structure", async () => {
      const malformedData = {
        unexpectedStructure: {
          randomData: "test"
        }
      };
      mockFetchAemContent.mockResolvedValue(malformedData);

      await act(async () => {
        render(await TermsConditions());
      });

      expect(screen.getAllByTestId("site-container")).toHaveLength(2);
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    });

    it("should render breadcrumb even when AEM data is corrupted", async () => {
      mockFetchAemContent.mockResolvedValue({ corruptedData: true });

      await act(async () => {
        render(await TermsConditions());
      });

      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb-item-0")).toHaveTextContent("Home");
      expect(screen.getByTestId("breadcrumb-item-1")).toHaveTextContent("Terms & Conditions");
    });
  });
});