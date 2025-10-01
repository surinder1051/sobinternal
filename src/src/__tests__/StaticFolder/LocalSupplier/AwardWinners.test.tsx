import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AwardWinners from "@/templates/localSupplier/_components/AwardWinners";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image" src={props.src} alt={props.alt} />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a
    data-testid="link"
    href={props.href}
    target={props.target}
    aria-label={props["aria-label"]}
  >
    {props.children}
  </a>
));

const mockProps = {
  title: "Award Winners",
  subtitle: "Categories",
  description: "<p>This is the description</p>",
  bottomDesc: "<p>This is bottom description</p>",
  list: [
    {
      label: "2024 Winners",
      subLinks: [
        {
          image: "/award.jpg",
          imagealt: "Award Image",
          label: "Best Product",
          link: "/product",
          linkTitle: "View Product",
          target: "_blank",
        },
        {
          image: "/award2.jpg",
          label: "Innovation Winner",
          linkTitle: "Coming Soon",
        },
      ],
    },
    {
      label: "2023 Winners",
      subLinks: [
        {
          image: "/award3.jpg",
          imagealt: "2023 Award",
          label: "Great Taste",
          link: "/taste",
          linkTitle: "Taste Details",
          target: "_self",
        },
      ],
    },
  ],
};

describe("AwardWinners Component", () => {
  it("renders title, subtitle, and description", () => {
    render(<AwardWinners props={mockProps} />);
    expect(screen.getByText("Award Winners")).toBeInTheDocument();
    expect(screen.getAllByText("Categories").length).toBeGreaterThan(0);
    expect(screen.getByText("This is the description")).toBeInTheDocument();
  });

  it("renders tab panels and subLinks content correctly", () => {
    render(<AwardWinners props={mockProps} />);
    expect(screen.getByText("Best Product")).toBeInTheDocument();
    expect(screen.getByText("View Product")).toBeInTheDocument();
    expect(screen.getByText("Innovation Winner")).toBeInTheDocument();
    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
    expect(screen.getAllByTestId("image").length).toBeGreaterThan(0);
  });

  it("renders <p> instead of <a> when link is missing", () => {
    render(<AwardWinners props={mockProps} />);
    expect(screen.getByText("Coming Soon").tagName).toBe("P");
  });

  it("switches to another tab on click", () => {
    render(<AwardWinners props={mockProps} />);
    fireEvent.click(screen.getByRole("tab", { name: "2023 Winners" }));
    expect(screen.getByText("Great Taste")).toBeInTheDocument();
  });

  it("renders bottom description HTML", () => {
    render(<AwardWinners props={mockProps} />);
    expect(screen.getByText("This is bottom description")).toBeInTheDocument();
  });

  it("toggles dropdown (mobile) and selects another tab", () => {
    render(<AwardWinners props={mockProps} />);
    const toggleButton = screen.getAllByRole("button", {
      name: "2024 Winners",
    })[0];

    fireEvent.click(toggleButton);
    const tabBtn = screen.getAllByRole("tab", { name: "2023 Winners" })[0];
    fireEvent.click(tabBtn);
    expect(screen.getByText("Great Taste")).toBeInTheDocument();
  });

  it("handles missing props gracefully", () => {
    const propsWithMissingFields = {
      list: [
        {
          label: "Empty Tab",
        },
      ],
    };
    render(<AwardWinners props={propsWithMissingFields} />);
    expect(screen.getByRole("tab", { name: "Empty Tab" })).toBeInTheDocument();
  });

  it("does not crash when props are empty", () => {
    render(<AwardWinners props={{}} />);
    expect(screen.queryByText("Award Winners")).not.toBeInTheDocument();
  });
});
