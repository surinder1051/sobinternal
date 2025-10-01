import React from "react";
import { render, screen } from "@testing-library/react";
import ScenePlusFeatures from "@/templates/sceneplus/_components/ScenePlusFeatures";

jest.mock("next/dynamic", () => () => (props: any) => (
  <div data-testid="mocked-offer-card">{JSON.stringify(props)}</div>
));


const mockProps = {
  props: {
    columntype: "aemCol-6-6",
    layout: "twocolumn",
    ":itemsOrder": ["column-1", "column-2"],
    ":items": {
      "column-1": {
        columnCount: 12,
        ":itemsOrder": ["offercards"],
        ":items": {
          offercards: {
            heading:
              '<h3><span class="font-neo">MEMBERS ONLY </span>PRICING</h3>',
            description:
              "<p>Save on your weekly grocery run with exclusive <span>member pricing.</span></p>\r\n",
            image:
              "/content/dam/empire/sobeys/assets/sceneplus/member-pricing.png",
            ":type": "empire-shared/components/offercards",
          },
        },
      },
      "column-2": {
        columnCount: 12,
        ":itemsOrder": ["offercards_copy"],
        ":items": {
          offercards_copy: {
            heading:
              '<h3><span class="font-neo">EARN 2X </span>THE <br>SCENE+<sup><b>TM</b></sup> POINTS</h3>',
            description:
              "<p>Get 2 Scene+ points on every $1 spent with your <span>Scotiabank Scene+ Visa Card.</span></p>\r\n",
            image: "/content/dam/empire/sobeys/assets/sceneplus/point.png",
            ":type": "empire-shared/components/offercards",
          },
        },
      },
    },
  },
};

describe("ScenePlusFeatures", () => {
  it("renders two OfferCard components with correct data", () => {
    render(<ScenePlusFeatures {...mockProps} />);

    const offerCards = screen.getAllByTestId("mocked-offer-card");
    expect(offerCards).toHaveLength(2);

    const firstCardContent = offerCards[0].textContent || "";
    const secondCardContent = offerCards[1].textContent || "";

    expect(firstCardContent).toContain("MEMBERS ONLY");
    expect(firstCardContent).toContain("member-pricing.png");

    expect(secondCardContent).toContain("EARN 2X");
    expect(secondCardContent).toContain("point.png");
  });

  it("renders empty layout gracefully if no props are passed", () => {
    render(<ScenePlusFeatures />);
    expect(screen.queryByTestId("mocked-offer-card")).not.toBeInTheDocument();
  });
});
