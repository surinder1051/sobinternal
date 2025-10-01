import React from "react";
import { render, screen } from "@testing-library/react";
import TimeLineCard from "@/templates/timeline/_components/TimeLineCard";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/utils/constant", () => ({
  AemHost: "https://mock-host.com",
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" {...props} />
));

const mockData = {
  label: null,
  title: "Where It All Began",
  description:
    "<p>In 1929, Safeway opened its doors with a simple promise: to make grocery shopping safer, easier, and more affordable for families.</p>",
  image: null,
  imagealt: null,
  year: null,
  imageVideoType: "image",
};

describe("TimeLineCard", () => {
  it("renders the title and description", () => {
    render(<TimeLineCard data={mockData} />);
    expect(
      screen.getByRole("heading", { name: /where it all began/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/In 1929, Safeway opened its doors/i)
    ).toBeInTheDocument();
  });

 

  it("renders iframe if image is an external URL", () => {
    const dataWithIframe = {
      ...mockData,
      image: "https://www.youtube.com/embed/test",
    };

    render(<TimeLineCard data={dataWithIframe} />);
    const iframe = screen.getByTitle("dasnfklsdj");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "https://www.youtube.com/embed/test");
  });

  it("does not render iframe if image is a local path", () => {
    const dataWithImage = {
      ...mockData,
      image: "/content/dam/test-image.jpg",
    };

    render(<TimeLineCard data={dataWithImage} />);
    expect(screen.queryByTitle("dasnfklsdj")).not.toBeInTheDocument();
    expect(screen.getByTestId("image-wrapper")).toHaveAttribute(
      "src",
      "https://mock-host.com/content/dam/test-image.jpg"
    );
  });

  it("renders year if provided", () => {
    const dataWithYear = {
      ...mockData,
      year: "1929",
    };

    render(<TimeLineCard data={dataWithYear} />);
    expect(screen.getByText("1929")).toBeInTheDocument();
  });

  it("does not render year span if year is not provided", () => {
    render(<TimeLineCard data={mockData} />);
    expect(screen.queryByText(/^\d{4}$/)).not.toBeInTheDocument();
  });
});
