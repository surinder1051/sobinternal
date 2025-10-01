/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import Pricing from "@/templates/verifiedprices/_components/banner";

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/test-image.jpg"),
}));

describe("Pricing Component", () => {
  const mockProps = {
    props: {
      image: "/image.jpg",
      mobileimage: "/mobile-image.jpg",
      tabletimage: "/tablet-image.jpg",
      imagealt: "Test Image Alt",
      title: "Test Title",
      description: "Test Description",
      link: "/test-link",
      linktitle: "Test Link Title",
      linkAreaLabel: "Test Link Aria",
    },
  };

  it("should render complete Pricing block when all props are provided", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<Pricing {...mockProps} />);
    expect(screen.getByAltText(/test image alt/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /test title/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/test description/i)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /test link aria/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/test-link");
    expect(link).toHaveTextContent(/test link title/i);
  });

  it("should render only the image if only image prop is provided", () => {
    const minimalProps = { props: { image: "/image.jpg" } };
    render(<Pricing {...minimalProps} />);

    expect(screen.getByAltText(/pricing image/i)).toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("should not render anything if no props are provided", () => {
    const { container } = render(<Pricing />);
    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(container).toBeInTheDocument();
  });

  it("should not render the link if link or linktitle is missing", () => {
    const noLinkProps = {
      props: {
        image: "/image.jpg",
        title: "Only Title",
        description: "Only Description"
      },
    };
    render(<Pricing {...noLinkProps} />);

    expect(
      screen.getByRole("heading", { name: /only title/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/only description/i)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
