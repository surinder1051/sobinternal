import React from "react";
import { render, screen } from "@testing-library/react";
import FoodHeroRules, {
  generateMetadata,
} from "@/app/[locale]/(root)/foodhero-rules/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

// Mock dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
  RenderHTML: jest.fn((html) => html), // Return raw string or mock JSX
}));


jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(({ breadcrumb }) => (
    <div data-testid="aem-breadcrumb">
      {breadcrumb.map((item: any) => (
        <span key={item.text}>{item.text}</span>
      ))}
    </div>
  )),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({
    children,
    as: Component = "div",
    className,
    dangerouslySetInnerHTML,
    ...props
  }: any) => {
    if (dangerouslySetInnerHTML) {
      return (
        <Component
          className={className}
          data-testid="content-box"
          dangerouslySetInnerHTML={dangerouslySetInnerHTML}
          {...props}
        />
      );
    }
    return (
      <Component className={className} data-testid="box" {...props}>
        {children}
      </Component>
    );
  },
}));

describe("Food Hero Rules Page", () => {
  const mockAemData = {
    brandSlug: "Food Hero Rules",
    description: "Rules for Food Hero program",
    ":items": {
      root: {
        ":itemsOrder": ["text"],
        ":items": {
          text: {
            text: "<h1>Food Hero Rules</h1><p>Follow these rules to become a Food Hero</p>",
            ":type": "myproject/components/text",
          },
        },
      },
    },
  };

  const mockDestructuredData = {
    Items: {
      text: {
        text: "<h1>Food Hero Rules</h1><p>Follow these rules to become a Food Hero</p>",
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredData);
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata with AEM data", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Food Hero Rules",
        description: "Rules for Food Hero program",
        alternates: {
          canonical: expect.stringContaining("/foodhero-rules"),
        },
      });
    });

    it("should use fallback values when AEM data is missing", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Food Hero Rules",
        description: "description",
        alternates: {
          canonical: expect.stringContaining("/foodhero-rules"),
        },
      });
    });

    it("should render breadcrumb with correct items", async () => {
      render(await FoodHeroRules());

      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Food Hero")).toBeInTheDocument();
    });

    it("should not render content when Items.text is empty", async () => {
      (DestructureAEMLayout as jest.Mock).mockReturnValue({ Items: {} });
      render(await FoodHeroRules());

      expect(
        screen.queryByRole("heading", { level: 1 })
      ).not.toBeInTheDocument();
    });

    it("should have meaningful breadcrumb text content", async () => {
      render(await FoodHeroRules());

      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Food Hero")).toBeInTheDocument();
    });
  });
});
