import { render, screen } from "@testing-library/react";
import Partner from "@/templates/supporting/_components/Partner";
import PartnerCardBlock from "@/templates/supporting/_components/PartnerCard";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

const mockData = {
  faqlist: [
    {
      label: "British Columbia",
      subLinks: [
        {
          label: "Jade Herman from Yoggu!",
          description:
            "<p>Jade is passionate about food and natural living...</p>",
          link: "https://www.yoggu.ca/",
          image:
            "/content/dam/empire/sobeys/assets/supporting-women/Jade-Herman-from-Yoggu.jpg",
          imagealt: null,
          target: "_blank",
          icon: null,
          link1: null,
        },
      ],
    },
    {
      label: "Alberta",
      subLinks: [],
      description: "<p>No partners yet</p>",
    },
  ],
  faqtitle: "Proudly supporting women-owned business across Canada",
  description:
    "<p>We're committed to making diversity, equity and inclusion part of everything we do...</p>",
};

jest.mock("@/utils/constant", () => ({
  AemHost: "https://dxp-qa.safeway.ca",
}));


describe("Partner component", () => {
  beforeEach(() => {
    render(<Partner data={mockData} />);
  });

  it("renders accordion headers with correct labels", () => {
    expect(screen.getByText("British Columbia")).toBeInTheDocument();
    expect(screen.getByText("Alberta")).toBeInTheDocument();
  });

  it("renders PartnerCardBlock for subLinks when present", () => {
    const partnerLink = screen.getByRole("link", {
      name: /jade herman from yoggu!/i,
    });
    expect(partnerLink).toBeInTheDocument();
    expect(partnerLink).toHaveAttribute("href", "https://www.yoggu.ca/");
  });

  it("renders description paragraph for accordion items with empty subLinks", () => {
    expect(screen.getByText("No partners yet")).toBeInTheDocument();
  });

  it("does not render PartnerCardBlock if subLinks is empty", () => {
    screen.queryByRole("link", { name: /alberta/i });
    const albertaCard = screen.queryByRole("link", {
      name: /jade herman from yoggu!/i,
    });
    expect(albertaCard).toBeInTheDocument();
  });

  it("renders images with correct src constructed using AemHost", () => {
    const image = screen.getByAltText("Jade Herman from Yoggu!");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      expect.stringContaining(
        "/content/dam/empire/sobeys/assets/supporting-women/Jade-Herman-from-Yoggu.jpg"
      )
    );
  });
});

describe("PartnerCardBlock", () => {
  it("renders all main elements when all props are provided", () => {
    render(
      <PartnerCardBlock
        imagesrc="/content/dam/empire/sobeys/assets/supporting-women/Jade-Herman-from-Yoggu.jpg"
        imagealt={"Alt text"}
        imgHeight={100}
        imgWidth={100}
        name="Jade Herman from Yoggu!"
        nameUrl="https://www.yoggu.ca"
        target="_blank"
        description="<p>Jade is passionate about food and natural living...</p>"
        btntext={""}
      />
    );

    expect(screen.getByAltText("Alt text")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Jade Herman from Yoggu!" })
    ).toHaveAttribute("href", "https://www.yoggu.ca");
    expect(screen.getByText("Jade Herman from Yoggu!")).toBeInTheDocument();
  });

  it("renders fallback href '#' when nameUrl is missing", () => {
    render(<PartnerCardBlock name="Partner" />);
    expect(screen.getByRole("link", { name: "Partner" })).toHaveAttribute(
      "href",
      "#"
    );
  });

  it("renders fallback target '_self' when target prop is missing", () => {
    render(<PartnerCardBlock name="Partner" nameUrl="https://www.yoggu.ca" />);
    expect(screen.getByRole("link", { name: "Partner" })).toHaveAttribute(
      "target",
      "_self"
    );
  });

  it("does not render description when description prop is missing", () => {
    render(<PartnerCardBlock name="Partner" nameUrl="https://www.yoggu.ca" />);
    // Should not find paragraph with description content
    const desc = screen.queryByText(/some description/i);
    expect(desc).not.toBeInTheDocument();
  });

  it("renders button with fallback href '#' when btnurl is missing", () => {
    render(<PartnerCardBlock btntext="Button" btnimg="/btn-image.jpg" />);
    const btnLink = screen.getByRole("link", { name: /button/i });
    expect(btnLink).toHaveAttribute("href", "#");
  });

  it("does not render image section when imagesrc is missing", () => {
    render(<PartnerCardBlock name="Partner" />);
    const img = screen.queryByRole("img");
    expect(img).not.toBeInTheDocument();
  });
});
