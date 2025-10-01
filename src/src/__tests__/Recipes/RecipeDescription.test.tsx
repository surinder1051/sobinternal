
import { render, screen } from "@testing-library/react";
import RecipeDescription from "@/templates/recipes/UI/RecipeDetailComponents/RecipeDescription";
import { RenderHTML } from "@/helpers/ServerFuncytions";

// Mock dependencies
jest.mock("@/helpers/ServerFuncytions", () => ({
  RenderHTML: jest.fn((html) => (
    <div data-testid="rendered-html" dangerouslySetInnerHTML={{ __html: html }} />
  )),
}));


jest.mock("@dxp-feed/ui", () => ({
  Box: ({ as: Component = "div", children, ...props }:any) => (
    <Component data-testid="box-wrapper" {...props}>
      {children}
    </Component>
  ),
  Text: ({ as: Component = "span", children, ...props }:any) => (
    <Component {...props}>{children}</Component>
  ),
}));

// Mock console logs
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

describe("RecipeDescription", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders description with ≤ 300 words unchanged", () => {
    const shortDescription = "This is a short recipe description.";
    render(<RecipeDescription description={shortDescription} />);

    const box = screen.getByTestId("box-wrapper");
    expect(box).toHaveClass("[&>p]:text-[14px] [&>p]:mb-6 lg:mt-6");

    expect(RenderHTML).toHaveBeenCalledWith(shortDescription);
    expect(screen.getByTestId("rendered-html")).toHaveTextContent(shortDescription);
  });

  it("truncates description with > 300 words and adds ellipsis", () => {
    const longDescription = Array(301).fill("word").join(" ");
    const expectedTruncated = Array(300).fill("word").join(" ") + "...";

    render(<RecipeDescription description={longDescription} />);

    const box = screen.getByTestId("box-wrapper");
    expect(box).toHaveClass("[&>p]:text-[14px] [&>p]:mb-6 lg:mt-6");

    expect(RenderHTML).toHaveBeenCalledWith(expectedTruncated);
    expect(screen.getByTestId("rendered-html")).toHaveTextContent(expectedTruncated);
  });

  it("handles null description", () => {
    render(<RecipeDescription description={null} />);

    expect(RenderHTML).toHaveBeenCalledWith("null");
    // expect(screen.getByTestId("rendered-html")).toHaveTextContent("");
  });

  it("handles undefined description", () => {
    render(<RecipeDescription description={undefined} />);

    expect(RenderHTML).toHaveBeenCalledWith("undefined");
    // expect(screen.getByTestId("rendered-html")).toHaveTextContent("");
  });

  it("handles empty string description", () => {
    render(<RecipeDescription description="" />);

    expect(RenderHTML).toHaveBeenCalledWith("");
    expect(screen.getByTestId("rendered-html")).toHaveTextContent("");
  });

  it("handles non-string description (e.g., number)", () => {
    render(<RecipeDescription description={123} />);

    expect(RenderHTML).toHaveBeenCalledWith("123");
    expect(screen.getByTestId("rendered-html")).toHaveTextContent("123");
  });

  it("handles non-string description (e.g., object)", () => {
    render(<RecipeDescription description={{ key: "value" }} />);

    expect(RenderHTML).toHaveBeenCalledWith("[object Object]");
    expect(screen.getByTestId("rendered-html")).toHaveTextContent("[object Object]");
  });

  it("handles description with multiple spaces", () => {
    const descriptionWithSpaces = "This   is   a   spaced   description";
    const expected = "This   is   a   spaced   description";

    render(<RecipeDescription description={descriptionWithSpaces} />);

    expect(RenderHTML).toHaveBeenCalledWith(expected);
    // expect(screen.getByTestId("rendered-html")).toHaveTextContent(expected);
  });

  it("truncates description with multiple spaces correctly", () => {
    const longDescription = Array(301).fill("word   ").join(" ");
    const words = longDescription.trim().split(/\s+/);
    const expectedTruncated = words.slice(0, 300).join(" ") + "...";

    render(<RecipeDescription description={longDescription} />);

    expect(RenderHTML).toHaveBeenCalledWith(expectedTruncated);
    expect(screen.getByTestId("rendered-html")).toHaveTextContent(expectedTruncated);
  });
});
