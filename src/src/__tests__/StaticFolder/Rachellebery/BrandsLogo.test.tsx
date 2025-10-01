import React from "react";
import { render, screen } from "@testing-library/react";
import BrandsLogo from "@/templates/rachellebery/_component/BrandsLogo";

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="mock-image" src={props.src} alt={props.alt} />
));

// Mock AemHost
jest.mock("@/utils/constant", () => ({
  AemHost: "https://example.com",
}));

const mockProps = {
  description: "<h2>Some of the brands you’ll ﬁnd at Rachelle Béry:</h2>\r\n",
  logoimages: [
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%201.svg",
      imagealt: "Andalou naturals",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%202.svg",
      imagealt: "Burts Bees",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%203.svg",
      imagealt: "ANNEMARIE",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/all_%201.svg",
      imagealt: "All one",
    },
    {
      image:
        "/content/dam/empire/sobeys/assets/logo/Everyone-Logo-Web-1024x260%201.svg",
      imagealt: "Everyone",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/B%20Logo%201.svg",
      imagealt: "B logo",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/flora.svg",
      imagealt: "Flora",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/genuine-health.svg",
      imagealt: "Genuine Health",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%204.svg",
      imagealt: "Host Defense Mushrooms",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%205.svg",
      imagealt: "Graydon",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%206.svg",
      imagealt: "Aomega Alpha",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/Vector%20(1).svg",
      imagealt: "Megafood",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%207.svg",
      imagealt: "Prairia Naturals",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%208.svg",
      imagealt: "Pure Anada",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%209.svg",
      imagealt: "Renew Life",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%2010.svg",
      imagealt: "Francis",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%2011.svg",
      imagealt: "Sukin",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%2012.svg",
      imagealt: "Toms",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/vega.svg",
      imagealt: "Vega",
    },
    {
      image: "/content/dam/empire/sobeys/assets/logo/image%2013.svg",
      imagealt: "Sisu",
    },
  ],
};

describe("BrandsLogo Component", () => {
  it("renders the heading from description", () => {
    render(<BrandsLogo props={mockProps} />);
  });

  it("renders all brand logos", () => {
    render(<BrandsLogo props={mockProps} />);
    const images = screen.getAllByTestId("mock-image");
    expect(images).toHaveLength(mockProps.logoimages.length);
  });
});
