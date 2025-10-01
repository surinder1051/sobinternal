import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import VideoModal from "@/templates/foodrescue/_components/videoModal";

describe("VideoModal Component", () => {
  const videoUrl = "https://youtu.be/dQw4w9WgXcQ";
  const formattedUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ";
  const mockClose = jest.fn();

  it("renders modal with iframe when videoUrl is provided", () => {
    render(
      <VideoModal
        isModalOpen={true}
        closeModal={mockClose}
        videoUrl={videoUrl}
      />
    );

    const iframe = screen.getByTitle("Video Player") as HTMLIFrameElement;
    expect(iframe).toBeInTheDocument();
    expect(iframe.src).toContain(formattedUrl);
  });

  it("does not render anything if videoUrl is missing", () => {
    const { container } = render(
      <VideoModal isModalOpen={true} closeModal={mockClose} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("calls closeModal when close button is clicked", () => {
    render(
      <VideoModal
        isModalOpen={true}
        closeModal={mockClose}
        videoUrl={videoUrl}
      />
    );

    const closeButton = screen.getByLabelText(/close modal/i);
    fireEvent.click(closeButton);
    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it("does not render if isModalOpen is false", () => {
    const { queryByTitle } = render(
      <VideoModal
        isModalOpen={false}
        closeModal={mockClose}
        videoUrl={videoUrl}
      />
    );
    expect(queryByTitle("Video Player")).not.toBeInTheDocument();
  });
});
