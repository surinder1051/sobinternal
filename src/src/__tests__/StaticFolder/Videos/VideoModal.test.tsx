/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import VideoModal from "@/templates/videos/_components/videoModal";

describe("VideoModal Component", () => {
  const mockCloseModal = jest.fn();

  const defaultProps = {
    isModalOpen: true,
    closeModal: mockCloseModal,
    videoUrl: "https://youtu.be/testVideo123",
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should render the modal when isModalOpen is true", () => {
    render(<VideoModal {...defaultProps} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("should call closeModal when close button is clicked", () => {
    render(<VideoModal {...defaultProps} />);

    const closeButton = screen.getByRole("button", { name: /close modal/i });
    fireEvent.click(closeButton);

    expect(mockCloseModal).toHaveBeenCalledTimes(1);
  });

  it("should render iframe with correct video URL", () => {
    render(<VideoModal {...defaultProps} />);

    const iframe = screen.getByTitle("Video Player") as HTMLIFrameElement;
    expect(iframe).toBeInTheDocument();
    expect(iframe.src).toContain("www.youtube.com/embed/testVideo123");
  });

  it("should not render iframe when videoUrl is missing", () => {
    render(<VideoModal isModalOpen={true} closeModal={mockCloseModal} />);
    expect(screen.queryByTitle("Video Player")).not.toBeInTheDocument();
  });

  it("should not render anything when isModalOpen is false", () => {
    render(<VideoModal {...defaultProps} isModalOpen={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
