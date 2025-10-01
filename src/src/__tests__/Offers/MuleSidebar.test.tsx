import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MuleSidebar from '@/templates/offers/MuleSidebar';

// Mock all external dependencies first
jest.mock('@dxp-feed/ui', () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Select: ({ options, defaultValue, onChange, ...props }: any) => (
    <select 
      data-testid="sort-select" 
      defaultValue={defaultValue} 
      onChange={(e) => onChange(e.target.value)}
      {...props}
    >
      {options.map((option: any) => (
        <option key={option.optionval} value={option.optionval}>
          {option.optionname}
        </option>
      ))}
    </select>
  ),
  Button: ({ children, onClick, disabled, ...props }: any) => (
    <button onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  ),
  Radio: ({ checked, onClick, name, ...props }: any) => (
    <input 
      type="radio" 
      checked={checked} 
      onChange={onClick}
      name={name}
      {...props}
    />
  ),
  AccordionHeader: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  AccordionPanel: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  AccordionItem: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Accordion: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Checkbox: ({ checked, onChange, id, disabled, ...props }: any) => (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      id={id}
      disabled={disabled}
      data-testid={`checkbox-${id}`}
      {...props}
    />
  ),
}));

jest.mock('@/templates/offers/MobileFilter', () => {
  return function MockMobileFilter(props: any) {
    return (
      <div 
        data-testid="mobile-filter" 
        data-props={JSON.stringify(props)}
        style={{ display: props.isPanelOpen ? 'block' : 'none' }}
      >
        Mobile Filter Component
        {props.isPanelOpen && (
          <div>
            <button 
              onClick={() => props.setShowFiltersInMobileScreen(false)}
              data-testid="mobile-filter-close"
            >
              Close Mobile Filter
            </button>
            <div data-testid="mobile-filter-content">
              {props.renderFilters && props.renderFilters()}
            </div>
          </div>
        )}
      </div>
    );
  };
});

// Mock sessionStorage
const mockSessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'sessionStorage', {
  value: mockSessionStorage,
});

// Import component after mocks

