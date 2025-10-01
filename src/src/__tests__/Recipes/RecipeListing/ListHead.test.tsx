import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ListHead from '@/templates/recipes/UI/RecipeListComponents/ListHead'; 
import { useSortBy } from '@dxp-feed/algolia';
import { useAppSelector, useMemo } from "@/utils/hooks/reactUseCustomHooks";
import { SHORTING_RECIPES } from '@/utils/constant';

// Mock the useAppSelector hook
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
    useMemo: jest.fn(React.useMemo),
}));

// Mock the useSortBy hook
jest.mock('@dxp-feed/algolia', () => ({
  useSortBy: jest.fn(),
}));

// Mock Redux store
const mockStore = configureStore({
  reducer: {
    algoliaDataSlice: (state = { pageFilters: { recipes: { filters: '2 filters' } } }) => state,
  },
});

describe('ListHead Component', () => {
  const defaultProps = {
    text: 'Search Results',
    aemRecipeData: { recipe: { title: { heading: 'Custom Recipes' } } },
    aemFilterData: { filters: 'Filter Options' },
    toggleFilter: jest.fn(),
    toggleSort: jest.fn(),
    ref: { current: null },
  };

  // Mock useSortBy return value
  const mockSortBy = {
    options: [
      { label: 'Relevance', value: 'relevance' },
      { label: 'Date', value: 'date' },
    ],
    currentRefinement: 'relevance',
  };

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    (useAppSelector as jest.Mock).mockReturnValue({
      pageFilters: { recipes: { filters: '2 filters' } },
    });
    (useSortBy as jest.Mock).mockReturnValue(mockSortBy);
  });

  test('should render the title when text prop is provided', () => {
    render(
      <Provider store={mockStore}>
        <ListHead {...defaultProps} />
      </Provider>
    );

    expect(screen.getByText('Custom Recipes')).toBeInTheDocument();
  });

  test('should render default title when aemRecipeData is invalid', () => {
    const invalidProps = {
      ...defaultProps,
      aemRecipeData: null,
    };
    render(
      <Provider store={mockStore}>
        <ListHead {...invalidProps} />
      </Provider>
    );

    expect(screen.getByText('All Recipes')).toBeInTheDocument();
  });

  test('should not render title when text prop is undefined', () => {
    const propsWithoutText = {
      ...defaultProps,
      text: undefined,
    };
    render(
      <Provider store={mockStore}>
        <ListHead {...propsWithoutText} />
      </Provider>
    );

    expect(screen.queryByText('Custom Recipes')).not.toBeInTheDocument();
    expect(screen.queryByText('All Recipes')).not.toBeInTheDocument();
  });

  test('should render Filter button with correct label and filter count', () => {
    render(
      <Provider store={mockStore}>
        <ListHead {...defaultProps} />
      </Provider>
    );

    const filterButton = screen.getByText('Filter Options (2 filters)');
    expect(filterButton).toBeInTheDocument();
    expect(filterButton).toHaveTextContent('Filter Options (2 filters)');
  });

  test('should render Sort button with correct label', () => {
    render(
      <Provider store={mockStore}>
        <ListHead {...defaultProps} />
      </Provider>
    );

    const sortButton = screen.getByLabelText('Relevance');
    expect(sortButton).toBeInTheDocument();
    expect(sortButton).toHaveTextContent('Relevance');
  });

  test('should call toggleFilter when Filter button is clicked', () => {
    render(
      <Provider store={mockStore}>
        <ListHead {...defaultProps} />
      </Provider>
    );

    const filterButton = screen.getByText('Filter Options (2 filters)');
    fireEvent.click(filterButton);
    expect(defaultProps.toggleFilter).toHaveBeenCalledTimes(1);
  });

  test('should call toggleSort when Sort button is clicked', () => {
    render(
      <Provider store={mockStore}>
        <ListHead {...defaultProps} />
      </Provider>
    );

    const sortButton = screen.getByLabelText('Relevance');
    fireEvent.click(sortButton);
    expect(defaultProps.toggleSort).toHaveBeenCalledTimes(1);
  });

  test('should render correctly when pageFilters is empty', () => {
    (useAppSelector as jest.Mock).mockReturnValue({
      pageFilters: null,
    });
    render(
      <Provider store={mockStore}>
        <ListHead {...defaultProps} />
      </Provider>
    );

    const filterButton = screen.getByText('Filter Options');
    expect(filterButton).toBeInTheDocument();
    expect(filterButton).toHaveTextContent('Filter Options');
  });

  test('should handle missing aemFilterData gracefully', () => {
    const propsWithoutFilterData = {
      ...defaultProps,
      aemFilterData: {filters:null},
    };
    render(
      <Provider store={mockStore}>
        <ListHead {...propsWithoutFilterData} />
      </Provider>
    );

    const filterButton = screen.getByText('Filters (2 filters)');
    expect(filterButton).toBeInTheDocument();
    expect(filterButton).toHaveTextContent('Filters (2 filters)');
  });
});