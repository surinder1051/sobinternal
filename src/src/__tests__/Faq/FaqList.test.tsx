import React from "react";
import { render, screen } from "@testing-library/react";
import FaqList, {
  extractImageAttributes,
} from "@/templates/faq/_components/FaqList";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

const MOCK_BASE_URL = "https://mock-base-url.com";

describe("extractImageAttributes", () => {
  const baseUrl = "https://mock-base-url.com";

  it("returns src and alt from valid img tag", () => {
    const html = '<p>Test <img src="/img.png" alt="Test Image"/></p>';
    const result = extractImageAttributes(html, baseUrl);
    expect(result).toEqual({
      src: "https://mock-base-url.com/img.png",
      alt: "Test Image",
    });
  });

  it("returns src with baseUrl and default alt if alt missing", () => {
    const html = '<p>Test <img src="/img.png"/></p>';
    const result = extractImageAttributes(html, baseUrl);
    expect(result).toEqual({
      src: "https://mock-base-url.com/img.png",
      alt: "Image",
    });
  });

  it("returns null src and empty alt if no img tag", () => {
    const html = "<p>No image here</p>";
    const result = extractImageAttributes(html, baseUrl);
    expect(result).toEqual({ src: null, alt: "" });
  });
});

describe("FaqList component", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_AEM_PATH_URL = MOCK_BASE_URL;
  });

  it("renders breadcrumb with fallback texts", () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: { faqtitle: "", description: "", faqlist: [] },
      breadcrumps: { items: [] },
    });

    render(<FaqList />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Entertaining")).toBeInTheDocument();
    expect(screen.getByText("FAQ")).toBeInTheDocument();
  });

  it("renders FAQ title and parsed description", () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: {
        faqtitle: "FAQ Page Title",
        description: "<p>This is a <strong>test</strong> description</p>",
        faqlist: [],
      },
      breadcrumps: { items: [] },
    });

    render(<FaqList />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "FAQ Page Title"
    );

    expect(
      screen.getByText((content) => content.includes("This is a"))
    ).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("test"))
    ).toBeInTheDocument();
  });

  it("renders FAQ accordion items with labels, descriptions, and images", () => {
    const faqlist = [
      {
        label: "Question 1",
        description:
          '<p>Answer 1 with image <img src="/img1.png" alt="Image 1"/></p>',
      },
      {
        label: "Question 2",
        description: "<p>Answer 2 without image</p>",
      },
    ];

    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: {
        faqtitle: "Title",
        description: "Desc",
        faqlist,
      },
      breadcrumps: { items: [] },
    });

    render(<FaqList />);

    expect(screen.getByText("Question 1")).toBeInTheDocument();
    expect(screen.getByText("Question 2")).toBeInTheDocument();

    expect(
      screen.getByText((content) => content.includes("Answer 1 with image"))
    ).toBeInTheDocument();
    expect(screen.getByText("Answer 2 without image")).toBeInTheDocument();

    const images = screen.getAllByAltText("Image 1");
    expect(images.length).toBeGreaterThan(0);
    expect((images[0] as HTMLImageElement).src).toContain("/img1.png");
  });

  it("does not render an image if FAQ item description has no <img> tag", () => {
    const faqlist = [
      {
        label: "Question without image",
        description: "<p>Just some text without any image tag</p>",
      },
    ];

    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: {
        faqtitle: "FAQ Title",
        description: "FAQ Description",
        faqlist,
      },
      breadcrumps: { items: [] },
    });

    render(<FaqList />);

    expect(screen.getByText("Question without image")).toBeInTheDocument();
    expect(
      screen.getByText("Just some text without any image tag")
    ).toBeInTheDocument();

    expect(screen.queryByRole("img")).toBeNull();
  });

  it("renders no AccordionItems when faq.faqlist is empty", () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: {
        faqtitle: "Empty FAQ",
        description: "No questions",
        faqlist: [],
      },
      breadcrumps: { items: [] },
    });

    render(<FaqList />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("handles missing faq or faq.faqlist gracefully without errors", () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: null,
      breadcrumps: { items: [] },
    });

    render(<FaqList />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Entertaining")).toBeInTheDocument();
    expect(screen.getByText("FAQ")).toBeInTheDocument();

    expect(screen.queryByRole("button")).toBeNull();
  });
});
