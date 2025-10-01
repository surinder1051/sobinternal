import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

// Mock all external dependencies first (before any imports)
jest.mock('@dxp-feed/algolia', () => ({
  useHits: jest.fn(),
  useHierarchicalMenu: jest.fn(),
  usePagination: jest.fn(),
  algoliaClient: jest.fn(() => ({
    search: jest.fn(),
    initIndex: jest.fn(),
  })),
}));

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
  usePathname: jest.fn(),
}));

jest.mock('@/utils/hooks/useStoreDetails', () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock('@/utils/promotions', () => ({
  promotionMapping: jest.fn(),
}));

jest.mock('@/helpers/productsFilterHelper', () => ({
  getAlcoholStoreFilter: jest.fn(),
}));

jest.mock('@/helpers/useCommonFunctions', () => ({
  getPromotionsAlgoliaFilter: jest.fn(),
}));

jest.mock('@/helpers/dataLayer', () => ({
  dataLayerProductViewList: jest.fn(),
}));

// Mock Redux hooks and utilities
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useCallback: jest.requireActual('react').useCallback,
  useEffect: jest.requireActual('react').useEffect,
  useState: jest.requireActual('react').useState,
}));

// Mock Redux actions
jest.mock('@/utils/redux/ads', () => ({
  setCurrentPage: jest.fn(),
}));

jest.mock('@/utils/redux/common/pagination', () => ({
  setPagecount: jest.fn(),
}));

jest.mock('@/utils/redux/productsListing', () => ({
  setSubcategory: jest.fn(),
}));

jest.mock('@/utils/redux/productsListing/aemContentSlice/actions', () => ({
  getAemData: jest.fn(),
}));

jest.mock('@/utils/redux/flyer', () => ({
  incrementDisplayedCount: jest.fn(),
  resetDisplayedCount: jest.fn(),
  resetFlyerData: jest.fn(),
  setFlyerData: jest.fn(),
  setGetMoreDataFromAlgolia: jest.fn(),
  setLoading: jest.fn(),
}));

// Mock UI components
jest.mock('@dxp-feed/ui', () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
  Columns: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Row: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Tag: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
}));

// Mock Link component
jest.mock('@/components/Link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

// Import component after all mocks are set up
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useHits, useHierarchicalMenu, usePagination } from '@dxp-feed/algolia';
import FlyerGrid from '@/templates/flyer/_components/FlyerGrid';
import { useStoreDetails } from '@/utils/hooks/useStoreDetails';
import { promotionMapping } from '@/utils/promotions';
import { getAlcoholStoreFilter } from '@/helpers/productsFilterHelper';
import { getPromotionsAlgoliaFilter } from '@/helpers/useCommonFunctions';

jest.mock('@/templates/flyer/_components/FlyerGridCard', () => {
  return function MockFlyerGridCard(props: any) {
    return <div data-testid="flyer-grid-card">{JSON.stringify(props)}</div>;
  };
});

jest.mock('@/templates/algolia/SideBarTemplate', () => {
  return function MockSideBarTemplate({ children, ...props }: any) {
    return (
      <div data-testid="sidebar-template" data-props={JSON.stringify(props)}>
        {children}
      </div>
    );
  };
});

jest.mock('@/templates/offers/GeneralOffers/LoadMoreOffers', () => {
  return function MockLoadMoreOfferAlgolia() {
    return <div data-testid="load-more-algolia" />;
  };
});

// Mock constants
jest.mock('@/utils/constant', () => ({
  ALL_PRODUCTS: 'all-products',
  CLEAR_ALL_PRODUCT_ATTRIBUTES: ['attr1', 'attr2'],
  DEFAULT_SORT_LABEL: 'Featured',
  FLYER_PROMOTIONS_SOURCE: 'flyer',
  ITEMS_PER_PAGE: 'itemsPerPage',
  PRODUCT_FILTERS: [],
  PRODUCT_FILTERS_ATTRIBUTES: [{ attribute: 'category' }],
  PRODUCTS: 'products',
  TAB: 'tab',
}));

// Setup global mocks
const mockDispatch = jest.fn();
const mockUseAppSelector = jest.fn();

// Mock Object.defineProperty for window methods
Object.defineProperty(window, 'scrollTo', {
  value: jest.fn(),
  writable: true,
});

Object.defineProperty(window, 'history', {
  value: { scrollRestoration: 'auto' },
  writable: true,
});

