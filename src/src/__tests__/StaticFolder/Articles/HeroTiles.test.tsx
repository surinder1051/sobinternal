import React from "react";
import { render, screen } from "@testing-library/react";
import HeroTiles from "@/templates/articles/ArticleSingle/_component/HeroTiles";
jest.mock("@/templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (html: string) => html,
}));

jest.mock("@/utils/constant", () => ({
  RecipeImage: "https://example.com/images/",
}));

describe("HeroTiles Component", () => {
  const mockTiles = [
    {
      heroHeading: "Featured Hero",
      heroHeaderConetnt: "<p>Hero header content</p>",
      imagePosition: "top",
      imagePath: "sample.jpg",
      herotitle: "Hero Title",
      description: "<p>Some description</p>",
      bottomDescription: "<p>Bottom description</p>",
      heroBottomContent: "<p>Bottom content</p>",
    },
    {
      imagePosition: "left",
      imagePath: "left-image.jpg",
      herotitle: "Left Hero",
      description: "<p>Left hero content</p>",
    },
  ];

  it("renders all expected sections", () => {
    render(<HeroTiles tiles={mockTiles} />);
    expect(screen.getByText("Featured Hero")).toBeInTheDocument();
    expect(screen.getByText("Hero Title")).toBeInTheDocument();
    expect(screen.getByText("Left Hero")).toBeInTheDocument();
    expect(screen.getByText("Hero header content")).toBeInTheDocument();
    expect(screen.getByText("Bottom description")).toBeInTheDocument();
    expect(screen.getByText("Bottom content")).toBeInTheDocument();
  });

  it("renders image and description when imagePosition is 'top'", () => {
    const mockTiles = [
      {
        imagePosition: "top",
        imagePath: "sample.jpg",
        description: "<p>Sample Description</p>",
        herotitle: "Sample Title",
      },
    ];

    render(<HeroTiles tiles={mockTiles} />);

    expect(screen.getByText("Sample Title")).toBeInTheDocument();
    expect(screen.getByText("Sample Description")).toBeInTheDocument();
    
  });

  it("renders herotitle, image, and description when imagePosition is 'top'", () => {
    const tiles = [
      {
        herotitle: "Test Title",
        imagePath: "image.jpg",
        description: "<p>Test description</p>",
        imagePosition: "top",
      },
    ];

    render(<HeroTiles tiles={tiles} />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test description")).toBeInTheDocument();
    
  });

  it("renders iframe when imagePath is a full URL", () => {
    render(
      <HeroTiles
        tiles={[
          {
            imagePath: "https://example.com/video.mp4",
            imagePosition: "top",
            herotitle: "Video Hero",
            description: "<p>Video content</p>",
          },
        ]}
      />
    );
  
    expect(screen.getByTitle("https://example.com/video.mp4")).toBeInTheDocument();
  });
  
  it("renders flex-reverse layout when imagePosition is 'bottom'", () => {
    render(
      <HeroTiles
        tiles={[
          {
            imagePath: "bottom-image.jpg",
            imagePosition: "bottom",
            herotitle: "Bottom Image Hero",
            description: "<p>Bottom description</p>",
          },
        ]}
      />
    );
  
    expect(screen.getByText("Bottom Image Hero")).toBeInTheDocument();
    expect(screen.getByText("Bottom description")).toBeInTheDocument();
  });
  
  it("renders ImageLeftRight with non-left imagePosition", () => {
    render(
      <HeroTiles
        tiles={[
          {
            imagePath: "right-image.jpg",
            imagePosition: "right",
            herotitle: "Right Hero",
            description: "<p>Right content</p>",
          },
        ]}
      />
    );
  
    expect(screen.getByText("Right Hero")).toBeInTheDocument();
    expect(screen.getByText("Right content")).toBeInTheDocument();
  });

  const edgeCaseTiles = [
    // for Line 33 skip (none of the 3 fields present)
    {
      imagePosition: "top",
    },
  
    // for ImageWrapper (Line 47–67)
    {
      imagePath: "local-image.jpg",
      imagePosition: "top",
      description: "<p>Local image description</p>",
      herotitle: "ImageWrapper Hero",
    },
  
    // for ImageLeftRight without herotitle (Line 131)
    {
      imagePath: "left-image.jpg",
      imagePosition: "left",
      description: "<p>Left layout without title</p>",
    },
  ];
  

  it("covers edge cases for conditional rendering", () => {
    render(<HeroTiles tiles={edgeCaseTiles} />);
  
    expect(screen.getByText("Local image description")).toBeInTheDocument();
    expect(screen.getByText("ImageWrapper Hero")).toBeInTheDocument();
    expect(screen.getByText("Left layout without title")).toBeInTheDocument();
  });
  
  
});
