import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import FreshBread, { fetchProductsAEMData } from '../../../templates/home/_components/Content/FreshBread';
import { ProductType } from '@/utils/types/product';

// Mock external dependencies
jest.mock('@/components/Link', () => {
  return function MockLink({ children, href, className, target, ...props }: any) {
    return (
      <a 
        href={href} 
        className={className} 
        target={target}
        data-testid="mock-link"
        {...props}
      >
        {children}
      </a>
    );
  };
});

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as, className, ...props }: any) => {
    const Component = as || 'div';
    return <Component className={className} {...props}>{children}</Component>;
  }
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as, className, ...props }: any) => {
    const Component = as || 'span';
    return <Component className={className} {...props}>{children}</Component>;
  }
}));

jest.mock('@dxp-feed/ui/Button', () => ({
  Button: ({ children, variant, asChild, className, ...props }: any) => {
    if (asChild) {
      return <div className={className} data-variant={variant} {...props}>{children}</div>;
    }
    return (
      <button className={className} data-variant={variant} {...props}>
        {children}
      </button>
    );
  }
}));

jest.mock('@/components/OfferCard', () => {
  return function MockOfferCard({ 
    item, 
    onVisibilityChange, 
    viewItemList, 
    viewItemListId, 
    datalayerTitle, 
    itemPosition,
    isUnoptimized 
  }: any) {
    React.useEffect(() => {
      // Simulate visibility change after component mounts
      setTimeout(() => {
        onVisibilityChange?.(item, true);
      }, 100);
    }, [item, onVisibilityChange]);

    return (
      <div 
        data-testid={`offer-card-${item.objectID}`}
        data-view-item-list={viewItemList}
        data-view-item-list-id={viewItemListId}
        data-datalayer-title={datalayerTitle}
        data-item-position={itemPosition}
        data-is-unoptimized={isUnoptimized}
      >
        <div data-testid="product-title">{item.title}</div>
        <div data-testid="product-id">{item.objectID}</div>
      </div>
    );
  };
});

jest.mock('@/components/CropImage', () => {
  return function MockCroppedImage({ src, width, height, className, alt, ...props }: any) {
    return (
      <img 
        src={src} 
        width={width} 
        height={height} 
        className={className} 
        alt={alt}
        data-testid="cropped-image"
        {...props}
      />
    );
  };
});

jest.mock('@/helpers/gpt', () => {
  return function MockAdSlot({ Fallback, id }: any) {
    return (
      <div data-testid="ad-slot" data-ad-id={id}>
        {Fallback}
      </div>
    );
  };
});

// Mock services and hooks
jest.mock('@/services/algolia', () => ({
  searchBySingleIndex: jest.fn(),
}));

jest.mock('@/utils/hooks/useStoreDetails', () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
}));

// Mock helpers
jest.mock('@/helpers/dataLayer', () => ({
  dataLayerProductViewList: jest.fn(),
}));

jest.mock('@/helpers/productsFilterHelper', () => ({
  formatCategoryForURL: jest.fn((url: string) => `/formatted${url}`),
  getAlcoholStoreFilter: jest.fn((storeId: string, region: string) => `storeId:"${storeId}"`),
}));

// Mock constants
jest.mock('@/services/algolia/config', () => ({
  ALGOLIA_INDEXES: {
    PRODUCTS: {
      PRIMARY_INDEX: 'test_products_index',
    },
  },
}));

jest.mock('@/utils/adsTempConstant', () => ({
  adsScript: {
    'test-page': {
      AdCard: {
        id: 'test-ad-id',
      },
    },
  },
}));

jest.mock('@/utils/constant', () => ({
  AemHost: 'https://test-aem-host.com',
}));

// Mock console.log to avoid noise in tests
const originalConsoleLog = console.log;
beforeAll(() => {
  console.log = jest.fn();
});

afterAll(() => {
  console.log = originalConsoleLog;
});

// Create mock store
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      gigyaslice: (state = {}, action) => state,
      adsSclice: (state = {}, action) => state,
    },
    preloadedState: initialState,
  });
};

// Mock hooks
const mockUseStoreDetails = require('@/utils/hooks/useStoreDetails').useStoreDetails;
const mockUseAppSelector = require('@/utils/hooks/reactUseCustomHooks').useAppSelector;
const mockSearchBySingleIndex = require('@/services/algolia').searchBySingleIndex;
const mockDataLayerProductViewList = require('@/helpers/dataLayer').dataLayerProductViewList;
const mockFormatCategoryForURL = require('@/helpers/productsFilterHelper').formatCategoryForURL;
const mockGetAlcoholStoreFilter = require('@/helpers/productsFilterHelper').getAlcoholStoreFilter;

