import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BigImagePopup from "@/templates/readyForYou/ReadyForYouSingle/_component/BigImagePopup";

// Mock the Dialog and ImageWrapper
jest.mock("@dxp-feed/ui", () => ({
  Dialog: ({ isOpen, children }: any) =>
    isOpen ? <div data-testid="dialog">{children}</div> : null,
  DialogBody: ({ children }: any) => (
    <div data-testid="dialog-body">{children}</div>
  ),
  DialogHeader: ({ children }: any) => (
    <div data-testid="dialog-header">{children}</div>
  ),
  Button: ({ onClick, children, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
  Text: ({ className }: any) => <span className={className}>X</span>,
}));

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, width, height, alt }: any) => (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      data-testid="popup-image"
    />
  ),
}));

describe("BigImagePopup", () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    Image: "https://example.com/image.jpg",
    imagealt: "Test image",
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders with default size if no imageSize provided", () => {
    render(<BigImagePopup {...defaultProps} />);

    const image = screen.getByTestId("popup-image");
    expect(image).toHaveAttribute("src", defaultProps.Image);
    expect(image).toHaveAttribute("alt", defaultProps.imagealt);
    expect(image).toHaveAttribute("width", "960");
    expect(image).toHaveAttribute("height", "400");
  });

  it("renders with provided imageSize", () => {
    render(
      <BigImagePopup
        {...defaultProps}
        imageSize={{ width: 800, height: 600 }}
      />
    );

    const image = screen.getByTestId("popup-image");
    expect(image).toHaveAttribute("width", "800");
    expect(image).toHaveAttribute("height", "600");
  });

  it("calls onClose when close button is clicked", () => {
    render(<BigImagePopup {...defaultProps} />);
    const closeBtn = screen.getByRole("button", { name: "Close modal" });
    fireEvent.click(closeBtn);
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it("does not render dialog when isOpen is false", () => {
    render(<BigImagePopup {...defaultProps} isOpen={false} />);
    expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
  });

  it("renders dialog header and body correctly", () => {
    render(<BigImagePopup {...defaultProps} />);
    expect(screen.getByTestId("dialog-header")).toBeInTheDocument();
    expect(screen.getByTestId("dialog-body")).toBeInTheDocument();
  });
});
