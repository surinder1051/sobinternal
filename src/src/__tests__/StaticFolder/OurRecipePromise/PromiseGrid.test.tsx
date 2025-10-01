import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RecipePromiseGrid from "@/templates/recipePromise/_component/PromiseGrid";
import { AemHost } from "@/utils/constant";

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => <a {...props}>{children}</a>,
}));

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => (
    <img src={src} alt={alt} data-testid="recipe-image" />
  ),
}));

const mockProps = {
  ":items": {
    "column-1": {
      ":items": {
        bscards: {
          heading: "Test Recipe Title",
          image: "/images/test-recipe.jpg",
          ctaList: [
            {
              linkTitle: "View Recipe",
              link: "/recipe",
              linkType: "themeBtn",
              target: "_blank",
            },
          ],
        },
      },
    },
  },
};

describe("RecipePromiseGrid Component", () => {
  it("renders grid with image, title and CTA", () => {
    render(<RecipePromiseGrid props={mockProps} />);

    const image = screen.getByTestId("recipe-image");
    expect(image).toHaveAttribute("src", AemHost + "/images/test-recipe.jpg");
    expect(image).toHaveAttribute("alt", "Test Recipe Title");

    expect(screen.getByText("Test Recipe Title")).toBeInTheDocument();

    const cta = screen.getByRole("link", { name: "View Recipe" });
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", "/recipe");
    expect(cta).toHaveAttribute("target", "_blank");
  });

  it("renders fallback title when heading is missing", () => {
    const noHeadingProps = {
      ":items": {
        "column-1": {
          ":items": {
            bscards: {
              image: "/images/test.jpg",
              ctaList: [],
            },
          },
        },
      },
    };
    render(<RecipePromiseGrid props={noHeadingProps} />);
    expect(screen.getByText("No Title")).toBeInTheDocument();
  });

  it("renders 'Default Title' when linkTitle is missing in CTA", () => {
    const missingLinkTitleProps = {
      ":items": {
        "column-1": {
          ":items": {
            bscards: {
              heading: "Another Title",
              image: "/images/test.jpg",
              ctaList: [
                {
                  link: "/some-link",
                  linkType: "outline",
                },
              ],
            },
          },
        },
      },
    };
    render(<RecipePromiseGrid props={missingLinkTitleProps} />);
    expect(screen.getByText("Default Title")).toBeInTheDocument();
  });

  it("returns null if props or :items is not provided", () => {
    const { container } = render(<RecipePromiseGrid props={{}} />);
    expect(container.firstChild).toBeNull();
  });

  it("skips rendering if bscards block is not found", () => {
    const propsWithoutCards = {
      ":items": {
        "column-1": {
          ":items": {},
        },
      },
    };
    const { container } = render(<RecipePromiseGrid props={propsWithoutCards} />);
    expect(container.querySelector("article")).not.toBeInTheDocument(); 
  });
});
