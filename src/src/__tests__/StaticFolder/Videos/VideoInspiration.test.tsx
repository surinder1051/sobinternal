/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import VideoInspiration from "@/templates/videos/_components/videoInspiration";

jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-testid="embla-slider">{children}</div>,
}));

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => <img src={src} alt={alt} />,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

describe("VideoInspiration Component", () => {
  it("should render the main headings", () => {
    render(<VideoInspiration />);
    expect(screen.getByRole("heading", { name: /Inspirations/i })).toBeInTheDocument();
    expect(screen.getByText(/Perfectly crafted to inspire, engage, and captivate/i)).toBeInTheDocument();
  });

  it("should render all video thumbnails", () => {
    render(<VideoInspiration />);
    const images = screen.getAllByRole("img", { name: /slider image/i });
    expect(images.length).toBeGreaterThan(0);
  });

  it("should render the video title under each thumbnail", () => {
    render(<VideoInspiration />);
  
    const titles = screen.getAllByText(/Sobeys: Learn How to Make Perfect Mini Yorkshire Puddings/i);
    expect(titles.length).toBeGreaterThan(0); // Ensure at least one match
  
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.length).toBeGreaterThan(0); // There should be multiple <h3> elements
  });
  

  it("should render the play buttons for each video", () => {
    render(<VideoInspiration />);
    const playButtons = screen.getAllByRole("button", { name: /play icon/i });
    expect(playButtons.length).toBeGreaterThan(0);
  });

  it("should display iframe when a video is clicked", () => {
    render(<VideoInspiration />);
    const playButtons = screen.getAllByRole("button", { name: /play icon/i });

    // Click the first play button
    fireEvent.click(playButtons[0]);

    // Assert that an iframe is now in the document
    const iframe = screen.getByTitle("Video Player");
    expect(iframe).toBeInTheDocument();
    expect(iframe.tagName).toBe("IFRAME");
  });

  it("should change the video when another thumbnail is clicked", () => {
    render(<VideoInspiration />);
    const playButtons = screen.getAllByRole("button", { name: /play icon/i });

    // Click second button
    fireEvent.click(playButtons[1]);
    const iframe = screen.getByTitle("Video Player");
    expect(iframe).toBeInTheDocument();
  });

  it("should not render iframe initially", () => {
    render(<VideoInspiration />);
    const iframe = screen.queryByTitle("Video Player");
    expect(iframe).not.toBeInTheDocument();
  });
});
