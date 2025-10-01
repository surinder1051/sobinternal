/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Filters from '@/templates/videos/_components/Filters';

// Mocks for UI components
jest.mock('@dxp-feed/ui/Select', () => ({
  Select: ({ options, onChange, defaultValue, className }: any) => {
    return (
      <select
        data-testid="sort-select"
        className={className}
        defaultValue={defaultValue}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt: any) => (
          <option key={opt.optionval} value={opt.optionval}>
            {opt.optionname}
          </option>
        ))}
      </select>
    );
  },
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Row', () => ({
  Row: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Columns', () => ({
  Columns: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

describe('Filters component', () => {
  const mockOnSortChange = jest.fn();
  const mockOnFilterChange = jest.fn(); // Currently unused in component

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the select dropdown with default value', () => {
    render(
      <Filters
        sorting="newest-date"
        onSortChange={mockOnSortChange}
        onFilterChange={mockOnFilterChange}
      />
    );

    const select = screen.getByTestId('sort-select') as HTMLSelectElement;
    expect(select).toBeInTheDocument();
    expect(select.value).toBe('newest-date');
  });

  test('calls onSortChange when a new option is selected', () => {
    render(
      <Filters
        sorting="newest-date"
        onSortChange={mockOnSortChange}
        onFilterChange={mockOnFilterChange}
      />
    );

    const select = screen.getByTestId('sort-select');
    fireEvent.change(select, { target: { value: 'a-z' } });

    expect(mockOnSortChange).toHaveBeenCalledWith('a-z');
  });

  test('displays all sorting options', () => {
    render(
      <Filters
        sorting="newest-date"
        onSortChange={mockOnSortChange}
        onFilterChange={mockOnFilterChange}
      />
    );

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(4);
    expect(options[0]).toHaveTextContent('Alphabetical: A-Z');
    expect(options[1]).toHaveTextContent('Alphabetical: Z-A');
    expect(options[2]).toHaveTextContent('Newest Date');
    expect(options[3]).toHaveTextContent('Oldest Date');
  });
});
