// __tests__/ProductGrid.test.tsx
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { Provider,useSelector } from 'react-redux';
import store from '@/utils/redux/store';
import { usePagination, useHits, useSortBy } from '@dxp-feed/algolia';
import { ProductGrid } from '@/templates/products/_components/ProductGrid';
import { useHits, usePagination, useSortBy } from '@dxp-feed/algolia';
import { useSelector } from 'react-redux';
import { dataLayerProductViewList } from '@/helpers/dataLayer';

// Mocks
jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
  useDispatch: jest.fn(() => jest.fn()),
}));

jest.mock('@/components/OfferCard', () => jest.fn(({ item, onVisibilityChange }) => {
  React.useEffect(() => {
    onVisibilityChange?.(item, true);
  }, [item, onVisibilityChange]);
  return <div data-testid={`offer-card-${item.objectID}`}>OfferCard</div>;
}));

jest.mock('@/helpers/gpt', () => jest.fn(() => <div>AdSlot</div>));
jest.mock('@/utils/hooks/useMediaQuery', () => jest.fn(() => 375)); // mobile
jest.mock('@/utils/hooks/useGoogleAdsReload');
jest.mock('@/utils/hooks/useAlgoliaViewAnalyticsEvent');

// Mock the useTrendingItems hook that's causing issues
jest.mock('@/utils/hooks/useTrendingItems', () => ({
  useTrendingItems: jest.fn(() => ({
    data: {
      products: {
        hits: [{ id: 2, title: 'Popular Product' }]
      }
    },
    isLoading: false
  }))
}));

// Mock useStoreDetails to avoid the useState iteration error
jest.mock('@/utils/hooks/useStoreDetails', () => ({
  useStoreDetails: jest.fn(() => ({
    storeID: 'test-store-id',
    setStoreID: jest.fn(),
    storeRegion: 'test-region',
    setStoreRegion: jest.fn(),
    defaultRegion: 'default-region',
    setDefaultRegion: jest.fn()
  }))
}));

// Properly mock React hooks
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(),
}));

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: jest.fn(),
}));

jest.mock('@dxp-feed/algolia', () => ({
  ...jest.requireActual('@dxp-feed/algolia'),
  usePagination: jest.fn(),
  useHits: jest.fn(),
  useSortBy: jest.fn(),
}));

jest.mock('@dxp-feed/algolia', () => {
  const actual = jest.requireActual('@dxp-feed/algolia');
  return {
    ...actual,
    usePagination: jest.fn(),
    useHits: jest.fn(),
    useSortBy: jest.fn(),
  };
});
jest.mock('react', () => {
  const actualReact = jest.requireActual('react');
  return {
    ...actualReact,
    useState: jest.fn(),
  };
});
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
  useSearchParams: jest.fn(() => new URLSearchParams()),
}));

// Test data
const mockItems = [
  { objectID: '1', name: 'Product 1' },
  { objectID: '2', name: 'Product 2' },
];

// Mock the RefineContext
jest.mock('@/templates/provider/RefineContext', () => ({
  useRefine: jest.fn(() => ({
    refineFunctions: {
      brand: jest.fn(),
      category: jest.fn(),
      allergens: jest.fn(),
      flyer: jest.fn()
    }
  }))
}));

// Mock other hooks and components
jest.mock('@/templates/home/_components/Search/PopularSliderSection', () => 
  jest.fn(() => <div>PopularSliderSection</div>)
);

jest.mock('@/components/Common/PageContainer', () => 
  jest.fn(() => <div>PageContainer</div>)
);

jest.mock('@/templates/products/_components/HighlightMap', () => ({}));
jest.mock('html-react-parser', () => jest.fn(str => str));

