import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RedirectTile from "@/components/Header/Search/RedirectTile";

// Mock ImageWrapper as a simple <img>
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

const mockOnClick = jest.fn();

const redirectData = {
  cardTitle: "Test Card Title",
  cardImage: "/test-image.jpg",
  redirectURL: "/redirect-path",
};

describe("RedirectTile", () => {
  beforeEach(() => {
    mockOnClick.mockClear();
  });

  it("renders card title", () => {
    render(<RedirectTile redirectData={redirectData} onClick={mockOnClick} />);
    expect(screen.getByText("Test Card Title")).toBeInTheDocument();
  });

  it("renders card image with correct src and alt", () => {
    render(<RedirectTile redirectData={redirectData} onClick={mockOnClick} />);
    const img = screen.getByAltText("searchBanner");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/test-image.jpg");
  });

  it("renders fallback image if cardImage is undefined", () => {
    const dataWithoutImage = { ...redirectData, cardImage: undefined as any };
    render(
      <RedirectTile
        redirectData={dataWithoutImage as any}
        onClick={mockOnClick}
      />
    );
    const img = screen.getByAltText("searchBanner");
    expect(img).toHaveAttribute("src", "/searchBanner.jpg");
  });

  it("links to the correct URL", () => {
    render(<RedirectTile redirectData={redirectData} onClick={mockOnClick} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/redirect-path");
  });

  it("calls onClick handler when clicked", () => {
    render(<RedirectTile redirectData={redirectData} onClick={mockOnClick} />);
    const link = screen.getByRole("link");
    fireEvent.click(link);
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });
});
