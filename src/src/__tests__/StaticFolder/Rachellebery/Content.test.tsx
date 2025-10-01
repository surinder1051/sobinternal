import React from "react";
import { render, screen } from "@testing-library/react";
import ContentSection from "@/templates/rachellebery/_component/Content";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} data-testid="mock-image" />
));

// Mock AemHost
jest.mock("@/utils/constant", () => ({
  AemHost: "https://example.com",
}));

describe("ContentSection Component", () => {
  const mockProps = {
    ":itemsOrder": ["column-1", "column-2"],
    ":items": {
      "column-1": {
        ":itemsOrder": ["text", "text_1482413231"],
        ":items": {
          text: {
            id: "text-82c6a8ca68",
            text: `<p>At Safeway and Rachelle Béry, we know that your family’s wellness is important to you.</p>`,
            richText: true,
            ":type": "empire-safeway/components/text",
            dataLayer: {},
          },
          text_1296372618: {
            id: "text-cec9723a3f",
            text: `<blockquote>With over 30 years in business in Quebec, the Rachelle Béry team is excited to bring our boutiques and offerings to select locations in Western Canada.</blockquote>`,
            richText: true,
            ":type": "empire-safeway/components/text",
            dataLayer: {},
          },
        },
        ":type": "wcm/foundation/components/responsivegrid",
      },
      "column-2": {
        ":itemsOrder": ["image"],
        ":items": {
          image: {
            id: "image-92b36ceb18",
            src: "/adobe/dynamicmedia/deliver/dm-aid--fd2081d9-8b11-4d60-8649-80529a96ad92/vegan-supplements.jpg?quality=85&preferwebp=true",
            alt: "Explore our selection of natural, organic and vegan supplements, sports nutrition, hair, body and skincare products. The products we carry are made with clean ingredients and meet the highest standards of quality and ethics.",
            ":type": "core/wcm/components/image/v3/image",
          },
        },
        ":type": "wcm/foundation/components/responsivegrid",
      },
    },
  };

  it("renders text content correctly", () => {
    render(<ContentSection props={mockProps} />);
    expect(
      screen.getByText((content) =>
        content.includes("your family’s wellness is important to you")
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText((content) =>
        content.includes("over 30 years in business in Quebec")
      )
    ).toBeInTheDocument();
  });

  it("renders the image component with correct src and alt", () => {
    render(<ContentSection props={mockProps} />);
    const img = screen.getByTestId("mock-image");
    expect(img).toHaveAttribute(
      "src",
      "https://example.com/adobe/dynamicmedia/deliver/dm-aid--fd2081d9-8b11-4d60-8649-80529a96ad92/vegan-supplements.jpg?quality=85&preferwebp=true"
    );
    expect(img).toHaveAttribute(
      "alt",
      "Explore our selection of natural, organic and vegan supplements, sports nutrition, hair, body and skincare products. The products we carry are made with clean ingredients and meet the highest standards of quality and ethics.store image"
    );
  });
});
