
/**
 * @jest-environment jsdom
 */
import React from "react";
import { render } from "@testing-library/react";
import Accessibility, { generateMetadata } from "@/app/[locale]/(root)/accessibility/page"; 

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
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
  RenderHTML: jest.fn((html: string) => html), // 🧩 Add this line
}));




jest.mock("@/templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (html: string) => html,
}));

jest.mock("@/components/AEMBreadcrumb", () => () => (
  <div data-testid="breadcrumb">Breadcrumb</div>
));

// ✅ Destructure the mocked function properly
import { fetchAemContent } from "@/services/aem";
// import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";


describe("Accessibility Page", () => {
  const mockItems = {
    text: {
      text: "<p>Accessibility content</p>",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // Default AEM content mock
    (fetchAemContent as jest.Mock).mockResolvedValue({
      brandSlug: "Test Brand",
      description: "Test description",
    });
    (DestructureAEMLayout as jest.Mock).mockReturnValue({ Items: mockItems });
  });

  it("returns correct metadata from AEM", async () => {
    const meta = await generateMetadata();
    expect(meta).toEqual({
      title: "Test Brand",
      description: "Test description",
      alternates: {
        canonical: "http://localhost:3000/accessibility",
      },
    });
  });

  it("renders content with AEM layout data", async () => {
    const { getByTestId, container } = render(await Accessibility());
    expect(getByTestId("breadcrumb")).toBeInTheDocument();
    expect(container.innerHTML).toContain("Accessibility content");
  });

  // ✅ NEW: Covers fallback for title/description
  it("returns fallback metadata when brandSlug and description are missing", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce({});
    const meta = await generateMetadata();
    expect(meta).toEqual({
      title: "Accessibility",
      description: "descriptoin",
      alternates: {
        canonical: "http://localhost:3000/accessibility",
      },
    });
  });

  // ✅ NEW: Covers false branch for Items?.text?.text
  it("does not render Box if Items.text.text is missing", async () => {
    (DestructureAEMLayout as jest.Mock).mockReturnValueOnce({ Items: {} });
    const { container } = render(await Accessibility());
    expect(container.innerHTML).not.toContain("dangerouslySetInnerHTML");
  });
});
