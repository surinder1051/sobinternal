import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SteakHouseVideo from "@/templates/sterlingSilver/_components/SteakHouseVideo";

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} className={props.className} />
));

const mockProps = {
  videoThumbnail:
    "/content/dam/empire/safeway/assets/sterling-silver/Steakhouse-quality.jpg",
  heading: "Steakhouse quality enjoyed at home.",
  imagealt: "Steakhouse quality enjoyed at home.",
  videourl:
    "https://player.vimeo.com/video/562628283?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1",
  themeBgColor: "#F4F4F4",
  ":type": "empire-shared/components/singlevideo",
};

describe("SteakHouseVideo Component", () => {
  it("renders heading and video thumbnail", () => {
    render(<SteakHouseVideo props={mockProps} />);

    expect(
      screen.getByRole("heading", { name: mockProps.heading })
    ).toBeInTheDocument();
    expect(screen.getByAltText(mockProps.imagealt)).toBeInTheDocument();
    expect(screen.queryByTitle("Video 1")).not.toBeInTheDocument();
  });

  it("plays video when thumbnail is clicked", () => {
    render(<SteakHouseVideo props={mockProps} />);

    const playButton = screen.getByRole("button", {
      name: "click to play video",
    });
    expect(playButton).toBeInTheDocument();

    fireEvent.click(playButton);

    expect(screen.getByTitle("Video 1")).toBeInTheDocument();
  });
  it("renders image with empty alt text when imagealt is not provided", () => {
    const incompleteProps = {
      ...mockProps,
      imagealt: undefined, // Deliberately remove alt text
    };

    render(<SteakHouseVideo props={incompleteProps} />);

    const image = screen.getByAltText("");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("alt", "");
  });
});
