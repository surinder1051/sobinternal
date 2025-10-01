import React from "react";
import { render, screen } from "@testing-library/react";
import RescueFoodHome from "@/templates/foodrescue/_components/RescueFoodHome";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

// Mock AemHost
jest.mock("@/utils/constant", () => ({
  AemHost: "https://mock-cdn.com",
}));

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => (
    <img src={src} alt={alt} data-testid="mock-image" />
  ),
}));

// Mock SiteContainer
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="mock-site-container">{children}</div>
  ),
}));

const mockProps = {
  list: [
    {
      label: "<p><span>Save</span> the brine!</p>\n",
      description:
        "<p>Save the brine from pickles to use as a marinade for meat or to add to soups.</p>\r\n",
      image: "/images/food1.png",
      imagealt: "Save the brine!",
    },
    {
      label: "<p><span>Think</span> ahead with extra bread</p>\n",
      description:
        "<p>Use stale bread to make croutons, French toast, or breadcrumbs.</p>\r\n",
      image: "/images/bread.jpg",
      imagealt: "Think ahead with extra bread",
    },
  ],
};

describe("RescueFoodHome Component", () => {
  it("renders all food rescue cards with images, labels, and descriptions", () => {
    render(<RescueFoodHome props={mockProps} />);
    const images = screen.getAllByTestId("mock-image");
    expect(images.length).toBe(2);
    expect(images[0]).toHaveAttribute(
      "src",
      "https://mock-cdn.com/images/food1.png"
    );
    expect(images[1]).toHaveAttribute(
      "src",
      "https://mock-cdn.com/images/bread.jpg"
    );

    expect(
      screen.getByText(/Save the brine from pickles/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Use stale bread to make croutons/i)
    ).toBeInTheDocument();
  });
});
