import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import VideoModal from "@/templates/localSupplier/_components/videoModal";

describe("VideoModal Component", () => {
  const mockClose = jest.fn();
  const youtubeShortUrl = "https://youtu.be/dQw4w9WgXcQ";

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should render the modal when isModalOpen is true", () => {
    render(
      <VideoModal
        isModalOpen={true}
        closeModal={mockClose}
        videoUrl={youtubeShortUrl}
      />
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("should not render the modal when isModalOpen is false", () => {
    const { queryByRole } = render(
      <VideoModal
        isModalOpen={false}
        closeModal={mockClose}
        videoUrl={youtubeShortUrl}
      />
    );
    expect(queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("should render iframe with transformed YouTube embed URL", () => {
    render(
      <VideoModal
        isModalOpen={true}
        closeModal={mockClose}
        videoUrl={youtubeShortUrl}
      />
    );

    const iframe = screen.getByTitle("Video Player") as HTMLIFrameElement;
    expect(iframe).toBeInTheDocument();
    expect(iframe.src).toContain("www.youtube.com/embed/dQw4w9WgXcQ");
  });

  it("should not render iframe if videoUrl is not provided", () => {
    render(<VideoModal isModalOpen={true} closeModal={mockClose} />);
    expect(screen.queryByTitle("Video Player")).not.toBeInTheDocument();
  });

  it("should call closeModal when close button is clicked", () => {
    render(
      <VideoModal
        isModalOpen={true}
        closeModal={mockClose}
        videoUrl={youtubeShortUrl}
      />
    );
    const closeButton = screen.getByRole("button", { name: /close modal/i });
    fireEvent.click(closeButton);
    expect(mockClose).toHaveBeenCalledTimes(1);
  });
});
