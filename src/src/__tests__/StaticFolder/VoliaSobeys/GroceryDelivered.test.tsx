/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import GroceryDelivered from "@/templates/VoilabySobeys/_components/groceryDelivered";

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => (
    <img src={src} alt={alt} data-testid="mock-image" />
  ),
}));
jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => <a {...props}>{children}</a>,
}));
jest.mock("@/helpers/ServerFuncytions", () => ({
  RenderHTML: (html: string) => (
    <div data-testid="render-html" dangerouslySetInnerHTML={{ __html: html }} />
  ),
}));
jest.mock("@/utils/constant", () => ({
  AemHost: "https://aemhost.test",
}));

describe("GroceryDelivered – remaining branches", () => {

  it("ignores non 'column-' keys and returns null for columns missing ':items'", () => {
    const props = {
      props: {
        ":items": {
          meta: { something: "not a column" },           
          "column-1": { ":items": null },            
        },
      },
    };

    const { container } = render(<GroceryDelivered {...props} />);

    const columnContainers = container.querySelectorAll("div.w-full.xl\\:flex");
    expect(columnContainers.length).toBe(0);

    expect(container.querySelector(".recipeContents")).toBeInTheDocument();
  });


  it("does not render button when button.text is empty", () => {
    const props = {
      props: {
        ":items": {
          "column-1": {
            ":items": {
              title: { text: "No Button Text" },
              button: {
                text: "", 
                buttonLink: { url: "/noop" },
              },
              text: { text: "<p>Body</p>" },
            },
          },
        },
      },
    };

    render(<GroceryDelivered {...props} />);
    expect(screen.getByText("No Button Text")).toBeInTheDocument();
    expect(screen.getByTestId("render-html")).toBeInTheDocument();
    expect(screen.queryByRole("link")).toBeNull(); 
  });


  it("renders button when button.text is present even if buttonLink is missing (href '#')", () => {
    const props = {
      props: {
        ":items": {
          "column-1": {
            ":items": {
              title: { text: "Btn Default Href" },
              button: {
                text: "Click", 
               
              },
              text: { text: "<p>Body</p>" },
            },
          },
        },
      },
    };

    render(<GroceryDelivered {...props} />);
    const link = screen.getByRole("link", { name: "Click" });
    expect(link).toHaveAttribute("href", "#");

    expect(link).toHaveAttribute("target", "_blank");
  });
});
