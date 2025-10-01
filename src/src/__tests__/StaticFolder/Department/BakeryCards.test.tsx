import { render, screen } from "@testing-library/react";
import BakeryCards from "@/templates/bakery/_components/BakeryCards"; 

const mockProps = {
  multicards: [
    {
      heading: "Fruit Danishes",
      description:
        "<p>Flakey pastry and a yummy fruit center. With so many fillings to try, you can't go wrong with our baked-in-store mini Danishes.</p>",
      image: "/content/dam/empire/safeway/assets/bake-shop/fruit-danishes.jpg",
      imagealt: null,
    },
    {
      heading: "Best Thing Since Sliced Bread",
      description:
        "<p>Our selection of bakery breads are baked fresh daily in-store and ready for your sandwiches, Sunday morning French toast, or soaking up that pasta sauce.</p>",
      image:
        "/content/dam/empire/safeway/assets/bake-shop/best-thing-since-sliced-bread.jpg",
      imagealt: null,
    },
    {
      heading: "Cookies",
      description:
        "<p>What's better than freshly baked chocolate chip cookies? Come and check out all the varieties we have on offer.</p>",
      image: "/content/dam/empire/safeway/assets/bake-shop/cookies.jpg",
      imagealt: null,
    },
  ],
  columntype: "aemCol-all-4",
  bordertype: "border",
  textColor: "text-black",
  ":type": "empire-shared/components/multibscards",
};

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img {...props} />
));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@/utils/constant", () => ({
  AemHost: "https://sobeys.com/",
}));

describe("BakeryCards Component", () => {
  it("renders all bakery cards with correct content", () => {
    render(<BakeryCards props={mockProps} />);
    const cards = screen.getAllByRole("img");
    expect(cards.length).toBe(3);

    expect(cards[0]).toHaveAttribute(
      "src",
      "https://sobeys.com/" + mockProps.multicards[0].image
    );
    expect(cards[0]).toHaveAttribute("alt", mockProps.multicards[0].heading);

    // Check headings
    expect(screen.getByText("Fruit Danishes")).toBeInTheDocument();
    expect(
      screen.getByText("Best Thing Since Sliced Bread")
    ).toBeInTheDocument();
    expect(screen.getByText("Cookies")).toBeInTheDocument();

    // Check HTML description text
    expect(
      screen.getByText(/Flakey pastry and a yummy fruit center/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Our selection of bakery breads are baked fresh/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/What's better than freshly baked chocolate chip cookies/i)
    ).toBeInTheDocument();
  });

   it("renders all bakery cards with image alt", () => {

const mockProps = {
  multicards: [
    {
      heading: "Fruit Danishes",
      description:
        "<p>Flakey pastry and a yummy fruit center. With so many fillings to try, you can't go wrong with our baked-in-store mini Danishes.</p>",
      image: "/content/dam/empire/safeway/assets/bake-shop/fruit-danishes.jpg",
      imagealt: "Fruit Pastry",
    }
  ],
  columntype: "aemCol-all-4",
  bordertype: "border",
  textColor: "text-black",
  ":type": "empire-shared/components/multibscards",
};

    render(<BakeryCards props={mockProps} />);
    const cards = screen.getAllByRole("img");
    expect(cards.length).toBe(1);

    expect(cards[0]).toHaveAttribute(
      "src",
      "https://sobeys.com/" + mockProps.multicards[0].image
    );
    expect(cards[0]).toHaveAttribute("alt", mockProps.multicards[0].imagealt);
    expect(screen.getByText("Fruit Danishes")).toBeInTheDocument();
  });
});
