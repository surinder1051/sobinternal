import React from "react";
import { render, screen } from "@testing-library/react";
import OurPartRescueFood from "@/templates/foodrescue/_components/OurPartRescueFood";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/ImageWrapper", () => ({ src, alt }: any) => (
  <img src={src} alt={alt} data-testid="mock-image" />
));

jest.mock("@/components/Link", () => ({ href, children, target }: any) => (
  <a href={href} target={target} data-testid="mock-link">
    {children}
  </a>
));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="mock-container">{children}</div>
  ),
}));

const mockProps = {
  label: "Let's Do OurPart™ to Rescue Food",
  description:
    "<p>At Safeway, we're helping to spread the message...</p><p>You too can join...</p>",
  bottomMessage:
    "<p>Select a rescue method to learn more about at-home waste reduction!</p>",
  list: [
    {
      label: "Refrigeration",
      link: "https://ourpart.ca/articles/food-rescue/#refrigerating",
      image: "/path/to/image.png",
      imagealt: "Refrigeration",
      target: "_blank",
    },
    {
      label: "Freezing",
      link: "https://ourpart.ca/articles/food-rescue/#freezing",
      image: "/path/to/image2.png",
      imagealt: "Freezing",
      target: "_blank",
    },
  ],
};

describe("OurPartRescueFood", () => {
  it("renders the heading, description, list items, and bottom message", () => {
    render(<OurPartRescueFood props={mockProps} />);
    expect(
      screen.getByRole("heading", { name: /let's do ourpart/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/we're helping to spread the message/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/you too can join/i)).toBeInTheDocument();

    expect(
      screen.getByText(/select a rescue method to learn more/i)
    ).toBeInTheDocument();

    const links = screen.getAllByTestId("mock-link");
    expect(links).toHaveLength(mockProps.list.length);

    const images = screen.getAllByTestId("mock-image");
    expect(images).toHaveLength(mockProps.list.length);
    expect(screen.getByText("Refrigeration")).toBeInTheDocument();
    expect(screen.getByText("Freezing")).toBeInTheDocument();
  });
  it("uses fallback values when link or target is missing", () => {
    const incompleteData = {
      ...mockProps,
      list: [
        {
          label: "Canning",
          image: "/path/to/img.png",
          imagealt: "Canning",
        },
      ],
    };

    render(<OurPartRescueFood props={incompleteData} />);

    const link = screen.getByTestId("mock-link");
    expect(link).toHaveAttribute("href", "#");
    expect(link).toHaveAttribute("target", "_self");
  });

  it("does not break if list is empty", () => {
    render(<OurPartRescueFood props={{ ...mockProps, list: [] }} />);
    expect(screen.queryByTestId("mock-link")).not.toBeInTheDocument();
  });
});
