import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AnimatedQuantityButton from "@/components/QuantityButton"; // adjust path
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";

// Mock useAppSelector
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppSelector: jest.fn(),
}));

const mockUseAppSelector = reduxHooks.useAppSelector as jest.Mock;

describe("AnimatedQuantityButton", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAppSelector.mockImplementation((cb) =>
      cb({
        gigyaslice: { loggedIn: true, uid: "123" },
        getProductDetailsDataSlice: { productDetail: {} },
      })
    );
  });

  it("renders 'Add To List' button when quantity is 0 and addListBtn is true", () => {
    render(<AnimatedQuantityButton addListBtn productQuantity={0} />);
    expect(screen.getByRole("button", { name: /add to list/i })).toBeInTheDocument();
  });

  it("renders quantity controls when quantity > 0", () => {
    render(<AnimatedQuantityButton productQuantity={2} />);
    expect(screen.getByLabelText(/product quantity controls/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/increment quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/decrement quantity/i)).toBeInTheDocument();
  });

  it("increments quantity on click", () => {
    const onQuantityChange = jest.fn();
    render(<AnimatedQuantityButton productQuantity={1} onQuantityChange={onQuantityChange} />);
    fireEvent.click(screen.getByLabelText(/increment quantity/i));
    expect(onQuantityChange).toHaveBeenCalledWith(2);
  });

  it("decrements quantity on click", () => {
    const onQuantityChange = jest.fn();
    render(<AnimatedQuantityButton productQuantity={2} onQuantityChange={onQuantityChange} />);
    fireEvent.click(screen.getByLabelText(/decrement quantity/i));
    expect(onQuantityChange).toHaveBeenCalledWith(1);
  });

  it("calls clickCallbackHandler with correct quantity", () => {
    const clickCallbackHandler = jest.fn();
    render(
      <AnimatedQuantityButton
        productQuantity={2}
        clickCallbackHandler={clickCallbackHandler}
      />
    );
    fireEvent.click(screen.getByLabelText(/increment quantity/i));
    expect(clickCallbackHandler).toHaveBeenCalledWith(3);
  });

  it("does not increment beyond maxQuantity", () => {
    const onQuantityChange = jest.fn();
    render(<AnimatedQuantityButton productQuantity={99} maxQuantity={99} onQuantityChange={onQuantityChange} />);
    fireEvent.click(screen.getByLabelText(/increment quantity/i));
    expect(onQuantityChange).not.toHaveBeenCalled();
  });

  it("renders delete icon when quantity is 1", () => {
    render(<AnimatedQuantityButton productQuantity={1} />);
    expect(screen.getByLabelText(/remove item/i)).toBeInTheDocument();
  });

  it("calls onDeleteBtnClick when quantity is 1 and clicked", () => {
    const onDeleteBtnClick = jest.fn();
    render(<AnimatedQuantityButton productQuantity={1} onDeleteBtnClick={onDeleteBtnClick} />);
    fireEvent.click(screen.getByLabelText(/remove item/i));
    expect(onDeleteBtnClick).toHaveBeenCalled();
  });

  it("prevents decrement if disabledDelete is true and quantity is 1", () => {
    const onQuantityChange = jest.fn();
    render(
      <AnimatedQuantityButton
        productQuantity={1}
        disabledDelete
        onQuantityChange={onQuantityChange}
      />
    );
    fireEvent.click(screen.getByLabelText(/remove item/i));
    expect(onQuantityChange).not.toHaveBeenCalled();
  });

  it("respects isIncrementDisabled and prevents increment functionality", () => {
    const onQuantityChange = jest.fn();
    render(
      <AnimatedQuantityButton 
        productQuantity={2} 
        isIncrementDisabled 
        onQuantityChange={onQuantityChange}
      />
    );
    
    // Click the increment button - it should not call onQuantityChange
    fireEvent.click(screen.getByLabelText(/increment quantity/i));
    expect(onQuantityChange).not.toHaveBeenCalled();
  });

  it("respects isDecrementDisabled and prevents decrement functionality", () => {
    const onQuantityChange = jest.fn();
    render(
      <AnimatedQuantityButton 
        productQuantity={2} 
        isDecrementDisabled 
        onQuantityChange={onQuantityChange}
      />
    );
    
    // Click the decrement button - it should not call onQuantityChange
    fireEvent.click(screen.getByLabelText(/decrement quantity/i));
    expect(onQuantityChange).not.toHaveBeenCalled();
  });

  it("renders with fullView class when isFullView is true and quantity > 0", () => {
    const { container } = render(<AnimatedQuantityButton isFullView productQuantity={2} />);
    expect(container.querySelector(".fullView")).toBeInTheDocument();
  });

  it("renders fallback default button when quantity is 0 and not full view", () => {
    render(<AnimatedQuantityButton productQuantity={0} addListBtn />);
    expect(screen.getByRole("button", { name: /add to list/i })).toBeInTheDocument();
  });

  it("handles keyboard event for increment (Enter)", () => {
    const onQuantityChange = jest.fn();
    render(<AnimatedQuantityButton productQuantity={1} onQuantityChange={onQuantityChange} />);
    fireEvent.keyDown(screen.getByLabelText(/increment quantity/i), { key: "Enter" });
    expect(onQuantityChange).toHaveBeenCalledWith(2);
  });

  it("handles keyboard event for decrement (Space)", () => {
    const onQuantityChange = jest.fn();
    render(<AnimatedQuantityButton productQuantity={2} onQuantityChange={onQuantityChange} />);
    fireEvent.keyDown(screen.getByLabelText(/decrement quantity/i), { key: " " });
    expect(onQuantityChange).toHaveBeenCalledWith(1);
  });

  it("does nothing for irrelevant keyboard keys", () => {
    const onQuantityChange = jest.fn();
    render(<AnimatedQuantityButton productQuantity={2} onQuantityChange={onQuantityChange} />);
    fireEvent.keyDown(screen.getByLabelText(/increment quantity/i), { key: "Escape" });
    expect(onQuantityChange).not.toHaveBeenCalled();
  });

  it("prevents decrement functionality when disabledDelete is true and quantity is 1", () => {
    const onQuantityChange = jest.fn();
    const onDeleteBtnClick = jest.fn();
    
    render(
      <AnimatedQuantityButton
        productQuantity={1}
        disabledDelete
        onQuantityChange={onQuantityChange}
        onDeleteBtnClick={onDeleteBtnClick}
      />
    );
    
    // Click should not trigger quantity change or delete callback
    fireEvent.click(screen.getByLabelText(/remove item/i));
    expect(onQuantityChange).not.toHaveBeenCalled();
    expect(onDeleteBtnClick).not.toHaveBeenCalled();
  });

  it("displays correct quantity and animation", () => {
    const { container } = render(<AnimatedQuantityButton productQuantity={3} />);
    expect(container.querySelector(".animate-slide-up")).toBeInTheDocument();
  });

  it("calls clickCallbackHandler in shopPopUp mode", () => {
    const clickCallbackHandler = jest.fn();
    render(
      <AnimatedQuantityButton
        productQuantity={2}
        shopPopUp
        clickCallbackHandler={clickCallbackHandler}
      />
    );
    fireEvent.click(screen.getByLabelText(/increment quantity/i));
    expect(clickCallbackHandler).toHaveBeenCalledWith(2);
  });

  it("updates internal state when productQuantity changes", () => {
    const { rerender } = render(<AnimatedQuantityButton productQuantity={1} />);
    rerender(<AnimatedQuantityButton productQuantity={5} />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });
  it("blurs button on mouse leave", () => {
    render(<AnimatedQuantityButton productQuantity={1} />);
    const incrementBtn = screen.getByLabelText(/increment quantity/i);
    fireEvent.mouseLeave(incrementBtn);
    expect(incrementBtn).not.toHaveFocus();
  });
});
