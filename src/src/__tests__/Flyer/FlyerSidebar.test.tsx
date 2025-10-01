
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import FlyerSidebar from '@/templates/flyer/_components/FlyerSidebar';
 
// Mock external dependencies
jest.mock('@/utils/flyersData', () => ({
  __esModule: true,
  default: {
    categoriesList: [
      {
        label: 'Electronics',
        value: 'electronics',
        count: 10,
        data: [
          { label: 'Phones', value: 'phones', count: 5 },
          { label: 'Laptops', value: 'laptops', count: 3 }
        ]
      },
      {
        label: 'Clothing',
        value: 'clothing',
        count: 8,
        data: []
      },
      {
        label: 'Home & Garden',
        value: 'home-garden',
        count: 12
      }
    ]
  }
}));
 
// Mock UI components
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as = 'div', className, ...props }: any) =>
    React.createElement(as, { 'data-testid': 'box', className, ...props }, children)
}));
 
jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as = 'span', className, onClick, ...props }: any) =>
    React.createElement(as, { 'data-testid': 'text', className, onClick, ...props }, children)
}));
 
jest.mock('@dxp-feed/ui/Select', () => ({
  Select: ({ options, defaultValue, className, onChange, ...props }: any) => (
    <select
      data-testid="select"
      className={className}
      defaultValue={defaultValue}
      onChange={(e) => onChange && onChange(e.target.value)}
      {...props}
    >
      {options.map((option: any) => (
        <option key={option.optionval} value={option.optionval}>
          {option.optionname}
        </option>
      ))}
    </select>
  )
}));
 
jest.mock('@dxp-feed/ui/Checkbox', () => ({
  Checkbox: ({ id, className, onChange, checked, ...props }: any) => (
    <input
      type="checkbox"
      data-testid={`checkbox-${id}`}
      id={id}
      className={className}
      onChange={onChange}
      checked={checked}
      {...props}
    />
  )
}));
 
jest.mock('@/components/Link', () => {
  return function MockLink({ children, onClick, href, className, ...props }: any) {
    return (
      <a
        data-testid="link"
        href={href}
        onClick={onClick}
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  };
});
 
// Mock Redux hooks
const mockDispatch = jest.fn();
 
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppDispatch: () => mockDispatch
}));
 
jest.mock('@/utils/redux/ads', () => ({
  setCurrentPage: jest.fn((page) => ({ type: 'SET_CURRENT_PAGE', payload: page }))
}));
 
// Create mock store
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      ads: (state = {}, action) => state,
      ...initialState
    }
  });
};
 
// Mock sessionStorage
const mockSessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};
 
Object.defineProperty(window, 'sessionStorage', {
  value: mockSessionStorage,
  writable: true
});
 
