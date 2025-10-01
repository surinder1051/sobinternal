import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HowItsWork from "@/templates/foodhero/_components/HowItsWork"; 
import { AemHost } from "@/utils/constant";

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt?: string }) => (
    <img src={src} alt={alt} data-testid="mocked-image" />
  ),
}));

const mockProps = {
  heading: "How does it work?",
  iconslist: [
    {
      label: "Download the app",
      image: "/content/dam/empire/sobeys/assets/icons/Download-app.svg",
      imagealt: null,
    },
    {
      label: "Find your local Safeway store",
      image: "/content/dam/empire/sobeys/assets/icons/local-Sobeys-store.svg",
      imagealt: null,
    },
    {
      label: "Discover daily deals",
      image: "/content/dam/empire/sobeys/assets/icons/great-deals.svg",
      imagealt: null,
    },
    {
      label: "Pickup your order in-store",
      image: "/content/dam/empire/sobeys/assets/icons/order-in-store.svg",
      imagealt: null,
    },
  ],
};

describe("HowItsWork Component", () => {
  it("renders heading correctly", () => {
    render(<HowItsWork props={mockProps} />);
    expect(
      screen.getByRole("heading", { name: "How does it work?" })
    ).toBeInTheDocument();
  });

  it("renders all icons with correct labels and images", () => {
    render(<HowItsWork props={mockProps} />);

    // Labels
    mockProps.iconslist.forEach((item) => {
      expect(screen.getByText(item.label)).toBeInTheDocument();
    });

    // Images
    const images = screen.getAllByTestId("mocked-image");
    expect(images).toHaveLength(4);
    mockProps.iconslist.forEach((item, index) => {
      expect(images[index]).toHaveAttribute("src", AemHost + item.image);
      expect(images[index]).toHaveAttribute(
        "alt",
        item.imagealt || item.label
      );
    });
  });

  it("returns null when props are missing", () => {
    const { container } = render(<HowItsWork />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when iconslist is missing", () => {
    const { container } = render(<HowItsWork props={{ heading: "Test" }} />);
    expect(container.firstChild).toBeNull();
  });
});
