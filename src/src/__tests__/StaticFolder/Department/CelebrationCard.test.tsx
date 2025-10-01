import { render, screen } from "@testing-library/react";
import CelebrationCard from "@/templates/bakery/_components/CelebrationCard";

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('log')) return;
   });
});

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: () => "/mocked/responsive-image.jpg",
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ unoptimized, ...props }: any) => <img {...props} />,
}));

const mockProps = {
  layout: "rightimage",
  title: "View our custom cake categories",
  contentBgImage: "/mocked/background.jpg",
  image: "/mocked/desktop.jpg",
  tabletimage: "/mocked/tablet.jpg",
  mobileimage: "/mocked/mobile.jpg",
  imagealt: "View our custom cake categories",
  linktitle: "Learn More",
  link: "https://www.safeway.ca/docs/CelebrationCake-Binder-August-2024.pdf",
  linkType: "plain",
  linktarget: "_blank",
  linkAreaLabel: "Learn More",
  columntype: "aemCol-6-6",
};

describe("CelebrationCard Component", () => {
  it("renders the title", () => {
    render(<CelebrationCard props={mockProps} />);
    expect(
      screen.getByRole("heading", { name: /view our custom cake categories/i })
    ).toBeInTheDocument();
  });

  it("handles missing description gracefully", () => {
    const { queryByText } = render(
      <CelebrationCard props={{ ...mockProps, description: null }} />
    );
    expect(
      queryByText(/Once you’ve enjoyed our Bake Shop/i)
    ).not.toBeInTheDocument();
  });

  it("renders layout left and link target null", () => {
    const mockprops = {
      ...mockProps,
      layout: "leftimage",
      linktarget: null,
      contentBgImage: null,
      link: null,
    };

    render(<CelebrationCard props={mockprops} />);
  });
});