// Mock data
const mockColumnControl = {
  'column-1': {
    ':items': {
      bscards: {
        heading: 'Fresh Bread Daily',
        description: '<p>Enjoy our freshly baked bread selection</p>',
        image: '/content/dam/bread-image.jpg',
        ctaList: [
          {
            link: '/bakery',
            linkTitle: 'Shop Bakery',
            target: '_self',
            ariaLabel: 'Shop fresh bakery items',
          },
        ],
      },
    },
  },
};

const mockProductIds = ['12345', '67890', '11111'];

const mockProductsData: ProductType[] = [];

const mockAlgoliaResponse = {
  hits: mockProductsData,
  nbHits: 3,
  page: 0,
  nbPages: 1,
};

const mockState = {
  gigyaslice: {
    isLoading: false,
  },
  adsSclice: {
    page: 'test-page',
  },
};

const defaultProps = {
  columnControl: mockColumnControl,
  productIds: mockProductIds,
  displayedFrom: 'categoryPage',
  sectionTitle: 'Fresh Bread Section',
};

describe('FreshBread Component', () => {
  let store: any;

  beforeEach(() => {
    store = createMockStore(mockState);

    mockUseStoreDetails.mockReturnValue({
      storeID: 'test-store-123',
      storeRegion: 'test-region',
    });

    mockUseAppSelector.mockImplementation((selector: any) => selector(mockState));

    mockSearchBySingleIndex.mockResolvedValue(mockAlgoliaResponse);
    mockDataLayerProductViewList.mockClear();
    mockFormatCategoryForURL.mockImplementation((url: string) => `/formatted${url}`);
    mockGetAlcoholStoreFilter.mockReturnValue('storeId:"test-store-123"');

    jest.clearAllMocks();
  });

  describe('Component Rendering', () => {

    it('should apply correct CSS classes', () => {
      render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      const mainContainer = screen.getByText('Fresh Bread Daily').closest('.recipes-outer-section');
      expect(mainContainer).toHaveClass('recipes-outer-section', 'bg-brandWhite');
    });
  });

  describe('Data Fetching', () => {
    it('should handle empty productIds array', async () => {
      const emptyProps = { ...defaultProps, productIds: [] };

      render(
        <Provider store={store}>
          <FreshBread {...emptyProps} />
        </Provider>
      );

      await waitFor(() => {
        expect(mockSearchBySingleIndex).not.toHaveBeenCalled();
      });
    });

    it('should handle undefined productIds', async () => {
      const undefinedProps = { ...defaultProps, productIds: undefined };

      render(
        <Provider store={store}>
          <FreshBread {...undefinedProps} />
        </Provider>
      );

      await waitFor(() => {
        expect(mockSearchBySingleIndex).not.toHaveBeenCalled();
      });
    });

    it('should handle API errors gracefully', async () => {
      mockSearchBySingleIndex.mockRejectedValue(new Error('API Error'));

      render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      await waitFor(() => {
        expect(mockSearchBySingleIndex).toHaveBeenCalled();
      });

      // Should not crash and render other content
      expect(screen.getByText('Fresh Bread Daily')).toBeInTheDocument();
    });
  });

  describe('Loading State', () => {
    it('should not render products when loading', () => {
      const loadingState = {
        ...mockState,
        gigyaslice: { isLoading: true },
      };

      mockUseAppSelector.mockImplementation((selector: any) => selector(loadingState));

      render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      expect(screen.queryByTestId('offer-card-12345')).not.toBeInTheDocument();
      expect(screen.getByText('Fresh Bread Daily')).toBeInTheDocument(); // Other content should still render
    });
  });

  describe('CTA Link Behavior', () => {
    it('should render CTA link with correct href for regular pages', () => {
      render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      const ctaLink = screen.getByTestId('mock-link');
      expect(ctaLink).toHaveAttribute('href', '/bakery');
      expect(ctaLink).toHaveAttribute('target', '_self');
      expect(ctaLink).toHaveAttribute('aria-label', 'Shop fresh bakery items');
    });

    it('should format URL for homeContentPage', () => {
      const homeProps = {
        ...defaultProps,
        displayedFrom: 'homeContentPage',
      };

      render(
        <Provider store={store}>
          <FreshBread {...homeProps} />
        </Provider>
      );

      const ctaLink = screen.getByTestId('mock-link');
      expect(ctaLink).toHaveAttribute('href', '/formatted/bakery');
      expect(mockFormatCategoryForURL).toHaveBeenCalledWith('/bakery');
    });

    it('should handle missing CTA link gracefully', () => {
      const propsWithoutCTA = {
        ...defaultProps,
        columnControl: {
          'column-1': {
            ':items': {
              bscards: {
                heading: 'Fresh Bread Daily',
                description: '<p>Enjoy our freshly baked bread selection</p>',
                image: '/content/dam/bread-image.jpg',
                ctaList: [], // Empty CTA list
              },
            },
          },
        },
      };

      render(
        <Provider store={store}>
          <FreshBread {...propsWithoutCTA} />
        </Provider>
      );

      expect(screen.queryByTestId('mock-link')).not.toBeInTheDocument();
    });
  });

  describe('Content Parsing', () => {
    it('should parse HTML description correctly', () => {
      render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      expect(screen.getByText('Enjoy our freshly baked bread selection')).toBeInTheDocument();
    });

    it('should handle empty description', () => {
      const propsWithEmptyDesc = {
        ...defaultProps,
        columnControl: {
          'column-1': {
            ':items': {
              bscards: {
                ...mockColumnControl['column-1'][':items'].bscards,
                description: '',
              },
            },
          },
        },
      };

      render(
        <Provider store={store}>
          <FreshBread {...propsWithEmptyDesc} />
        </Provider>
      );

      expect(screen.getByText('Fresh Bread Daily')).toBeInTheDocument();
      // Description should be empty but not crash
    });

    it('should handle missing description', () => {
      const propsWithoutDesc = {
        ...defaultProps,
        columnControl: {
          'column-1': {
            ':items': {
              bscards: {
                ...mockColumnControl['column-1'][':items'].bscards,
                description: undefined,
              },
            },
          },
        },
      };

      render(
        <Provider store={store}>
          <FreshBread {...propsWithoutDesc} />
        </Provider>
      );

      expect(screen.getByText('Fresh Bread Daily')).toBeInTheDocument();
    });
  });

  describe('Store Dependencies', () => {
    it('should refetch data when storeID changes', async () => {
      const { rerender } = render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      await waitFor(() => {
        expect(mockSearchBySingleIndex).toHaveBeenCalledTimes(1);
      });

      // Change store ID
      mockUseStoreDetails.mockReturnValue({
        storeID: 'different-store-456',
        storeRegion: 'test-region',
      });

      rerender(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      await waitFor(() => {
        expect(mockSearchBySingleIndex).toHaveBeenCalledTimes(2);
      });
    });

    it('should include store filter in Algolia query', async () => {
      render(
        <Provider store={store}>
          <FreshBread {...defaultProps} />
        </Provider>
      );

      await waitFor(() => {
        expect(mockGetAlcoholStoreFilter).toHaveBeenCalledWith('test-store-123', 'test-region');
        expect(mockSearchBySingleIndex).toHaveBeenCalledWith({
          indexName: 'test_products_index',
          searchParams: {
            filters: expect.stringContaining('storeId:"test-store-123"'),
          },
        });
      });
    });
  });
});

describe('fetchProductsAEMData function', () => {
  beforeEach(() => {
    mockSearchBySingleIndex.mockClear();
  });

  it('should fetch products data correctly', async () => {
    const productIds = ['123', '456', '789'];
    const storeID = 'test-store';
    
    mockSearchBySingleIndex.mockResolvedValue({
      hits: mockProductsData,
      nbHits: 3,
      page: 0,
      nbPages: 1,
    });

    const result = await fetchProductsAEMData(productIds, storeID);

    expect(mockSearchBySingleIndex).toHaveBeenCalledWith({
      indexName: 'test_products_index',
      searchParams: {
        filters: '(articleNumber:123 OR articleNumber:456 OR articleNumber:789) AND storeId:"test-store" AND isMassOffers:false AND isVisible:true',
      },
    });

    expect(result).toEqual(mockProductsData);
  });

  it('should return undefined for empty productIds array', async () => {
    const result = await fetchProductsAEMData([], 'test-store');
    expect(result).toBeUndefined();
    expect(mockSearchBySingleIndex).not.toHaveBeenCalled();
  });

  it('should return undefined for non-array productIds', async () => {
    const result = await fetchProductsAEMData(null, 'test-store');
    expect(result).toBeUndefined();
    expect(mockSearchBySingleIndex).not.toHaveBeenCalled();
  });

  it('should limit results to 6 items', async () => {
    const largeProductList = Array.from({ length: 10 }, (_, i) => ({
      objectID: `product-${i}`,
      title: `Product ${i}`,
    }));

    mockSearchBySingleIndex.mockResolvedValue({
      hits: largeProductList,
      nbHits: 10,
      page: 0,
      nbPages: 1,
    });

    const result = await fetchProductsAEMData(['1', '2', '3'], 'test-store');
    expect(result).toHaveLength(6);
  });

  it('should handle API errors gracefully', async () => {
    mockSearchBySingleIndex.mockRejectedValue(new Error('API Error'));

    const result = await fetchProductsAEMData(['123'], 'test-store');
    expect(result).toBeUndefined();
  });

  it('should handle empty hits array', async () => {
    mockSearchBySingleIndex.mockResolvedValue({
      hits: [],
      nbHits: 0,
      page: 0,
      nbPages: 0,
    });

    const result = await fetchProductsAEMData(['123'], 'test-store');
    expect(result).toEqual([]);
  });
});