import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Loader from "@/templates/recipes/_components/Loader";
import { ImgHTMLAttributes } from "react";

// Mock next/image to avoid hydration and DOM attribute warnings
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ unoptimized, ...props }: ImgHTMLAttributes<HTMLImageElement> & { unoptimized?: boolean }) => {
    return <img {...props} />;
  },
}));

describe("<Loader />", () => {
  it("should render with correct image attributes and styles", () => {
    render(<Loader />);

    const loaderElement = screen.getByAltText("loader");

    expect(loaderElement).toBeInTheDocument();
    expect(loaderElement).toHaveAttribute("src", "/recipes/loader.svg");
    expect(loaderElement).toHaveAttribute("width", "50");
    expect(loaderElement).toHaveAttribute("height", "50");
    expect(loaderElement).toHaveClass("rounded-[50%]");
  });
});
