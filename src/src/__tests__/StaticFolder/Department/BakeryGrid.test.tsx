import { render, screen } from "@testing-library/react";
import BakeryGrid from "@/templates/bakery/_components/BakeryGrid";

const mockData = {
  multicards: [
    {
      heading: "Entertaining Platters",
      image: "/content/dam/empire/safeway/assets/bake-shop/fruit-danishes.jpg",
      imagealt: "Entertaining Platters Image",
      subLinks: [
        {
          linkTitle: "Learn More",
          link: "/entertaining-platters",
          target: "_self",
          linkType: "themeBtn",
        },
      ],
    },
    {
      heading: "Download our Mobile App",
      image:
        "/content/dam/empire/safeway/assets/bake-shop/best-thing-since-sliced-bread.jpg",
      imagealt: "Mobile App Image",
      subLinks: [
        {
          linkTitle: "Learn More",
          link: "/mobile-app",
          target: "_blank",
          linkType: "themeBtn",
        },
      ],
    },
    {
      heading: "Check Out this Week's Flyer",
      image: "/content/dam/empire/safeway/assets/bake-shop/cookies.jpg",
      imagealt: "Flyer Image",
      subLinks: [
        {
          linkTitle: "Learn More",
          link: null,
          target: null,
          linkType: "outline",
        },
      ],
    },
  ],
};

describe("BakeryGrid Component", () => {
  it("renders correct number of cards", () => {
    render(<BakeryGrid props={mockData} />);

    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings).toHaveLength(3);
  });

  it("renders witout image alt", () => {
    const mockData = {
      multicards: [
        {
          heading: "Entertaining Platters",
          image:
            "/content/dam/empire/safeway/assets/bake-shop/fruit-danishes.jpg",
          imagealt: null,
          subLinks: [
            {
              linkTitle: "Learn More",
              link: "/entertaining-platters",
              target: "_self",
              linkType: "themeBtn",
            },
          ],
        },
      ],
    };
    render(<BakeryGrid props={mockData} />);
  });

//   it("renders CTA buttons with linkType themeBtn", () => {
//     const mockData = {
//       multicards: [
//         {
//           heading: "Entertaining Platters",
//           image:
//             "/content/dam/empire/safeway/assets/bake-shop/fruit-danishes.jpg",
//           imagealt: null,
//           subLinks: [
//             {
//               linkTitle: "Learn More",
//               link: "/entertaining-platters",
//               target: "_self",
//               linkType: "themeBtn",
//             },
//           ],
//         },
//       ],
//     };
//     render(<BakeryGrid props={mockData} />);
//   });

  it("renders headings correctly", () => {
    render(<BakeryGrid props={mockData} />);

    expect(screen.getByText("Entertaining Platters")).toBeInTheDocument();
    expect(screen.getByText("Download our Mobile App")).toBeInTheDocument();
    expect(screen.getByText("Check Out this Week's Flyer")).toBeInTheDocument();
  });

  it("renders CTA buttons with correct text", () => {
    render(<BakeryGrid props={mockData} />);

    const buttons = screen.getAllByRole("link", { name: "Learn More" });
    expect(buttons).toHaveLength(3);
    buttons.forEach((btn) => {
      expect(btn).toHaveAttribute("href");
      // expect(btn).toHaveClass("bg-brandPrimary");
    });
  });

  //   it("renders images with correct alt text", () => {
  //     render(<BakeryGrid props={mockData} />);

  //     expect(screen.getByAltText("Entertaining Platters")).toBeInTheDocument();
  //     expect(screen.getByAltText("Download our Mobile App")).toBeInTheDocument();
  //     expect(screen.getByAltText("Check Out this Week's Flyer")).toBeInTheDocument();
  //   });

  //   it("renders images with full URLs", () => {
  //     render(<BakeryGrid props={mockData} />);
  //     // const image = screen.getByAltText("Entertaining Platters") as HTMLImageElement;
  //     // expect(image.src).toContain(AemHost + mockData.multicards[0].image);
  //   });
});
