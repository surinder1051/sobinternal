import { render, screen } from "@testing-library/react";
import BelowBanner from "@/templates/Compliments/_component/BelowBanner";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/Link", () => ({ href, children }: any) => (
  <a href={href} data-testid="mock-link">
    {children}
  </a>
));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ as: Component = "div", children, className }: any) => (
    <Component className={className} data-testid="mock-box">
      {children}
    </Component>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({
    as: Component = "span",
    children,
    className,
    dangerouslySetInnerHTML,
  }: any) => (
    <Component
      className={className}
      dangerouslySetInnerHTML={dangerouslySetInnerHTML}
    >
      {children}
    </Component>
  ),
}));

jest.mock("@dxp-feed/ui/InnerBannerBox", () => ({
  InnerBannerBox: ({ children }: any) => (
    <div data-testid="mock-inner-banner">{children}</div>
  ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="mock-site-container">{children}</div>
  ),
}));

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "mock-image-url"),
}));

describe("BelowBanner", () => {
  it("renders heading, paragraph, and link", async () => {
    const props = {
      layout: "leftimage",
      title: "Hand-selected | Well-marbled | Aged to perfection",
      description: "<p>Some tasty beef facts.</p>",
      link: "/learn-more",
      linktitle: "Learn More",
      mobileimage: "mobile.jpg",
      tabletimage: "tablet.jpg",
      image: "image.jpg",
      imagealt: "steak image",
    };
    render(<BelowBanner props={props} />);

    // Heading
    const heading = screen.getByRole("heading", {
      name: /Hand-selected | Well-marbled | Aged to perfection/i,
    });
    expect(heading).toBeInTheDocument();

    // Paragraph
    const paragraph = screen.getByText(/Some tasty beef facts/i);
    expect(paragraph).toBeInTheDocument();

    // Link
    const link = screen.getByRole("link", { name: /Learn More/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/learn-more");
  });

  it("renders heading, paragraph, and link with rightimage", async () => {
    const props = {
      layout: "rightimage",
      title: "Hand-selected | Well-marbled | Aged to perfection",
      description: "<p>Some tasty beef facts.</p>",
      linktitle: "Learn More",
      mobileimage: "mobile.jpg",
      tabletimage: "tablet.jpg",
      image: "image.jpg",
      imagealt: "steak image",
    };
    render(<BelowBanner props={props} />);

    // Heading
    const heading = screen.getByRole("heading", {
      name: /Hand-selected | Well-marbled | Aged to perfection/i,
    });
    expect(heading).toBeInTheDocument();

    // Paragraph
    const paragraph = screen.getByText(/Some tasty beef facts/i);
    expect(paragraph).toBeInTheDocument();

    // Link
    const link = screen.getByRole("link", { name: /Learn More/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
  });
});
