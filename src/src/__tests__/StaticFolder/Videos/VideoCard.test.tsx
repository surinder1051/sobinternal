/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import VideoCard from "@/templates/videos/_components/videoCard";

const mockOnClick = jest.fn();

const defaultVideo = {
  name: "Sample Video",
  featuredImage: {
    _publishUrl: "https://example.com/video-thumbnail.jpg",
  },
  videourl: "https://example.com/video.mp4",
};

describe("VideoCard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render the video title and thumbnail correctly", () => {
    render(<VideoCard video={defaultVideo} onClick={mockOnClick} videoSlug="sample-slug" />);

    expect(screen.getByRole("heading", { name: /Sample Video/i })).toBeInTheDocument();
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", defaultVideo.featuredImage._publishUrl);
    expect(image).toHaveAttribute("alt", "Sample Video");
  });

  it("should render the play icon when videourl is present", () => {
    const { container } = render(<VideoCard video={defaultVideo} onClick={mockOnClick} videoSlug="sample-slug" />);
  
    const playIcon = container.querySelector(".icon-play");
    expect(playIcon).toBeInTheDocument();
  });
  
  it("should not render the play icon when videourl is missing", () => {
    const videoWithoutUrl = { ...defaultVideo, videourl: "" };
    const { container } = render(<VideoCard video={videoWithoutUrl} onClick={mockOnClick} videoSlug="sample-slug" />);
  
    const playIcon = container.querySelector(".icon-play");
    expect(playIcon).not.toBeInTheDocument();
  });
  

  it("should call onClick with correct videourl when clicked", () => {
    render(<VideoCard video={defaultVideo} onClick={mockOnClick} videoSlug="sample-slug" />);

    fireEvent.click(screen.getByRole("heading", { name: /Sample Video/i }).closest("div")!);

    expect(mockOnClick).toHaveBeenCalledWith("https://example.com/video.mp4");
  });

  it("should not call onClick when videourl is missing", () => {
    const videoWithoutUrl = { ...defaultVideo, videourl: "" };
    render(<VideoCard video={videoWithoutUrl} onClick={mockOnClick} videoSlug="sample-slug" />);

    fireEvent.click(screen.getByRole("heading", { name: /Sample Video/i }).closest("div")!);

    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it("should display default image when featuredImage is missing", () => {
    const videoWithoutImage = { ...defaultVideo, featuredImage: undefined };
    render(<VideoCard video={videoWithoutImage} onClick={mockOnClick} videoSlug="sample-slug" />);
  
    const image = screen.getByRole("img", { name: /Sample Video/i });
    expect(image).toHaveAttribute("src");
  
    // ✅ Check that the src includes the original image path (encoded or not)
    const src = image.getAttribute("src") ?? "";
    expect(decodeURIComponent(src)).toContain("/dummy_image.png");
  });
  
  

  it("should render default title when name is missing", () => {
    const videoWithoutName = { ...defaultVideo, name: "" };
    render(<VideoCard video={videoWithoutName} onClick={mockOnClick} videoSlug="sample-slug" />);

    expect(screen.getByRole("heading", { name: /Unnamed Video/i })).toBeInTheDocument();
  });
});
