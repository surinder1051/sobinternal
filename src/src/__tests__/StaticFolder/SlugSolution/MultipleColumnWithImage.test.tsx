/**
* @jest-environment jsdom
*/
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MultipleColumnWithImage from "@/templates/slugSolution/_components/MultipleColumnWithImage";
 
// Mock dependencies
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...props }: any) =>
    React.createElement(as, { className, ...props }, children),
}));
 
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "div", style, dangerouslySetInnerHTML, ...props }: any) =>
    React.createElement(
      as,
      { className, style, dangerouslySetInnerHTML, ...props },
      dangerouslySetInnerHTML ? undefined : children
    ),
}));
 
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));
 
jest.mock("@/components/ImageWrapper", () => {
  return function ImageWrapper({ src, alt }: any) {
    return <img data-testid="image-wrapper" src={src} alt={alt} />;
  };
});
 
jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(({ src, imagePath }) => src || imagePath || "default-image.jpg"),
}));
 
jest.mock("@/helpers/ServerFuncytions", () => ({
  RenderHTML: jest.fn((html) => <div dangerouslySetInnerHTML={{ __html: html }} />),
}));
 
// Constants mock
jest.mock("@/utils/constant", () => ({
  AemHost: "http://mockhost/",
}));
 
describe("MultipleColumnWithImage Component", () => {
  const defaultProps = {
    heading: "Test Heading",
    headingtags: "h2",
    description: "Test description content",
    bgimage: "background.jpg",
    mobilebgimage: "mobile-bg.jpg",
    tabletbgimage: "tablet-bg.jpg",
    themeBgColor: "red",
    scoreimage: "score.png",
    scoreMobileImage: "score-mobile.png",
    scoreIpadImage: "score-ipad.png",
    scoreimagealt: "Score Image",
    details: [
      {
        id: 1,
        image: "detail1.jpg",
        imagealt: "Detail 1",
        title: "Detail Title 1",
        description: "Detail Description 1",
      },
      {
        id: 2,
        image: "detail2.jpg",
        imagealt: "Detail 2",
        title: "Detail Title 2",
        description: "Detail Description 2",
      },
    ],
  };
 
  beforeEach(() => {
    jest.clearAllMocks();
  });
 
  describe("General Rendering", () => {
    test("renders background container with correct styles", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      const bgElement = screen.getByTestId("multiple-columns-bg");
      expect(bgElement).toHaveStyle({
        backgroundColor: "red",
        backgroundImage: expect.stringContaining("background.jpg"),
      });
    });
 
    test("renders SiteContainer", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      expect(screen.getByTestId("site-container")).toBeInTheDocument();
    });
  });
 
  describe("Heading & Description", () => {
    test("renders heading with correct tag", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toBeInTheDocument();
      expect(heading.innerHTML).toContain("Test Heading");
    });
 
    test("does not render heading if not provided", () => {
      const propsWithoutHeading = { ...defaultProps, heading: undefined };
      render(<MultipleColumnWithImage props={propsWithoutHeading} />);
      expect(screen.queryByRole("heading",{level:2})).not.toBeInTheDocument();
    });
 
    test("renders description when provided", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      expect(screen.getByText("Test description content")).toBeInTheDocument();
    });
 
    test("does not render description when not provided", () => {
      const propsWithoutDesc = { ...defaultProps, description: undefined };
      render(<MultipleColumnWithImage props={propsWithoutDesc} />);
      expect(screen.queryByText("Test description content")).not.toBeInTheDocument();
    });
  });
 
  describe("Details Rendering", () => {
    test("renders details list correctly", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      expect(screen.getAllByTestId("image-wrapper")).toHaveLength(3); // 2 details + 1 score image
      expect(screen.getByAltText("Detail 1")).toBeInTheDocument();
      expect(screen.getByAltText("Detail 2")).toBeInTheDocument();
    });
 
    test("renders title and description inside details", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      expect(screen.getByText("Detail Title 1")).toBeInTheDocument();
      expect(screen.getByText("Detail Description 1")).toBeInTheDocument();
    });
 
    test("handles empty details array", () => {
      const propsWithoutDetails = { ...defaultProps, details: [] };
      render(<MultipleColumnWithImage props={propsWithoutDetails} />);
      expect(screen.queryByText("Detail Title 1")).not.toBeInTheDocument();
    });
 
    test("does not break when details is not an array", () => {
      const propsInvalidDetails = { ...defaultProps, details: "invalid" };
      render(<MultipleColumnWithImage props={propsInvalidDetails} />);
      expect(screen.queryByText("Detail Title 1")).not.toBeInTheDocument();
    });
  });
 
  describe("Score Image", () => {
    test("renders score image when provided", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      expect(screen.getByAltText("Score Image")).toBeInTheDocument();
    });
 
    test("does not render score image when not provided", () => {
      const propsWithoutScore = { ...defaultProps, scoreimage: undefined };
      render(<MultipleColumnWithImage props={propsWithoutScore} />);
      expect(screen.queryByAltText("Score Image")).not.toBeInTheDocument();
    });
  });
 
  describe("Edge Cases", () => {
    test("handles empty props", () => {
      render(<MultipleColumnWithImage props={{}} />);
      expect(screen.getByTestId("multiple-columns-bg")).toBeInTheDocument();
    });
 
    test("handles null props", () => {
      render(<MultipleColumnWithImage props={null} />);
      expect(screen.getByTestId("multiple-columns-bg")).toBeInTheDocument();
    });
 
    test("handles undefined props", () => {
      render(<MultipleColumnWithImage props={undefined} />);
      expect(screen.getByTestId("multiple-columns-bg")).toBeInTheDocument();
    });
  });
 
  describe("Accessibility", () => {
    test("heading uses semantic tag", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toBeInTheDocument();
    });
 
    test("images have alt text", () => {
      render(<MultipleColumnWithImage props={defaultProps} />);
      expect(screen.getByAltText("Detail 1")).toBeInTheDocument();
      expect(screen.getByAltText("Detail 2")).toBeInTheDocument();
      expect(screen.getByAltText("Score Image")).toBeInTheDocument();
    });
  });
});