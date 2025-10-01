import { render, screen } from "@testing-library/react";
import ProductiSectionHeading from "@/templates/Compliments/_component/ProductiSectionHeading";
import SectionHeadingLinkCoffee from "@/templates/Compliments/_component/SectionHeadingLinkCoffee";

// Mock required components
jest.mock("@/components/Link", () => ({ href, children, ...rest }: any) => (
  <a href={href} {...rest} data-testid="mock-link">
    {children}
  </a>
));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ as: Component = "span", children, className }: any) => (
    <Component className={className} data-testid="mock-text">
      {children}
    </Component>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ as: Component = "div", children, className }: any) => (
    <Component className={className} data-testid="mock-box">
      {children}
    </Component>
  ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div className={className} data-testid="mock-site-container">
      {children}
    </div>
  ),
}));

describe("ProductiSectionHeading", () => {
  const props = {
    heading: "What’s New?",
    ctatext: "View All",
    ctalink: "/products/brand/compliments",
    ctaAriaLabel: "View all",
    headingalignment: "justify-content-between",
    ctatarget: "_self",
    ":type": "empire-shared/components/sectionheadinglink",
  };

  it("renders heading and CTA link with correct attributes", () => {
    render(<ProductiSectionHeading props={props} />);

    // Heading
    const heading = screen.getByRole("heading", { name: /what’s new\?/i });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName.toLowerCase()).toBe("h2");

    // Link
    const link = screen.getByRole("link", { name: /view all/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", props.ctalink);
    expect(link).toHaveAttribute("aria-label", props.ctatext);
  });

  it("does not render anything if heading is missing", () => {
    const { container } = render(<ProductiSectionHeading props={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders heading and CTA link with correct attributes", () => {
    const mocData = {
      ...props,
      ctalink: null,
    };
    render(<ProductiSectionHeading props={mocData} />);

    // Heading
    const heading = screen.getByRole("heading", { name: /what’s new\?/i });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName.toLowerCase()).toBe("h2");

    // Link
    const link = screen.getByRole("link", { name: /view all/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
  });
});


describe("SectionHeadingLinkCoffee", () => {
  const props = {
    heading: "What’s New?",
    ctatext: "View All",
    ctalink: "/products/brand/compliments",
    ctaAriaLabel: "View all",
    headingalignment: "justify-content-between",
    ctatarget: "_self",
    ":type": "empire-shared/components/sectionheadinglink",
  };

  it("renders heading and CTA link with correct attributes", () => {
    render(<SectionHeadingLinkCoffee props={props} />);

    // Heading
    const heading = screen.getByRole("heading", { name: /what’s new\?/i });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName.toLowerCase()).toBe("h2");

    // Link
    const link = screen.getByRole("link", { name: /view all/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", props.ctalink);
    expect(link).toHaveAttribute("aria-label", props.ctatext);
  });

  it("does not render anything if heading is missing", () => {
    const { container } = render(<SectionHeadingLinkCoffee props={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders heading and CTA link with correct attributes", () => {
    const mocData = {
      ...props,
      ctalink: null,
    };
    render(<SectionHeadingLinkCoffee props={mocData} />);

    // Heading
    const heading = screen.getByRole("heading", { name: /what’s new\?/i });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName.toLowerCase()).toBe("h2");

    // Link
    const link = screen.getByRole("link", { name: /view all/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
  });
});
