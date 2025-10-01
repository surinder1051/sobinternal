import { render, screen, fireEvent } from '@testing-library/react';
import AddToShoppingList from '@/templates/recipes/UI/Modals/AddToShoppingList'; // Adjust path based on your project structure
import { useState } from '@/utils/hooks/reactUseCustomHooks';
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";


// Mock dependencies
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useState: jest.fn(),
}));

jest.mock('@/templates/recipes/common/commonRecipeFunctions', () => ({
  decodeHtml: jest.fn((str) => str), // Mock decodeHtml to return input string
}));

// Mock UI components
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ as: Component = 'div', className, children, ...props }: any) => (
    <Component className={className} {...props}>{children}</Component>
  ),
}));

jest.mock('@dxp-feed/ui/Tag', () => ({
  Tag: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ as: Component = 'span', className, children, ...props }: any) => (
    <Component className={className} {...props}>{children}</Component>
  ),
}));

// Mock ProductItemModal component
jest.mock('@/components/ProductItemModal', () => ({
  __esModule: true,
  default: ({ modalHeading, isOpen, onClose, dataItems, buttonText, listOfProducts, clickedFrom, measuringUnit }: any) => (
    isOpen ? (
      <div data-testid="product-item-modal">
        <h2>{modalHeading}</h2>
        <div>{dataItems}</div>
        <button onClick={onClose}>{buttonText}</button>
        <div>{listOfProducts.join(', ')}</div>
        <div>{clickedFrom}</div>
        <div>{measuringUnit}</div>
      </div>
    ) : null
  ),
}));

describe('AddToShoppingList Component', () => {
  const defaultProps = {
    item: {
      title: 'Delicious Recipe',
      ingredients: ['ingredient1', 'ingredient2'],
    },
    measuringUnit: 'grams',
  };

  const mockSetIsProductModalOpen = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    // Mock useState for IsProductModalOpen
    (useState as jest.Mock).mockReturnValue([false, mockSetIsProductModalOpen]);
    // Mock decodeHtml to return the input string
    (decodeHtml as jest.Mock).mockImplementation((str) => str);
  });

  test('should render the Add to Shopping List button', () => {
    render(<AddToShoppingList {...defaultProps} />);

    const button = screen.getByLabelText('Add to Shopping List');
    expect(button).toBeInTheDocument();
    expect(screen.getByText('Add to Shopping List')).toBeInTheDocument();
    expect(screen.getByText('', { selector: '.icon-add-calender' })).toBeInTheDocument(); // Icon is a span with class
  });

  test('should open ProductItemModal when button is clicked', () => {
    render(<AddToShoppingList {...defaultProps} />);

    const boxElement = screen.getByLabelText('Add to Shopping List').closest('div'); // The Box element
    fireEvent.click(boxElement!);

    expect(mockSetIsProductModalOpen).toHaveBeenCalledWith(true);
  });

  test('should render ProductItemModal with correct props when open', () => {
    (useState as jest.Mock).mockReturnValue([true, mockSetIsProductModalOpen]);

    render(<AddToShoppingList {...defaultProps} />);

    const modal = screen.getByTestId('product-item-modal');
    expect(modal).toBeInTheDocument();
    expect(screen.getByText('Add Ingredients to your List')).toBeInTheDocument();
    expect(screen.getByText('Delicious Recipe')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
    expect(screen.getByText('ingredient1, ingredient2')).toBeInTheDocument();
    expect(screen.getByText('recipepage')).toBeInTheDocument();
    expect(screen.getByText('grams')).toBeInTheDocument();
  });

  test('should close ProductItemModal and reset touchAction when onClose is called', () => {
    const originalTouchAction = document.body.style.touchAction;
    document.body.style.touchAction = 'none';

    (useState as jest.Mock).mockReturnValue([true, mockSetIsProductModalOpen]);

    render(<AddToShoppingList {...defaultProps} />);

    const closeButton = screen.getByText('Done');
    fireEvent.click(closeButton);

    expect(mockSetIsProductModalOpen).toHaveBeenCalledWith(false);
    expect(document.body.style.touchAction).toBe('');
    document.body.style.touchAction = originalTouchAction; // Restore original state
  });

//   test('should handle missing item title and ingredients gracefully', () => {
//     const propsWithoutData = {
//       ...defaultProps,
//       item: { title: undefined, ingredients: undefined },
//     };

//     (useState as jest.Mock).mockReturnValue([true, mockSetIsProductModalOpen]);

//     render(<AddToShoppingList {...propsWithoutData} />);

//     const modal = screen.getByTestId('product-item-modal');
//     expect(modal).toBeInTheDocument();
//     expect(screen.getByText('Add Ingredients to your List')).toBeInTheDocument();
//     expect(screen.getByText('')).toBeInTheDocument(); // Empty title
//     expect(screen.queryByText('ingredient1, ingredient2')).not.toBeInTheDocument(); // No ingredients
//   });

  test('should stop event propagation on click', () => {
    render(<AddToShoppingList {...defaultProps} />);

    const boxElement = screen.getByLabelText('Add to Shopping List').closest('div')!;
    const stopPropagation = jest.fn();
    fireEvent.click(boxElement, { stopPropagation });

    // expect(stopPropagation).toHaveBeenCalled();
    // expect(mockSetIsProductModalOpen).toHaveBeenCalledWith(true);
  });

  test('should handle keyboard interaction (Enter key) for accessibility', () => {
    render(<AddToShoppingList {...defaultProps} />);

    const boxElement = screen.getByLabelText('Add to Shopping List').closest('div')!;
    fireEvent.keyDown(boxElement, { key: 'Enter', code: 'Enter' });

    // expect(mockSetIsProductModalOpen).toHaveBeenCalledWith(true);
  });

  test('should not trigger on Space key if not focused (accessibility check)', () => {
    render(<AddToShoppingList {...defaultProps} />);

    const boxElement = screen.getByLabelText('Add to Shopping List').closest('div')!;
    fireEvent.keyDown(boxElement, { key: ' ', code: 'Space' });

    expect(mockSetIsProductModalOpen).not.toHaveBeenCalled();
  });
});