describe('FlyerSidebar Component', () => {
  const mockOnFilterChange = jest.fn();
 
  const defaultProps = {
    onFilterChange: mockOnFilterChange
  };
 
  beforeEach(() => {
    jest.clearAllMocks();
    mockSessionStorage.getItem.mockReturnValue(null);
  });
 
  const renderComponent = (props = defaultProps, storeState = {}) => {
    const store = createMockStore(storeState);
    return render(
      <Provider store={store}>
        <FlyerSidebar {...props} />
      </Provider>
    );
  };
 
  describe('Component Rendering', () => {
    it('should render the component successfully', () => {
      renderComponent();
      
      expect(screen.getByText('Sort')).toBeInTheDocument();
      expect(screen.getByText('Categories')).toBeInTheDocument();
      expect(screen.getByText('Filters')).toBeInTheDocument();
      expect(screen.getByText('Clear all')).toBeInTheDocument();
    });
 
    it('should have proper CSS classes for desktop visibility', () => {
      renderComponent();
      
      const mainContainer = screen.getAllByTestId('box')[0];
      expect(mainContainer).toHaveClass('hidden', 'lg:!flex', 'flex-col', 'gap-6');
    });
 
    // it('should render sort dropdown with correct options', () => {
    //   renderComponent();
      
    //   const select = screen.getByTestId('select');
    //   expect(select).toBeInTheDocument();
    //   expect(select).toHaveAttribute('defaultValue', '01');
      
    //   expect(screen.getByText('Featured')).toBeInTheDocument();
    //   expect(screen.getByText('Latest to Oldest')).toBeInTheDocument();
    //   expect(screen.getByText('Oldest to Latest')).toBeInTheDocument();
    // });
  });
 
  describe('Categories Section', () => {
    it('should render categories from flyerData', () => {
      renderComponent();
      
      expect(screen.getByText('Electronics')).toBeInTheDocument();
      expect(screen.getByText('Clothing')).toBeInTheDocument();
      expect(screen.getByText('Home & Garden')).toBeInTheDocument();
    });
 
    it('should render nested categories', () => {
      renderComponent();
      
      expect(screen.getByText('Phones')).toBeInTheDocument();
      expect(screen.getByText('Laptops')).toBeInTheDocument();
    });
 
    it('should handle category selection', () => {
      renderComponent();
      
      const electronicsCategory = screen.getByText('Electronics');
      fireEvent.click(electronicsCategory);
      
      expect(mockOnFilterChange).toHaveBeenCalledWith({ category: 'electronics' });
      expect(mockSessionStorage.setItem).toHaveBeenCalledWith('selectedCategory', 'electronics');
    });
 
    it('should apply bold styling to active category', () => {
      renderComponent();
      
      const electronicsCategory = screen.getByText('Electronics');
      fireEvent.click(electronicsCategory);
      
      // Find the parent div that contains the styling
      const categoryDiv = electronicsCategory.closest('[data-testid="text"]');
      expect(categoryDiv).toHaveClass('font-bold');
    });
 
    it('should handle nested category selection', () => {
      renderComponent();
      
      const phonesCategory = screen.getByText('Phones');
      fireEvent.click(phonesCategory);
      
      expect(mockOnFilterChange).toHaveBeenCalledWith({ category: 'phones' });
      expect(mockSessionStorage.setItem).toHaveBeenCalledWith('selectedCategory', 'phones');
    });
 
    it('should render categories with proper structure', () => {
      renderComponent();
      
      // Check if nested categories are within a ul with proper class
      const nestedList = screen.getByText('Phones').closest('ul');
      expect(nestedList).toHaveClass('pl-4');
    });
  });
 
  describe('Filters Section', () => {
    it('should render filter checkboxes', () => {
      renderComponent();
      
      expect(screen.getByTestId('checkbox-terms-0-0')).toBeInTheDocument(); // Filter 1
      expect(screen.getByTestId('checkbox-terms-0-1')).toBeInTheDocument(); // Filter 2
      expect(screen.getByTestId('checkbox-terms-0-2')).toBeInTheDocument(); // Filter 3
    });
 
    it('should render filter labels', () => {
      renderComponent();
      
      expect(screen.getByText('Filter 1')).toBeInTheDocument();
      expect(screen.getByText('Filter 2')).toBeInTheDocument();
      expect(screen.getByText('Filter 3')).toBeInTheDocument();
    });
 
    it('should associate labels with checkboxes correctly', () => {
      renderComponent();
      
      const label1 = screen.getByText('Filter 1');
      expect(label1).toHaveAttribute('for', 'terms-0-0');
      
      const label2 = screen.getByText('Filter 2');
      expect(label2).toHaveAttribute('for', 'terms-0-1');
    });
 
    it('should have proper checkbox styling', () => {
      renderComponent();
      
      const checkbox = screen.getByTestId('checkbox-terms-0-0');
      expect(checkbox).toHaveClass('m-[15px]', 'w-[18px]', 'h-[18px]', 'before:border-grey900');
    });
  });
 
  describe('Clear All Functionality', () => {
    it('should clear filters when clear all is clicked', () => {
      renderComponent();
      
      // First select a category
      const electronicsCategory = screen.getByText('Electronics');
      fireEvent.click(electronicsCategory);
      
      // Then clear all
      const clearAllLink = screen.getByText('Clear all');
      fireEvent.click(clearAllLink);
      
      expect(mockOnFilterChange).toHaveBeenLastCalledWith({ category: '' });
      expect(mockSessionStorage.removeItem).toHaveBeenCalledWith('selectedCategory');
    });
 
    it('should have proper styling for clear all link', () => {
      renderComponent();
      
      const clearAllLink = screen.getByText('Clear all');
      expect(clearAllLink).toHaveClass('font-bold', 'text-brandSecondary', 'px-3', 'py-[10px]', '!text-body');
    });
  });
 
  describe('Initial Setup and Effects', () => {
    it('should clear sessionStorage on component mount', () => {
      renderComponent();
      
      expect(mockSessionStorage.removeItem).toHaveBeenCalledWith('selectedCategory');
    });
 
    it('should call onFilterChange with empty category on mount', () => {
      renderComponent();
      
      expect(mockOnFilterChange).toHaveBeenCalledWith({ category: '' });
    });
 
    it('should dispatch setCurrentPage on mount', () => {
      renderComponent();
      
      expect(mockDispatch).toHaveBeenCalled();
    });
  });
 
  describe('Category State Management', () => {
    it('should maintain active category state', () => {
      renderComponent();
      
      // Click on Electronics
      const electronicsCategory = screen.getByText('Electronics');
      fireEvent.click(electronicsCategory);
      
      // Check if it's marked as active
      const categoryDiv = electronicsCategory.closest('[data-testid="text"]');
      expect(categoryDiv).toHaveClass('font-bold');
      
      // Click on another category
      const clothingCategory = screen.getByText('Clothing');
      fireEvent.click(clothingCategory);
      
      // Electronics should no longer be bold
      expect(electronicsCategory.closest('[data-testid="text"]')).not.toHaveClass('font-bold');
      // Clothing should be bold
      expect(clothingCategory.closest('[data-testid="text"]')).toHaveClass('font-bold');
    });
 
    it('should clear active category when clearFilter is called', () => {
      renderComponent();
      
      // Select a category first
      const electronicsCategory = screen.getByText('Electronics');
      fireEvent.click(electronicsCategory);
      
      expect(electronicsCategory.closest('[data-testid="text"]')).toHaveClass('font-bold');
      
      // Clear all filters
      const clearAllLink = screen.getByText('Clear all');
      fireEvent.click(clearAllLink);
      
      // Category should no longer be bold
      expect(electronicsCategory.closest('[data-testid="text"]')).not.toHaveClass('font-bold');
    });
  });
 
  describe('Edge Cases', () => {
    it('should handle empty categories list gracefully', () => {
      // Mock empty categories
      jest.doMock('@/utils/flyersData', () => ({
        __esModule: true,
        default: {
          categoriesList: []
        }
      }));
 
      renderComponent();
      
      // Should still render other sections
      expect(screen.getByText('Sort')).toBeInTheDocument();
      expect(screen.getByText('Filters')).toBeInTheDocument();
    });
 
    it('should handle categories without nested data', () => {
      renderComponent();
      
      const homeGardenCategory = screen.getByText('Home & Garden');
      fireEvent.click(homeGardenCategory);
      
      expect(mockOnFilterChange).toHaveBeenCalledWith({ category: 'home-garden' });
    });
 
    it('should handle multiple rapid category clicks', () => {
      renderComponent();
      
      const electronics = screen.getByText('Electronics');
      const clothing = screen.getByText('Clothing');
      
      // Rapid clicks
      fireEvent.click(electronics);
      fireEvent.click(clothing);
      fireEvent.click(electronics);
      
      expect(mockOnFilterChange).toHaveBeenCalledTimes(4); // Including initial call
      expect(mockOnFilterChange).toHaveBeenLastCalledWith({ category: 'electronics' });
    });
  });
 
  describe('Accessibility', () => {
    it('should have proper heading structure', () => {
      renderComponent();
      
      const sortHeading = screen.getByRole('heading', { name: 'Sort' });
      expect(sortHeading).toBeInTheDocument();
      
      const categoriesHeading = screen.getByRole('heading', { name: 'Categories' });
      expect(categoriesHeading).toBeInTheDocument();
      
      const filtersHeading = screen.getByRole('heading', { name: 'Filters' });
      expect(filtersHeading).toBeInTheDocument();
    });
 
    it('should associate labels with form controls', () => {
      renderComponent();
      
      const checkbox = screen.getByTestId('checkbox-terms-0-0');
      const label = screen.getByText('Filter 1');
      
      expect(checkbox).toHaveAttribute('id', 'terms-0-0');
      expect(label).toHaveAttribute('for', 'terms-0-0');
    });
 
    it('should have proper cursor styles', () => {
      renderComponent();
      
      const categoryText = screen.getByText('Electronics').closest('[data-testid="text"]');
      expect(categoryText).toHaveClass('cursor-pointer');
    });
  });
 
  describe('Filter Props Callback', () => {
    it('should call onFilterChange with correct parameters for different categories', () => {
      renderComponent();
      
      // Test different category selections
      const testCases = [
        { text: 'Electronics', value: 'electronics' },
        { text: 'Clothing', value: 'clothing' },
        { text: 'Phones', value: 'phones' },
        { text: 'Laptops', value: 'laptops' }
      ];
      
      testCases.forEach((testCase) => {
        const category = screen.getByText(testCase.text);
        fireEvent.click(category);
        expect(mockOnFilterChange).toHaveBeenCalledWith({ category: testCase.value });
      });
    });
 
    // it('should handle onFilterChange prop being undefined', () => {
    //   const { rerender } = renderComponent({ onFilterChange: undefined as any });
      
    //   expect(() => {
    //     const electronicsCategory = screen.getByText('Electronics');
    //     fireEvent.click(electronicsCategory);
    //   }).not.toThrow();
    // });
  });
 
  describe('Session Storage Integration', () => {
    it('should store selected category in sessionStorage', () => {
      renderComponent();
      
      const electronicsCategory = screen.getByText('Electronics');
      fireEvent.click(electronicsCategory);
      
      expect(mockSessionStorage.setItem).toHaveBeenCalledWith('selectedCategory', 'electronics');
    });
 
    it('should remove category from sessionStorage when clearing', () => {
      renderComponent();
      
      const clearAllLink = screen.getByText('Clear all');
      fireEvent.click(clearAllLink);
      
      expect(mockSessionStorage.removeItem).toHaveBeenCalledWith('selectedCategory');
    });
  });
 
  describe('Component Structure', () => {
    it('should render proper list structure for categories', () => {
      renderComponent();
      
      // Check that categories are rendered as list items
      const electronics = screen.getByText('Electronics').closest('li');
      expect(electronics).toBeInTheDocument();
      
      const clothing = screen.getByText('Clothing').closest('li');
      expect(clothing).toBeInTheDocument();
    });
 
    it('should have proper gap spacing', () => {
      renderComponent();
      
      const mainContainer = screen.getAllByTestId('box')[0];
      expect(mainContainer).toHaveClass('gap-6');
    });
  });
});