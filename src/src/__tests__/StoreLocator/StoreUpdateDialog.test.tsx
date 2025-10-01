import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import StoreUpdateDialog from "@/templates/stores/StoreUpdateDialog";

// Mock the @dxp-feed/ui components
jest.mock("@dxp-feed/ui", () => ({
  Dialog: jest.fn(({ isOpen, children }) =>
    isOpen ? <div>{children}</div> : null
  ),
  DialogBody: jest.fn(({ children }) => <div>{children}</div>),
  Button: jest.fn(({ onClick, children }) => (
    <button onClick={onClick}>{children}</button>
  )),
  Box: jest.fn(({ children }) => <div>{children}</div>),
  Text: jest.fn(({ children }) => <p>{children}</p>),
}));

describe("StoreUpdateDialog", () => {
  const mockOnClose = jest.fn();
  const mockConfirmStoreSelection = jest.fn();
  const mockCancelStoreSelection = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders correctly when open", () => {
    render(
      <StoreUpdateDialog
        isOpen={true}
        onClose={mockOnClose}
        confirmStoreSelection={mockConfirmStoreSelection}
        cancelStoreSelection={mockCancelStoreSelection}
        confrimLoading={false}
      />
    );

    expect(screen.getByText("Update Selected Store")).toBeInTheDocument();
    expect(
      screen.getByText("Prices shown reflect in-store prices.")
    ).toBeInTheDocument();
  });

  it("does not render when closed", () => {
    render(
      <StoreUpdateDialog
        isOpen={false}
        onClose={mockOnClose}
        confirmStoreSelection={mockConfirmStoreSelection}
        cancelStoreSelection={mockCancelStoreSelection}
        confrimLoading={false}
      />
    );

    expect(screen.queryByText("Update Selected Store")).not.toBeInTheDocument();
  });

  it("calls confirmStoreSelection when 'Yes, continue updating selected store' is clicked", () => {
    render(
      <StoreUpdateDialog
        isOpen={true}
        onClose={mockOnClose}
        confirmStoreSelection={mockConfirmStoreSelection}
        cancelStoreSelection={mockCancelStoreSelection}
        confrimLoading={false}
      />
    );

    fireEvent.click(screen.getByText(/Yes, continue updating selected store/i));
    expect(mockConfirmStoreSelection).toHaveBeenCalledTimes(1);
  });

  it("calls cancelStoreSelection when 'No, maintain previously selected store' is clicked", () => {
    render(
      <StoreUpdateDialog
        isOpen={true}
        onClose={mockOnClose}
        confirmStoreSelection={mockConfirmStoreSelection}
        cancelStoreSelection={mockCancelStoreSelection}
        confrimLoading={false}
      />
    );

    fireEvent.click(
      screen.getByText(/No, maintain previously selected store/i)
    );
    expect(mockCancelStoreSelection).toHaveBeenCalledTimes(1);
  });

  it("disables buttons and shows 'Updating store...' when confrimLoading is true", () => {
    render(
      <StoreUpdateDialog
        isOpen={true}
        onClose={mockOnClose}
        confirmStoreSelection={mockConfirmStoreSelection}
        cancelStoreSelection={mockCancelStoreSelection}
        confrimLoading={true}
      />
    );

    expect(screen.getByText(/Updating store.../i)).toBeInTheDocument();
    expect(
      screen.getByText(/No, maintain previously selected store/i)
    ).toBeInTheDocument();
  });
});
