import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Text, Select, Accordion, Checkbox } from '@dxp-feed/ui';
import Link from "@/components/Link";
import OffersSidebar from '@/templates/offers/OffersSidebar';

jest.mock('@dxp-feed/ui/Text', () => ({
  __esModule: true,
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Select', () => ({
  __esModule: true,
  Select: ({ options, defaultValue, className }: any) => (
    <select className={className} defaultValue={defaultValue}>
      {options.map((opt: any) => (
        <option key={opt.optionval} value={opt.optionval}>
          {opt.optionname}
        </option>
      ))}
    </select>
  ),
}));

jest.mock('@dxp-feed/ui/Accordion', () => ({
  __esModule: true,
  Accordion: ({ children, className }: any) => <div className={className}>{children}</div>,
  AccordionItem: ({ children, id }: any) => <div data-testid={`accordion-item-${id}`}>{children}</div>,
  AccordionHeader: ({ children, id, className }: any) => (
    <div data-testid={`accordion-header-${id}`} className={className}>
      {children}
    </div>
  ),
  AccordionPanel: ({ children, id, className }: any) => (
    <div data-testid={`accordion-panel-${id}`} className={className}>
      {children}
    </div>
  ),
}));

jest.mock('@dxp-feed/ui/Checkbox', () => ({
  __esModule: true,
  Checkbox: ({ id, className }: any) => <input type="checkbox" id={id} className={className} />,
}));

jest.mock('next/link', () => {
  return ({ children, href, onClick }: any) => (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  );
});

// Mock offersData
jest.mock('@/utils/offersData', () => ({
  categoriesList: [
    {
      label: 'Food',
      value: 'food',
      count: 10,
      data: [
        { label: 'Fruits', value: 'fruits', count: 5 },
        { label: 'Vegetables', value: 'vegetables', count: 5 },
      ],
    },
    {
      label: 'Beverages',
      value: 'beverages',
      count: 8,
    },
  ],
}));

describe('OffersSidebar Component', () => {
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    // Clear sessionStorage before each test
    sessionStorage.clear();
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);
    expect(screen.getByText('Sort')).toBeInTheDocument();
    expect(screen.getByText('Categories')).toBeInTheDocument();
    expect(screen.getByText('Filters')).toBeInTheDocument();
  });

  it('renders the sort select with options', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue('01');

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(3);
    expect(options[0]).toHaveTextContent('Featured');
    expect(options[1]).toHaveTextContent('Latest to Oldest');
    expect(options[2]).toHaveTextContent('Oldest to Latest');
  });

  it('renders categories hierarchy correctly', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Beverages')).toBeInTheDocument();
    expect(screen.getByText('Fruits')).toBeInTheDocument();
    expect(screen.getByText('Vegetables')).toBeInTheDocument();

    // Check nested structure
    const vegetables = screen.getByText('Vegetables');
    expect(vegetables.closest('ul')).toHaveClass('pl-4');
  });

  it('renders filters accordion correctly', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    expect(screen.getByText('Offer Type')).toBeInTheDocument();
    expect(screen.getByText('Group Offer')).toBeInTheDocument();
    expect(screen.getByText('Redeemed')).toBeInTheDocument();
    expect(screen.getByText('Expired')).toBeInTheDocument();

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(3);
  });

  it('applies active category style when clicked', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    const foodCategory = screen.getByText('Food');
    fireEvent.click(foodCategory);

    expect(foodCategory).toHaveClass('font-bold');
    expect(foodCategory).not.toHaveClass('font-normal');
  });

  it('calls onFilterChange with correct category when category is clicked', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    const beveragesCategory = screen.getByText('Beverages');
    fireEvent.click(beveragesCategory);

    expect(mockOnFilterChange).toHaveBeenCalledWith({ category: 'beverages' });
  });

  it('saves selected category to sessionStorage', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    const foodCategory = screen.getByText('Food');
    fireEvent.click(foodCategory);

    expect(sessionStorage.getItem('selectedCategory')).toBe('food');
  });

  it('loads selected category from sessionStorage on mount', () => {
    sessionStorage.setItem('selectedCategory', 'beverages');

    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    const beveragesCategory = screen.getByText('Beverages');
    expect(beveragesCategory).toHaveClass('font-bold');
    expect(mockOnFilterChange).toHaveBeenCalledWith({ category: 'beverages' });
  });

  it('clears filter when "Clear all" is clicked', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    // First select a category
    const foodCategory = screen.getByText('Food');
    fireEvent.click(foodCategory);

    // Then clear it
    const clearAllLink = screen.getByText('Clear all');
    fireEvent.click(clearAllLink);

    expect(mockOnFilterChange).toHaveBeenCalledWith({ category: '' });
    expect(sessionStorage.getItem('selectedCategory')).toBeNull();

    // Verify the active category is no longer bold
    expect(foodCategory).not.toHaveClass('font-bold');
  });

  it('renders nested categories correctly', () => {
    render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

    const fruitsCategory = screen.getByText('Fruits');
    fireEvent.click(fruitsCategory);

    expect(mockOnFilterChange).toHaveBeenCalledWith({ category: 'fruits' });
    expect(sessionStorage.getItem('selectedCategory')).toBe('fruits');
  });

  // it('does not render categories section if categoriesList is empty', () => {
  //   // Temporarily mock an empty categoriesList
  //   jest.mock('@/utils/offersData', () => ({
  //     categoriesList: [],
  //   }));

  //   render(<OffersSidebar onFilterChange={mockOnFilterChange} />);

  //   expect(screen.queryByText('Categories')).toBeInTheDocument(); // The heading is still there
  //   expect(screen.queryByText('Food')).not.toBeInTheDocument();

  //   // Restore the original mock
  //   jest.mock('@/utils/offersData', () => ({
  //     categoriesList: [
  //       {
  //         label: 'Food',
  //         value: 'food',
  //         count: 10,
  //         data: [
  //           { label: 'Fruits', value: 'fruits', count: 5 },
  //           { label: 'Vegetables', value: 'vegetables', count: 5 },
  //         ],
  //       },
  //     ],
  //   }));
  // });
});