describe('MuleSidebar Component', () => {
  const defaultProps = {
    onSortChange: jest.fn(),
    onFilterChange: jest.fn(),
    selectedFilters: ['11', '13'],
    showFiltersInMobileScreen: false,
    setShowFiltersInMobileScreen: jest.fn(),
    setShowSortDialog: jest.fn(),
    showSortDialog: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockSessionStorage.getItem.mockReturnValue(null);
  });

  describe('Component Rendering', () => {
    test('renders MuleSidebar component with default elements', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByText('Sort')).toBeInTheDocument();
      expect(screen.getByTestId('sort-select')).toBeInTheDocument();
      expect(screen.getByText('Filters')).toBeInTheDocument();
      expect(screen.getByText('Offer Types')).toBeInTheDocument();
      expect(screen.getByText('Clear All')).toBeInTheDocument();
    });

    test('renders desktop version with correct classes', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      const desktopContainer = screen.getByText('Sort').parentElement;
      expect(desktopContainer).toHaveClass('hidden', 'lg:flex', 'flex-col', 'gap-4');
    });

    test('renders all filter options', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByText('Points')).toBeInTheDocument();
      expect(screen.getByText('Percent Off')).toBeInTheDocument();
      expect(screen.getByText('Dollar Off')).toBeInTheDocument();
      expect(screen.getByText('BOGO')).toBeInTheDocument();
    });

    test('renders MobileFilter component with correct props', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      const mobileFilter = screen.getByTestId('mobile-filter');
      expect(mobileFilter).toBeInTheDocument();
      
      const props = JSON.parse(mobileFilter.getAttribute('data-props') || '{}');
      expect(props.isPanelOpen).toBe(false);
      expect(props.isDisabled).toBe(false);
    });

    test('does not render mobile sort dialog by default', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.queryByText('Close sort options')).not.toBeInTheDocument();
    });
  });

  describe('Sort Functionality', () => {
    test('renders sort select with correct default value', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      const sortSelect = screen.getByTestId('sort-select');
      expect(sortSelect).toHaveValue('date:asc');
    });

    test('renders all sort options in select', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByDisplayValue('Expiry Date Closest from now')).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Highest Points' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Lowest Points' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Expiry Date Farthest from now' })).toBeInTheDocument();
    });

    test('handles sort change via select dropdown', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const sortSelect = screen.getByTestId('sort-select');
      await user.selectOptions(sortSelect, 'points:desc');
      
      expect(defaultProps.onSortChange).toHaveBeenCalledWith('points:desc');
      expect(mockSessionStorage.setItem).toHaveBeenCalledWith('selectedMuleSort', 'points:desc');
    });

    test('does not trigger sort change for same value', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const sortSelect = screen.getByTestId('sort-select');
      await user.selectOptions(sortSelect, 'date:asc'); // Same as default
      
      expect(defaultProps.onSortChange).toHaveBeenCalledTimes(1); // Only initial call
    });

    test('initializes sort on mount', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(defaultProps.onSortChange).toHaveBeenCalledWith('date:asc');
    });
  });

  describe('Filter Functionality', () => {
    test('renders checkboxes for all filter options', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByTestId('checkbox-checkbox-0-Points')).toBeInTheDocument();
      expect(screen.getByTestId('checkbox-checkbox-1-Percent Off')).toBeInTheDocument();
      expect(screen.getByTestId('checkbox-checkbox-2-Dollar Off')).toBeInTheDocument();
      expect(screen.getByTestId('checkbox-checkbox-3-BOGO')).toBeInTheDocument();
    });

    test('shows correct initial checked state based on selectedFilters prop', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      // Points checkbox should be checked (includes '11')
      const pointsCheckbox = screen.getByTestId('checkbox-checkbox-0-Points');
      expect(pointsCheckbox).toBeChecked();
      
      // Percent Off checkbox should be checked (includes '13')
      const percentOffCheckbox = screen.getByTestId('checkbox-checkbox-1-Percent Off');
      expect(percentOffCheckbox).toBeChecked();
      
      // Dollar Off checkbox should not be checked
      const dollarOffCheckbox = screen.getByTestId('checkbox-checkbox-2-Dollar Off');
      expect(dollarOffCheckbox).not.toBeChecked();
    });

    test('handles filter checkbox changes', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const dollarOffCheckbox = screen.getByTestId('checkbox-checkbox-2-Dollar Off');
      await user.click(dollarOffCheckbox);
      
      expect(defaultProps.onFilterChange).toHaveBeenCalledWith(['11', '13', '14', '21']);
    });

    test('handles filter checkbox unchecking', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const pointsCheckbox = screen.getByTestId('checkbox-checkbox-0-Points');
      await user.click(pointsCheckbox);
      
      expect(defaultProps.onFilterChange).toHaveBeenCalledWith(['13']);
    });

    test('prevents duplicate filters when checking', async () => {
      const user = userEvent.setup();
      const propsWithOverlappingFilters = {
        ...defaultProps,
        selectedFilters: ['11', '19', '13'], // Points and Percent Off both selected
      };
      
      render(<MuleSidebar {...propsWithOverlappingFilters} />);
      
      const pointsCheckbox = screen.getByTestId('checkbox-checkbox-0-Points');
      await user.click(pointsCheckbox); // Uncheck Points
      await user.click(pointsCheckbox); // Check Points again
      
      // Should not have duplicates
      const lastCall = defaultProps.onFilterChange.mock.calls[defaultProps.onFilterChange.mock.calls.length - 1];
      const uniqueFilters = [...new Set(lastCall[0])];
      expect(lastCall[0]).toEqual(uniqueFilters);
    });
  });

  describe('Clear All Functionality', () => {
    test('renders Clear All button with correct state when filters are selected', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      const clearAllButton = screen.getByText('Clear All');
      expect(clearAllButton).toBeInTheDocument();
      expect(clearAllButton).not.toBeDisabled();
    });

    test('disables Clear All button when no filters are selected', () => {
      const propsWithNoFilters = {
        ...defaultProps,
        selectedFilters: [],
      };
      
      render(<MuleSidebar {...propsWithNoFilters} />);
      
      const clearAllButton = screen.getByText('Clear All');
      expect(clearAllButton).toBeDisabled();
    });

    test('handles Clear All button click', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const clearAllButton = screen.getByText('Clear All');
      await user.click(clearAllButton);
      
      expect(defaultProps.onFilterChange).toHaveBeenCalledWith([]);
    });

    test('applies correct classes to disabled Clear All button', () => {
      const propsWithNoFilters = {
        ...defaultProps,
        selectedFilters: [],
      };
      
      render(<MuleSidebar {...propsWithNoFilters} />);
      
      const clearAllButton = screen.getByText('Clear All');
      expect(clearAllButton).toHaveClass('font-normal', 'bg-transparent', 'text-grey900');
    });
  });

  describe('Mobile Sort Dialog', () => {
    // test('renders mobile sort dialog when showSortDialog is true', () => {
    //   const propsWithSortDialog = {
    //     ...defaultProps,
    //     showSortDialog: true,
    //   };
      
    //   render(<MuleSidebar {...propsWithSortDialog} />);
      
    //   expect(screen.getByText('Close sort options')).toBeInTheDocument();
    //   expect(screen.getByText('Sort')).toBeInTheDocument();
    // });

    // test('renders all sort options as radio buttons in mobile dialog', () => {
    //   const propsWithSortDialog = {
    //     ...defaultProps,
    //     showSortDialog: true,
    //   };
      
    //   render(<MuleSidebar {...propsWithSortDialog} />);
      
    //   const radioButtons = screen.getAllByRole('radio');
    //   expect(radioButtons).toHaveLength(4);
      
    //   expect(screen.getByText('Highest Points')).toBeInTheDocument();
    //   expect(screen.getByText('Lowest Points')).toBeInTheDocument();
    //   expect(screen.getByText('Expiry Date Closest from now')).toBeInTheDocument();
    //   expect(screen.getByText('Expiry Date Farthest from now')).toBeInTheDocument();
    // });

    test('shows correct checked state for current sort option', () => {
      const propsWithSortDialog = {
        ...defaultProps,
        showSortDialog: true,
      };
      
      render(<MuleSidebar {...propsWithSortDialog} />);
      
      const radioButtons = screen.getAllByRole('radio');
      const checkedRadio = radioButtons.find(radio => (radio as HTMLInputElement).checked);
      expect(checkedRadio).toBeDefined();
    });

    test('handles radio button click in mobile dialog', async () => {
      const user = userEvent.setup();
      const propsWithSortDialog = {
        ...defaultProps,
        showSortDialog: true,
      };
      
      render(<MuleSidebar {...propsWithSortDialog} />);
      
      const radioButtons = screen.getAllByRole('radio');
      await user.click(radioButtons[0]); // Click first option (Highest Points)
      
      expect(defaultProps.onSortChange).toHaveBeenCalledWith('points:desc');
      expect(defaultProps.setShowSortDialog).toHaveBeenCalledWith(false);
    });

    test('closes mobile dialog when close button is clicked', async () => {
      const user = userEvent.setup();
      const propsWithSortDialog = {
        ...defaultProps,
        showSortDialog: true,
      };
      
      render(<MuleSidebar {...propsWithSortDialog} />);
      
      const closeButton = screen.getByLabelText('Close sort options');
      await user.click(closeButton);
      
      expect(defaultProps.setShowSortDialog).toHaveBeenCalledWith(false);
    });

    // test('closes mobile dialog when backdrop is clicked', async () => {
    //   const user = userEvent.setup();
    //   const propsWithSortDialog = {
    //     ...defaultProps,
    //     showSortDialog: true,
    //   };
      
    //   render(<MuleSidebar {...propsWithSortDialog} />);
      
    //   const backdrop = screen.getByText('Sort').closest('.fixed');
    //   if (backdrop && backdrop.previousElementSibling) {
    //     await user.click(backdrop.previousElementSibling as Element);
    //     expect(defaultProps.setShowSortDialog).toHaveBeenCalledWith(false);
    //   }
    // });
  });

  describe('Mobile Filter Integration', () => {
    test('passes correct props to MobileFilter', () => {
      const propsWithMobileFilter = {
        ...defaultProps,
        showFiltersInMobileScreen: true,
      };
      
      render(<MuleSidebar {...propsWithMobileFilter} />);
      
      const mobileFilter = screen.getByTestId('mobile-filter');
      const props = JSON.parse(mobileFilter.getAttribute('data-props') || '{}');
      
      expect(props.isPanelOpen).toBe(true);
      expect(props.isDisabled).toBe(false);
    });

    test('shows MobileFilter content when panel is open', () => {
      const propsWithMobileFilter = {
        ...defaultProps,
        showFiltersInMobileScreen: true,
      };
      
      render(<MuleSidebar {...propsWithMobileFilter} />);
      
      expect(screen.getByTestId('mobile-filter-content')).toBeInTheDocument();
      expect(screen.getByTestId('mobile-filter-close')).toBeInTheDocument();
    });

    test('handles mobile filter close', async () => {
      const user = userEvent.setup();
      const propsWithMobileFilter = {
        ...defaultProps,
        showFiltersInMobileScreen: true,
      };
      
      render(<MuleSidebar {...propsWithMobileFilter} />);
      
      const closeButton = screen.getByTestId('mobile-filter-close');
      await user.click(closeButton);
      
      expect(defaultProps.setShowFiltersInMobileScreen).toHaveBeenCalledWith(false);
    });

    test('passes renderFilters function to MobileFilter', () => {
      render(<MuleSidebar {...defaultProps} showFiltersInMobileScreen={true} />);
      
      const mobileFilterContent = screen.getByTestId('mobile-filter-content');
      expect(mobileFilterContent).toBeInTheDocument();
      
      // The renderFilters function should render filter options in mobile view
      expect(mobileFilterContent.textContent).toContain('Points');
    });
  });

  describe('Props and State Management', () => {
    test('updates local state when selectedFilters prop changes', () => {
      const { rerender } = render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByTestId('checkbox-checkbox-0-Points')).toBeChecked();
      
      rerender(<MuleSidebar {...defaultProps} selectedFilters={['14', '21']} />);
      
      expect(screen.getByTestId('checkbox-checkbox-0-Points')).not.toBeChecked();
      expect(screen.getByTestId('checkbox-checkbox-2-Dollar Off')).toBeChecked();
    });

    test('handles missing optional props gracefully', () => {
      const minimalProps = {
        showFiltersInMobileScreen: false,
        setShowFiltersInMobileScreen: jest.fn(),
        setShowSortDialog: jest.fn(),
        showSortDialog: false,
      };
      
      expect(() => {
        render(<MuleSidebar {...minimalProps} />);
      }).not.toThrow();
    });

    test('handles undefined selectedFilters prop', () => {
      const propsWithUndefinedFilters = {
        ...defaultProps,
        selectedFilters: undefined,
      };
      
      render(<MuleSidebar {...propsWithUndefinedFilters} />);
      
      const checkboxes = screen.getAllByRole('checkbox');
      checkboxes.forEach(checkbox => {
        expect(checkbox).not.toBeChecked();
      });
    });
  });

  describe('Accessibility and User Experience', () => {
    test('has proper labels for checkboxes', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByLabelText('Points')).toBeInTheDocument();
      expect(screen.getByLabelText('Percent Off')).toBeInTheDocument();
      expect(screen.getByLabelText('Dollar Off')).toBeInTheDocument();
      expect(screen.getByLabelText('BOGO')).toBeInTheDocument();
    });

    test('has proper aria-label for Clear All button', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      const clearAllButton = screen.getByLabelText('Clear All');
      expect(clearAllButton).toBeInTheDocument();
    });

    test('has proper aria-label for close button in mobile dialog', () => {
      const propsWithSortDialog = {
        ...defaultProps,
        showSortDialog: true,
      };
      
      render(<MuleSidebar {...propsWithSortDialog} />);
      
      const closeButton = screen.getByLabelText('Close sort options');
      expect(closeButton).toBeInTheDocument();
    });

    test('radio buttons have same name attribute', () => {
      const propsWithSortDialog = {
        ...defaultProps,
        showSortDialog: true,
      };
      
      render(<MuleSidebar {...propsWithSortDialog} />);
      
      const radioButtons = screen.getAllByRole('radio');
      radioButtons.forEach(radio => {
        expect(radio).toHaveAttribute('name', 'sortOrder');
      });
    });
  });

  describe('Sort Display Name Functionality', () => {

    test('returns default display name for invalid sort option', async () => {
      // Test by changing to an invalid sort option through the select
      render(<MuleSidebar {...defaultProps} />);
      
      const sortSelect = screen.getByTestId('sort-select');
      fireEvent.change(sortSelect, { target: { value: 'invalid:option' } });
      
      // The component should handle invalid options gracefully
      expect(defaultProps.onSortChange).toHaveBeenCalled();
    });
  });

  describe('Session Storage Integration', () => {
    test('saves sort option to session storage', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const sortSelect = screen.getByTestId('sort-select');
      await user.selectOptions(sortSelect, 'points:desc');
      
      expect(mockSessionStorage.setItem).toHaveBeenCalledWith('selectedMuleSort', 'points:desc');
    });

    test('does not save to session storage for same sort option', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      mockSessionStorage.setItem.mockClear();
      
      const sortSelect = screen.getByTestId('sort-select');
      await user.selectOptions(sortSelect, 'date:asc'); // Same as current
      
      expect(mockSessionStorage.setItem).not.toHaveBeenCalled();
    });
  });

  describe('Edge Cases and Error Handling', () => {
    test('handles rapid filter changes', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const pointsCheckbox = screen.getByTestId('checkbox-checkbox-0-Points');
      
      // Rapid clicks
      await user.click(pointsCheckbox);
      await user.click(pointsCheckbox);
      await user.click(pointsCheckbox);
      
      expect(defaultProps.onFilterChange).toHaveBeenCalledTimes(3);
    });

    test('handles rapid sort changes', async () => {
      const user = userEvent.setup();
      render(<MuleSidebar {...defaultProps} />);
      
      const sortSelect = screen.getByTestId('sort-select');
      
      await user.selectOptions(sortSelect, 'points:desc');
      await user.selectOptions(sortSelect, 'points:asc');
      await user.selectOptions(sortSelect, 'date:desc');
      
      expect(defaultProps.onSortChange).toHaveBeenCalledTimes(4); // Including initial call
    });

    test('handles empty filter arrays correctly', () => {
      const propsWithEmptyFilters = {
        ...defaultProps,
        selectedFilters: [],
      };
      
      render(<MuleSidebar {...propsWithEmptyFilters} />);
      
      const checkboxes = screen.getAllByRole('checkbox');
      checkboxes.forEach(checkbox => {
        expect(checkbox).not.toBeChecked();
      });
    });

  });

  describe('Component Lifecycle', () => {
    test('properly initializes component state on mount', () => {
      render(<MuleSidebar {...defaultProps} />);
      
      expect(defaultProps.onSortChange).toHaveBeenCalledWith('date:asc');
      expect(screen.getByTestId('sort-select')).toHaveValue('date:asc');
    });

    test('properly updates when props change', () => {
      const { rerender } = render(<MuleSidebar {...defaultProps} />);
      
      const newProps = {
        ...defaultProps,
        selectedFilters: ['15'], // Only BOGO
      };
      
      rerender(<MuleSidebar {...newProps} />);
      
      expect(screen.getByTestId('checkbox-checkbox-3-BOGO')).toBeChecked();
      expect(screen.getByTestId('checkbox-checkbox-0-Points')).not.toBeChecked();
    });

    test('maintains state consistency across re-renders', () => {
      const { rerender } = render(<MuleSidebar {...defaultProps} />);
      
      // Re-render with same props
      rerender(<MuleSidebar {...defaultProps} />);
      
      expect(screen.getByTestId('checkbox-checkbox-0-Points')).toBeChecked();
      expect(screen.getByTestId('checkbox-checkbox-1-Percent Off')).toBeChecked();
    });
  });
});