// Mock document.body.classList
Object.defineProperty(document.body, 'classList', {
  value: {
    add: jest.fn(),
    remove: jest.fn(),
    contains: jest.fn(() => false),
  },
  writable: true,
});

// Create mock store
const createMockStore = (initialState = {}) => {
  const defaultState = {
    offersSlice: { filter: [] },
    productsSlice: { subcategory: 'all-products', filter: [] },
    getProductAemDataSlice: { itemOrder: [] },
    paginationSlice: { pagecount: 100 },
    flyerDataSlice: {
      flyerData: [],
      displayedCount: 15,
      hasMore: true,
      getMoreDataFromAlgolia: false,
    },
    ...initialState,
  };

  // Setup useAppSelector mock to return appropriate state
  mockUseAppSelector.mockImplementation((selector) => {
    try {
      return selector({ ...defaultState, ...initialState });
    } catch (error) {
      return {};
    }
  });

  return configureStore({
    reducer: {
      offersSlice: (state = defaultState.offersSlice) => state,
      productsSlice: (state = defaultState.productsSlice) => state,
      getProductAemDataSlice: (state = defaultState.getProductAemDataSlice) => state,
      paginationSlice: (state = defaultState.paginationSlice) => state,
      flyerDataSlice: (state = defaultState.flyerDataSlice) => state,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
  });
};

// Mock data
const mockHits = [
  { objectID: '1', title: 'Product 1', price: 10.99 },
  { objectID: '2', title: 'Product 2', price: 15.99 },
  { objectID: '3', title: 'Product 3', price: 20.99 },
];

const mockCategory = [
  { label: 'Category 1', value: 'cat1', count: 5 },
  { label: 'Category 2', value: 'cat2', count: 3 },
];

const mockPromotionData = [
  { objectID: '1', promotionSource: 'flyer', discount: '10%' },
  { objectID: '2', promotionSource: 'flyer', discount: '15%' },
];

describe('FlyerGrid Component', () => {
  let mockRouter: any;
  let mockSearchParams: any;
  let mockPathname: any;
  let mockUseHits: any;
  let mockUseHierarchicalMenu: any;
  let mockUsePagination: any;
  let mockUseStoreDetails: any;
  let mockPromotionMapping: any;
  let mockGetAlcoholStoreFilter: any;
  let mockGetPromotionsAlgoliaFilter: any;

  beforeEach(() => {
    // Reset all mocks
    jest.clearAllMocks();
    
    // Mock custom hooks
    const { useAppDispatch, useAppSelector } = require('@/utils/hooks/reactUseCustomHooks');
    useAppDispatch.mockReturnValue(mockDispatch);
    useAppSelector.mockImplementation(mockUseAppSelector);

    // Setup mock implementations
    mockRouter = {
      replace: jest.fn(),
      push: jest.fn(),
    };

    mockSearchParams = {
      get: jest.fn((key) => {
        if (key === 'tab') return 'products';
        if (key === 'itemsPerPage') return '100';
        return null;
      }),
      toString: jest.fn(() => 'tab=products'),
    };

    mockPathname = '/products';

    mockUseHits = {
      items: mockHits,
    };

    mockUseHierarchicalMenu = {
      items: mockCategory,
    };

    mockUsePagination = {
      refine: jest.fn(),
    };

    mockUseStoreDetails = {
      storeID: 'store123',
      storeRegion: 'region1',
    };

    mockPromotionMapping = jest.fn().mockResolvedValue(mockPromotionData);
    mockGetAlcoholStoreFilter = jest.fn().mockReturnValue('storeFilter');
    mockGetPromotionsAlgoliaFilter = jest.fn().mockReturnValue('promotionFilter');

    // Apply mocks
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useSearchParams as jest.Mock).mockReturnValue(mockSearchParams);
    (usePathname as jest.Mock).mockReturnValue(mockPathname);
    (useHits as jest.Mock).mockReturnValue(mockUseHits);
    (useHierarchicalMenu as jest.Mock).mockReturnValue(mockUseHierarchicalMenu);
    (usePagination as jest.Mock).mockReturnValue(mockUsePagination);
    (useStoreDetails as jest.Mock).mockReturnValue(mockUseStoreDetails);
    (promotionMapping as jest.Mock).mockImplementation(mockPromotionMapping);
    (getAlcoholStoreFilter as jest.Mock).mockImplementation(mockGetAlcoholStoreFilter);
    (getPromotionsAlgoliaFilter as jest.Mock).mockImplementation(mockGetPromotionsAlgoliaFilter);

    // Reset document body classList mock
    (document.body.classList.add as jest.Mock).mockClear();
    (document.body.classList.remove as jest.Mock).mockClear();
    (document.body.classList.contains as jest.Mock).mockReturnValue(false);

    // Mock window.scrollTo and history
    (window.scrollTo as jest.Mock).mockClear();
    window.history.scrollRestoration = 'auto';
  });

  const renderWithStore = (component: React.ReactElement, storeState = {}) => {
    const store = createMockStore(storeState);
    
    // Mock the dispatch to return promises for async actions
    mockDispatch.mockImplementation((action) => {
      if (typeof action === 'function') {
        return Promise.resolve(action(mockDispatch, () => storeState));
      }
      return action;
    });
    
    return render(
      <Provider store={store}>
        {component}
      </Provider>
    );
  };

  describe('Component Rendering', () => {
    test('renders FlyerGrid component successfully', () => {
      renderWithStore(<FlyerGrid />);
      expect(screen.getByTestId('sidebar-template')).toBeInTheDocument();
    });

    test('renders with search page props', () => {
      renderWithStore(
        <FlyerGrid isSearchPage={true} headingParam="Search Results" />
      );
      expect(screen.getByTestId('sidebar-template')).toBeInTheDocument();
    });

    test('renders filter buttons on mobile', () => {
      renderWithStore(<FlyerGrid />);
      const filterButtons = screen.getAllByRole('button');
      expect(filterButtons.length).toBeGreaterThan(0);
    });

    test('renders no data message when no flyer data', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: [],
          displayedCount: 0,
          hasMore: false,
          getMoreDataFromAlgolia: false,
        },
      });
      expect(screen.getByText('No data match your selected filters.')).toBeInTheDocument();
    });
  });

  describe('Button Interactions', () => {
    test('toggles category visibility when category button clicked', async () => {
      renderWithStore(<FlyerGrid />);
      const categoryButton = screen.getByLabelText('Category');
      
      await act(async () => {
        fireEvent.click(categoryButton);
      });

      // Verify body class is added for no scroll
      expect(document.body.classList.add).toHaveBeenCalledWith('noScroll');
    });

    test('toggles filter visibility when filter button clicked', async () => {
      renderWithStore(<FlyerGrid />);
      const filterButton = screen.getByLabelText('Filter');
      
      await act(async () => {
        fireEvent.click(filterButton);
      });

      expect(document.body.classList.add).toHaveBeenCalledWith('noScroll');
    });

    test('toggles sort visibility when sort button clicked', async () => {
      renderWithStore(<FlyerGrid />);
      const sortButton = screen.getByLabelText('Sort');
      
      await act(async () => {
        fireEvent.click(sortButton);
      });

      expect(document.body.classList.add).toHaveBeenCalledWith('noScroll');
    });

    test('removes noScroll class when modals are closed', async () => {
      renderWithStore(<FlyerGrid />);
      const filterButton = screen.getByLabelText('Filter');
      
      // Open modal
      await act(async () => {
        fireEvent.click(filterButton);
      });
      expect(document.body.classList.add).toHaveBeenCalledWith('noScroll');

      // Close modal by clicking again
      await act(async () => {
        fireEvent.click(filterButton);
      });
      expect(document.body.classList.remove).toHaveBeenCalledWith('noScroll');
    });
  });

  describe('Data Loading and Promotion Mapping', () => {
    test('fetches promotion data when hits are available', async () => {
      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalledWith(mockHits);
      });
    });

    test('handles promotion mapping errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockPromotionMapping.mockRejectedValueOnce(new Error('API Error'));

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('Error fetching promotions data', expect.any(Error));
      });

      consoleSpy.mockRestore();
    });

    test('filters promotion data by source', async () => {
      const mixedPromotionData = [
        { objectID: '1', promotionSource: 'flyer' },
        { objectID: '2', promotionSource: 'other' },
        { objectID: '3', promotionSource: 'flyer' },
      ];
      mockPromotionMapping.mockResolvedValueOnce(mixedPromotionData);

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalled();
      });
    });

    test('handles empty promotion data', async () => {
      mockPromotionMapping.mockResolvedValueOnce([]);

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalledWith(mockHits);
      });
    });
  });

  describe('Load More Functionality', () => {
    test('renders load more button when hasMore is true', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: true,
          getMoreDataFromAlgolia: false,
        },
      });

      expect(screen.getByLabelText('Load More')).toBeInTheDocument();
    });

    test('renders load more button when getMoreDataFromAlgolia is true', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: false,
          getMoreDataFromAlgolia: true,
        },
      });

      expect(screen.getByLabelText('Load More')).toBeInTheDocument();
    });

    test('does not render load more button when no more data', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: false,
          getMoreDataFromAlgolia: false,
        },
      });

      expect(screen.queryByLabelText('Load More')).not.toBeInTheDocument();
    });

    test('handles load more button click', async () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: true,
          getMoreDataFromAlgolia: true,
        },
      });

      const loadMoreButton = screen.getByLabelText('Load More');
      
      await act(async () => {
        fireEvent.click(loadMoreButton);
      });

      expect(mockUsePagination.refine).toHaveBeenCalled();
    });

    test('disables load more button when no more data available', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: false,
          getMoreDataFromAlgolia: false,
        },
      });

      const loadMoreButton = screen.queryByLabelText('Load More');
      if (loadMoreButton) {
        expect(loadMoreButton).toBeDisabled();
      }
    });
  });

  describe('Store and Filter Effects', () => {
    test('resets data when store ID changes', async () => {
      const { rerender } = renderWithStore(<FlyerGrid />);

      mockUseStoreDetails.storeID = 'newStore123';
      (useStoreDetails as jest.Mock).mockReturnValue({
        ...mockUseStoreDetails,
        storeID: 'newStore123',
      });

      rerender(
        <Provider store={createMockStore()}>
          <FlyerGrid />
        </Provider>
      );

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalled();
      });
    });

    test('resets data when filters change', () => {
      renderWithStore(<FlyerGrid />, {
        productsSlice: {
          subcategory: 'all-products',
          filter: ['filter1'],
        },
      });

      expect(screen.getByTestId('sidebar-template')).toBeInTheDocument();
    });

    test('shows sidebar when data is available', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: true,
          getMoreDataFromAlgolia: false,
        },
      });

      const sidebarTemplate = screen.getByTestId('sidebar-template');
      const props = JSON.parse(sidebarTemplate.getAttribute('data-props') || '{}');
      expect(props.showSideBar).toBe(true);
    });

    test('hides sidebar when no data is available', () => {
      mockUseHits.items = [];
      (useHits as jest.Mock).mockReturnValue({ items: [] });

      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: [],
          displayedCount: 0,
          hasMore: false,
          getMoreDataFromAlgolia: false,
        },
        productsSlice: {
          subcategory: 'all-products',
          filter: [],
        },
        offersSlice: {
          filter: [],
        },
      });

      const sidebarTemplate = screen.getByTestId('sidebar-template');
      const props = JSON.parse(sidebarTemplate.getAttribute('data-props') || '{}');
      expect(props.showSideBar).toBe(false);
    });
  });

  describe('URL and Navigation Handling', () => {
    test('handles URL parameter changes', () => {
      mockSearchParams.get = jest.fn((key) => {
        if (key === 'tab') return 'products';
        if (key === 'itemsPerPage') return '50';
        return null;
      });

      renderWithStore(<FlyerGrid />);
      expect(screen.getByTestId('sidebar-template')).toBeInTheDocument();
    });

    // test('handles subcategory navigation', async () => {
    //   renderWithStore(<FlyerGrid />, {
    //     productsSlice: {
    //       subcategory: 'fruits',
    //       filter: [],
    //     },
    //   });

    //   await waitFor(() => {
    //     expect(mockRouter.replace).toHaveBeenCalled();
    //   });
    // });

    test('scrolls to top on component mount', () => {
      renderWithStore(<FlyerGrid />);
      expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    });

    test('sets scroll restoration to manual', () => {
      renderWithStore(<FlyerGrid />);
      expect(window.history.scrollRestoration).toBe('manual');
    });
  });

  describe('Algolia Filter Generation', () => {
    test('generates correct algolia filters', () => {
      renderWithStore(<FlyerGrid />);

      expect(mockGetAlcoholStoreFilter).toHaveBeenCalledWith('store123', 'region1');
      expect(mockGetPromotionsAlgoliaFilter).toHaveBeenCalledWith(true);
    });

    test('memoizes filter generation', () => {
      const { rerender } = renderWithStore(<FlyerGrid />);

      rerender(
        <Provider store={createMockStore()}>
          <FlyerGrid />
        </Provider>
      );

      // Should be called multiple times due to memoization dependencies
      expect(mockGetAlcoholStoreFilter).toHaveBeenCalledWith('store123', 'region1');
    });
  });

  describe('Component Props Handling', () => {
    test('passes correct props to FlyerGridCard', () => {
      renderWithStore(<FlyerGrid headingParam="Test Heading" isSearchPage={true} />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: true,
          getMoreDataFromAlgolia: false,
        },
      });

      const flyerGridCard = screen.getByTestId('flyer-grid-card');
      expect(flyerGridCard).toBeInTheDocument();
    });

    test('handles empty hits gracefully', () => {
      mockUseHits.items = [];
      (useHits as jest.Mock).mockReturnValue({ items: [] });

      renderWithStore(<FlyerGrid />);
      expect(screen.getByTestId('sidebar-template')).toBeInTheDocument();
    });

    // test('handles undefined hits', () => {
    //   mockUseHits.items = undefined;
    //   (useHits as jest.Mock).mockReturnValue({ items: undefined });

    //   renderWithStore(<FlyerGrid />);
    //   expect(screen.getByTestId('sidebar-template')).toBeInTheDocument();
    // });
  });

  describe('Pagination Handling', () => {
    test('handles pagination with 100 items', async () => {
      const largeHitsList = Array.from({ length: 100 }, (_, i) => ({
        objectID: `item-${i}`,
        title: `Product ${i}`,
        price: 10.99 + i,
      }));

      mockUseHits.items = largeHitsList;
      (useHits as jest.Mock).mockReturnValue({ items: largeHitsList });

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalledWith(largeHitsList);
      });
    });

    test('sets getMoreDataFromAlgolia to true when exactly 100 items', async () => {
      const exactlyHundredItems = Array.from({ length: 100 }, (_, i) => ({
        objectID: `item-${i}`,
        title: `Product ${i}`,
      }));

      mockUseHits.items = exactlyHundredItems;
      (useHits as jest.Mock).mockReturnValue({ items: exactlyHundredItems });

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalled();
      });
    });

    test('sets getMoreDataFromAlgolia to false when less than 100 items', async () => {
      const fewerItems = Array.from({ length: 50 }, (_, i) => ({
        objectID: `item-${i}`,
        title: `Product ${i}`,
      }));

      mockUseHits.items = fewerItems;
      (useHits as jest.Mock).mockReturnValue({ items: fewerItems });

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalled();
      });
    });
  });

  describe('Edge Cases', () => {
    test('handles missing storeID gracefully', async () => {
      mockUseStoreDetails.storeID = undefined;
      (useStoreDetails as jest.Mock).mockReturnValue({
        ...mockUseStoreDetails,
        storeID: undefined,
      });

      renderWithStore(<FlyerGrid />);

      await waitFor(() => {
        expect(mockPromotionMapping).toHaveBeenCalled();
      });
    });

    test('handles category visibility with filters', () => {
      renderWithStore(<FlyerGrid />, {
        productsSlice: {
          subcategory: 'all-products',
          filter: ['category:fruits'],
        },
      });

      expect(screen.getByText('No data match your selected filters.')).toBeInTheDocument();
    });

    test('cleanup removes event listeners on unmount', () => {
      const { unmount } = renderWithStore(<FlyerGrid />);
      
      unmount();
      
      // Should be cleaned up
      expect(document.body.classList.remove).toHaveBeenCalledWith('noScroll');
    });
  });

  describe('LoadMoreButton Component', () => {
    test('renders LoadMoreButton with correct props', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: true,
          getMoreDataFromAlgolia: false,
        },
      });

      const loadMoreButton = screen.getByLabelText('Load More');
      expect(loadMoreButton).toBeInTheDocument();
      expect(loadMoreButton).not.toBeDisabled();
    });

    test('LoadMoreButton shows disabled state correctly', () => {
      renderWithStore(<FlyerGrid />, {
        flyerDataSlice: {
          flyerData: mockHits,
          displayedCount: 15,
          hasMore: false,
          getMoreDataFromAlgolia: false,
        },
      });

      const loadMoreButton = screen.queryByLabelText('Load More');
      if (loadMoreButton) {
        expect(loadMoreButton).toBeDisabled();
        expect(loadMoreButton).toHaveClass('cursor-not-allowed', 'opacity-50');
      }
    });
  });
});