describe('ProductGrid', () => {
  const mockItems = [
    { objectID: '1', name: 'Product 1' },
    { objectID: '2', name: 'Product 2' },
    { objectID: '3', name: 'Product 3' },
  ];

  // Mock implementations
  const mockSetColumnsx = jest.fn();
  const mockSetVisibleItems = jest.fn();
  const mockSetPendingItems = jest.fn();
  const mockSetIsAllProductCapture = jest.fn();
  const mockSetLastSentItems = jest.fn();
  const mockSetItems = jest.fn();

  const mockState = {
    algoliaDataSlice: { algoliaLoading: false },
    productsSlice: { 
      subcategory: 'Test Category',
      showHighlight: false,
      filter: [
        {
            "filter": "brand",
            "filterName": "Compliments",
            "filterValue": "Compliments"
        }
    ]
    },
    getProductAemDataSlice: { 
      itemOrder: [],
      NoProductFoundHeading: 'No products found',
      NoProductFoundText: 'Try adjusting your filters' 
    },
    adsSclice: { page: 'test' },
    algoliaSlice: {
      popularItems: {
        products: {
          hits: [{ id: 2, title: 'Popular Product' }], // Or mock products
        },
      },
    },
    // Add the missing selectedStore state
    selectedStore: {
      data: {
        id: 'test-store-id',
        name: 'Test Store',
        region: 'test-region'
      }
    }
  };

  const mockUseSelector = useSelector as jest.Mock;
  
  beforeEach(() => {
    // Reset all mocks
    jest.clearAllMocks();

    // Mock useState implementations in order
    (React.useState as jest.Mock)
      .mockImplementationOnce(() => [mockItems, mockSetItems]) // items state
      .mockImplementationOnce(() => [5, mockSetColumnsx]) // columnsx state
      .mockImplementationOnce(() => [new Set(), mockSetVisibleItems]) // visibleItems
      .mockImplementationOnce(() => [new Set(), mockSetPendingItems]) // pendingItems
      .mockImplementationOnce(() => [false, mockSetIsAllProductCapture]) // isAllProductCapture
      .mockImplementationOnce(() => [new Set(), mockSetLastSentItems]); // lastSentItems

    // Mock useSelector implementation
    mockUseSelector.mockImplementation((selector) => selector(mockState));

    // Mock Algolia hooks
    (usePagination as jest.Mock).mockReturnValue({ currentRefinement: 1 });
    (useHits as jest.Mock).mockReturnValue({ items: mockItems });
    (useSortBy as jest.Mock).mockReturnValue({
      options: [
        { label: 'Relevance', value: 'default' },
        { label: 'Price low to high', value: 'price_asc' },
        { label: 'Price high to low', value: 'price_desc' },
      ],
      currentRefinement: 'default',
    });

    // Mock getItems to return mockItems
    (getItems as jest.Mock) = jest.fn().mockReturnValue(mockItems);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', async () => {
    await act(async () => {
      render(<ProductGrid isSearchPage={false} />);
    });

    expect(screen.getByText('Test Category')).toBeInTheDocument();
  });

  it('displays the correct number of products', async () => {
    await act(async () => {
      render(<ProductGrid isSearchPage={false} />);
    });

    const cards = screen.getAllByText('OfferCard');
    expect(cards).toHaveLength(mockItems.length);
  });

  it('displays the category title when not on search page', async () => {
    await act(async () => {
      render(<ProductGrid isSearchPage={false} />);
    });

    expect(screen.getByText('Test Category')).toBeInTheDocument();
  });

  it('tracks visible items and sends analytics', async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <ProductGrid isSearchPage={false} />
        </Provider>
      );
    });
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    
    expect(mockSetVisibleItems).toHaveBeenCalled();
  });

  it('shows filter controls on mobile', async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <ProductGrid 
            isSearchPage={true} 
            searchQuery="test"
            toggleFilter={() => {}}
            toggleCategory={() => {}}
            toggleSort={() => {}}
          />
        </Provider>
      );
    });

    expect(screen.getByLabelText('Filter')).toBeInTheDocument();
    expect(screen.getByLabelText('Category')).toBeInTheDocument();
  });
});

describe('No Product Section', () => {
  const emptyMockItems: any[] = [];

  // Mock implementations
  const mockSetColumnsx = jest.fn();
  const mockSetVisibleItems = jest.fn();
  const mockSetPendingItems = jest.fn();
  const mockSetIsAllProductCapture = jest.fn();
  const mockSetLastSentItems = jest.fn();
  const mockSetItems = jest.fn();

  const mockState = {
    algoliaDataSlice: { algoliaLoading: false },
    productsSlice: { 
      subcategory: 'Test Category',
      showHighlight: false,
      filter: [] 
    },
    getProductAemDataSlice: { 
      itemOrder: [],
      NoProductFoundHeading: 'No products found',
      NoProductFoundText: 'Try adjusting your filters' 
    },
    adsSclice: { page: 'test' },
    algoliaSlice: {
      popularItems: {
        products: {
          hits: [{ id: 2, title: 'Popular Product' }],
        },
      },
    },
    // Add the missing selectedStore state
    selectedStore: {
      data: {
        id: 'test-store-id',
        name: 'Test Store',
        region: 'test-region'
      }
    }
  };

  const mockUseSelector = useSelector as jest.Mock;
  
  beforeEach(() => {
    jest.clearAllMocks();

    // Mock useState implementations for empty products scenario
    (React.useState as jest.Mock)
      .mockImplementationOnce(() => [emptyMockItems, mockSetItems]) // items state - empty
      .mockImplementationOnce(() => [5, mockSetColumnsx]) // columnsx state
      .mockImplementationOnce(() => [new Set(), mockSetVisibleItems]) // visibleItems
      .mockImplementationOnce(() => [new Set(), mockSetPendingItems]) // pendingItems
      .mockImplementationOnce(() => [false, mockSetIsAllProductCapture]) // isAllProductCapture
      .mockImplementationOnce(() => [new Set(), mockSetLastSentItems]); // lastSentItems

    // Mock useSelector implementation
    mockUseSelector.mockImplementation((selector) => selector(mockState));

    // Mock Algolia hooks to return empty results
    (usePagination as jest.Mock).mockReturnValue({ currentRefinement: 1 });
    (useHits as jest.Mock).mockReturnValue({ items: [] });
    (useSortBy as jest.Mock).mockReturnValue({
      options: [
        { label: 'Relevance', value: 'default' },
        { label: 'Price low to high', value: 'price_asc' },
        { label: 'Price high to low', value: 'price_desc' },
      ],
      currentRefinement: 'default',
    });

    // Mock getItems to return empty array
    (getItems as jest.Mock) = jest.fn().mockReturnValue([]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <ProductGrid isSearchPage={false} />
        </Provider>
      );
    });

    expect(screen.getByText('No products found')).toBeInTheDocument();
  });
});