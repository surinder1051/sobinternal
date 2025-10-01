import React from "react";
import { render, screen } from "@testing-library/react";
import OfferCard from "@/templates/sceneplus/_components/OfferCard";
import { AemHost } from "@/utils/constant";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

// Optional: mock ImageWrapper if it does more than basic <img>
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} />
));

const mockProps = {
  props: {
    columnCount: 12,
    columnClassNames: {
      offercards_copy: "aem-GridColumn aem-GridColumn--default--12",
    },
    gridClassNames: "aem-Grid aem-Grid--12 aem-Grid--default--12",
    ":items": {
      offercards_copy: {
        heading:
          '<h3><span class="font-neo">EARN 2X </span>THE <br>SCENE+<sup><b>TM</b></sup> POINTS</h3>',
        description:
          "<p>Get 2 Scene+ points on every $1 spent with your <span>Scotiabank Scene+ Visa Card.</span></p>\r\n",
        image: "/content/dam/empire/sobeys/assets/sceneplus/point.png",
        themeBgColor: "rgba(0,0,0,1.00)",
        textColor: "rgba(255,255,255,1.00)",
        linktarget: "_self",
        imagePos: "left",
        ":type": "empire-shared/components/offercards",
      },
    },
    ":itemsOrder": ["offercards_copy"],
    ":type": "wcm/foundation/components/responsivegrid",
  },
};

describe("OfferCard", () => {
  it("renders the heading, description, and image correctly", () => {
    render(<OfferCard {...mockProps} />);

    const headingText = screen.getByText(/EARN 2X/i);
    const descriptionText = screen.getByText(
      /Get 2 Scene\+ points on every \$1 spent/i
    );
    const image = screen.getByRole("img");

    expect(headingText).toBeInTheDocument();
    expect(descriptionText).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      AemHost + "/content/dam/empire/sobeys/assets/sceneplus/point.png"
    );
  });
});
