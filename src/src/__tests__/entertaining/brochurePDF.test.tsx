import { render, screen } from "@testing-library/react";
import BrochurePdf from "@/templates/entertaining/_components/BrochurePdf";
import React from "react";

jest.mock("@/components/Link", () => (props: any) => (
  <a {...props}>{props.children}</a>
));

beforeAll(() => {
  process.env.NEXT_PUBLIC_AEM_PATH_URL = "https://example.com";
});

const mockBrochureData = {
  title: "Fresh Fruit Guide",
  image: "/fruit-banner.jpg",
  link: "/fruit-price-list.pdf",
  linktitle: "View Price List",
  link2: "/fruit-brochure.pdf",
  linktitle2: "View Brochure",
};

describe("BrochurePdf Component", () => {
  it("renders title, image, and both brochure links correctly", () => {
    render(<BrochurePdf props={mockBrochureData} />);

    // Check heading
    expect(
      screen.getByRole("heading", { name: /Fresh Fruit Guide/i })
    ).toBeInTheDocument();

    // Check links
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);

    expect(links[0]).toHaveTextContent("View Price List");
    expect(links[0]).toHaveAttribute(
      "href",
      "https://example.com/fruit-price-list.pdf"
    );

    expect(links[1]).toHaveTextContent("View Brochure");
    expect(links[1]).toHaveAttribute(
      "href",
      "https://example.com/fruit-brochure.pdf"
    );
  });

  it("renders nothing when Brochure is null", () => {
    render(<BrochurePdf props={null} />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
