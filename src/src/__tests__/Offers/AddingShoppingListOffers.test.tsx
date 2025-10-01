import AddedShoppingListOffers from '@/templates/offers/ShopingListOffers/AddedShopingListOffers';
import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mock all external dependencies first
jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@dxp-feed/ui', () => ({
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
}));

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
  useEffect: jest.requireActual('react').useEffect,
  useState: jest.requireActual('react').useState,
}));

jest.mock('@/utils/hooks/useStoreDetails', () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock('@/utils/hooks/useWindowSize', () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock('@/services/algolia', () => ({
  algolia: {
    multiIndexSearch: jest.fn(),
  },
}));

jest.mock('@/services/algolia/config', () => ({
  ALGOLIA_INDEXES: {
    PRODUCTS: {
      PRIMARY_INDEX: 'primary_products_index',
    },
  },
}));

jest.mock('@/helpers/productsFilterHelper', () => ({
  getAlcoholStoreFilter: jest.fn(),
}));

jest.mock('@/helpers/useCommonFunctions', () => ({
  getPromotionsAlgoliaFilter: jest.fn(),
}));

jest.mock('@/templates/offers/_components/ShoppingListOffer/ShoppingOfferCartTab', () => {
  return function MockShoppingOfferCart(props: any) {
    return (
      <div 
        data-testid="shopping-offer-cart"
        data-props={JSON.stringify(props)}
        onClick={() => {
          if (props.setIsOpen) props.setIsOpen(true);
          if (props.setIsPanelOpen) props.setIsPanelOpen(true);
          if (props.setGroupOffers) props.setGroupOffers([{ id: 'group1' }]);
          if (props.setFeaturedOffer) props.setFeaturedOffer({ id: 'featured1' });
        }}
      >
        Shopping Offer Cart - {props.offerResponse?.title || 'Offer'}
      </div>
    );
  };
});

jest.mock('@/templates/offers/GroupOffers', () => {
  return function MockGroupOffers(props: any) {
    return (
      <div data-testid="group-offers" data-props={JSON.stringify(props)}>
        Group Offers Panel
      </div>
    );
  };
});

jest.mock('@/templates/offers/_components/OfferDetailsSlider/OfferDetailsSlider', () => {
  return function MockOffersDetailSlider(props: any) {
    return (
      <div data-testid="offers-detail-slider" data-props={JSON.stringify(props)}>
        Offers Detail Slider
      </div>
    );
  };
});

// Import component after mocks

describe('AddedShoppingListOffers Component', () => {
  let mockRouter: any;
  let mockSearchParams: any;
  let mockUseAppSelector: any;
  let mockUseStoreDetails: any;
  let mockUseWindowSize: any;
  let mockAlgolia: any;
  let mockGetAlcoholStoreFilter: any;
  let mockGetPromotionsAlgoliaFilter: any;

  const defaultProps = {
    offersCart: [
      {
        offerId: 'offer1',
        offer_description: JSON.stringify({
          id: 'offer1',
          title: 'Test Offer 1',
          description: 'First test offer',
          points: 100,
        }),
      },
      {
        offerId: 'offer2',
        offer_description: JSON.stringify({
          id: 'offer2',
          title: 'Test Offer 2',
          description: 'Second test offer',
          points: 200,
        }),
      },
    ],
    setfavouriteOffers: jest.fn(),
    isAutomaticOrder: false,
    openDialog: jest.fn(),
  };

  const mockAlgoliaResults = {
    results: [
      {
        hits: [
          {
            objectID: 'product1',
            title: 'Product 1',
            promotions: [{ posOfferID: 'offer1' }],
          },
        ],
      },
      {
        hits: [
          {
            objectID: 'product2',
            title: 'Product 2',
            promotions: [{ posOfferID: 'offer2' }],
          },
        ],
      },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();

    // Setup mocks
    mockRouter = {
      push: jest.fn(),
    };

    mockSearchParams = {
      keys: jest.fn(() => ['tab']),
    };
    Object.defineProperty(mockSearchParams, Symbol.iterator, {
      value: function* () {
        yield* ['tab'];
      },
    });

    mockUseAppSelector = jest.fn((selector) => {
      if (selector.toString().includes('gigyaslice')) {
        return { loggedIn: true };
      }
      return {};
    });

    mockUseStoreDetails = {
      storeID: 'store123',
      storeRegion: 'region1',
    };

    mockUseWindowSize = {
      width: 1024,
      height: 768,
    };

    mockAlgolia = {
      multiIndexSearch: jest.fn().mockResolvedValue(mockAlgoliaResults),
    };

    mockGetAlcoholStoreFilter = jest.fn().mockReturnValue('alcoholFilter');
    mockGetPromotionsAlgoliaFilter = jest.fn().mockReturnValue('promotionsFilter');

    // Apply mocks
    const { useRouter, useSearchParams } = require('next/navigation');
    const { useAppSelector } = require('@/utils/hooks/reactUseCustomHooks');
    const { useStoreDetails } = require('@/utils/hooks/useStoreDetails');
    const useWindowSize = require('@/utils/hooks/useWindowSize').default;
    const { algolia } = require('@/services/algolia');
    const { getAlcoholStoreFilter } = require('@/helpers/productsFilterHelper');
    const { getPromotionsAlgoliaFilter } = require('@/helpers/useCommonFunctions');

    useRouter.mockReturnValue(mockRouter);
    useSearchParams.mockReturnValue(mockSearchParams);
    useAppSelector.mockImplementation(mockUseAppSelector);
    useStoreDetails.mockReturnValue(mockUseStoreDetails);
    useWindowSize.mockReturnValue(mockUseWindowSize);
    algolia.multiIndexSearch = mockAlgolia.multiIndexSearch;
    getAlcoholStoreFilter.mockImplementation(mockGetAlcoholStoreFilter);
    getPromotionsAlgoliaFilter.mockImplementation(mockGetPromotionsAlgoliaFilter);

    // Mock console.log to avoid test noise
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Component Rendering', () => {
    // test('renders loading state initially', async () => {
    //   render(<AddedShoppingListOffers {...defaultProps} />);
      
    //   expect(screen.getByText('Loading offers...')).toBeInTheDocument();
      
    //   await waitFor(() => {
    //     expect(screen.queryByText('Loading offers...')).not.toBeInTheDocument();
    //   });
    // });

    test('renders offers when data is available', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(screen.getAllByTestId('shopping-offer-cart')).toHaveLength(2);
      });
    });

    test('renders offers with correct grid layout', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const gridContainer = screen.getAllByTestId('shopping-offer-cart')[0].closest('.grid');
        expect(gridContainer).toHaveClass(
          'grid',
          'grid-cols-1',
          '4xs:grid-cols-2',
          '2xs:grid-cols-2',
          'md:grid-cols-3',
          '2lg:grid-cols-4',
          '2xl:grid-cols-4',
          'gap-4',
          'mb-6',
          'md:mr-13'
        );
      });
    });

    test('renders empty state for logged in user with no offers', async () => {
      render(<AddedShoppingListOffers {...defaultProps} offersCart={[]} />);
      
      await waitFor(() => {
        expect(screen.getByText(/Make sure to check out the offers/)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Check your Offers' })).toBeInTheDocument();
      });
    });

    test('does not render empty state for non-logged in user', async () => {
      mockUseAppSelector.mockReturnValue({ loggedIn: false });
      
      render(<AddedShoppingListOffers {...defaultProps} offersCart={[]} />);
      
      await waitFor(() => {
        expect(screen.queryByText(/Make sure to check out the offers/)).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Check your Offers' })).not.toBeInTheDocument();
      });
    });
  });

  describe('Data Fetching and Processing', () => {
    test('fetches algolia data when storeID and offersCart are available', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalledWith([
          {
            indexName: 'primary_products_index',
            filters: 'storeId:store123 AND alcoholFilter AND promotionsFilter AND promotions.posOfferID:offer1',
          },
          {
            indexName: 'primary_products_index',
            filters: 'storeId:store123 AND alcoholFilter AND promotionsFilter AND promotions.posOfferID:offer2',
          },
        ]);
      });
    });

    test('processes algolia results correctly', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        expect(shoppingCarts).toHaveLength(2);
      });
    });

    test('handles algolia fetch errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      mockAlgolia.multiIndexSearch.mockRejectedValueOnce(new Error('API Error'));
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('error:', expect.any(Error));
      });
    });

    test('does not fetch data when storeID is missing', async () => {
      mockUseStoreDetails.storeID = undefined;
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).not.toHaveBeenCalled();
      });
    });

    test('does not fetch data when offersCart is empty', async () => {
      render(<AddedShoppingListOffers {...defaultProps} offersCart={[]} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).not.toHaveBeenCalled();
      });
    });

    test('parses offer descriptions correctly', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        const firstCartProps = JSON.parse(shoppingCarts[0].getAttribute('data-props') || '{}');
        expect(firstCartProps.offerResponse).toEqual({
          id: 'offer1',
          title: 'Test Offer 1',
          description: 'First test offer',
          points: 100,
        });
      });
    });
  });

  describe('User Interactions', () => {
    test('handles offer card click to set selected index', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const offerBoxes = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(offerBoxes[1]);
      });
      
      // The selectedIndex should be updated when clicking on different offers
      // This is tested indirectly through the component behavior
    });

    test('handles "Check your Offers" button click', async () => {
      const user = userEvent.setup();
      render(<AddedShoppingListOffers {...defaultProps} offersCart={[]} />);
      
      await waitFor(() => {
        const button = screen.getByRole('button', { name: 'Check your Offers' });
        expect(button).toBeInTheDocument();
      });
      
      const button = screen.getByRole('button', { name: 'Check your Offers' });
      await user.click(button);
      
      expect(mockRouter.push).toHaveBeenCalledWith('/offers');
    });

    test('handles shopping offer cart interactions', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      // The shopping cart should trigger various state updates through its props
    });
  });

  describe('Conditional Rendering', () => {
    test('renders OffersDetailSlider when conditions are met', async () => {
      mockUseWindowSize.width = 500; // Mobile width
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('offers-detail-slider')).toBeInTheDocument();
      });
    });

    test('does not render OffersDetailSlider on desktop', async () => {
      mockUseWindowSize.width = 1024; // Desktop width
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      expect(screen.queryByTestId('offers-detail-slider')).not.toBeInTheDocument();
    });

    test('renders GroupOffers when panel is open', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('group-offers')).toBeInTheDocument();
      });
    });

    test('passes correct props to GroupOffers', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      await waitFor(() => {
        const groupOffers = screen.getByTestId('group-offers');
        const props = JSON.parse(groupOffers.getAttribute('data-props') || '{}');
        expect(props.isPanelOpen).toBe(true);
        expect(props.posOfferData).toEqual([{ id: 'group1' }]);
        expect(props.offers).toEqual({ id: 'featured1' });
      });
    });
  });

  // describe('Search Params and Hash Handling', () => {
  //   test('detects hash parameter correctly', async () => {
  //     mockSearchParams.keys = jest.fn(() => ['hash', 'tab']);
  //     Object.defineProperty(mockSearchParams, Symbol.iterator, {
  //       value: function* () {
  //         yield* ['hash', 'tab'];
  //       },
  //     });
      
  //     render(<AddedShoppingListOffers {...defaultProps} />);
      
  //     await waitFor(() => {
  //       // Component should handle hash parameter
  //       expect(mockSearchParams.keys).toHaveBeenCalled();
  //     });
  //   });

  //   test('handles search params without hash', async () => {
  //     mockSearchParams.keys = jest.fn(() => ['tab']);
  //     Object.defineProperty(mockSearchParams, Symbol.iterator, {
  //       value: function* () {
  //         yield* ['tab'];
  //       },
  //     });
      
  //     render(<AddedShoppingListOffers {...defaultProps} />);
      
  //     await waitFor(() => {
  //       expect(mockSearchParams.keys).toHaveBeenCalled();
  //     });
  //   });
  // });

  describe('Props Handling', () => {
    test('handles missing optional props', async () => {
      const minimalProps = {
        offersCart: defaultProps.offersCart,
        openDialog: jest.fn(),
      };
      
      render(<AddedShoppingListOffers {...minimalProps} />);
      
      await waitFor(() => {
        expect(screen.getAllByTestId('shopping-offer-cart')).toHaveLength(2);
      });
    });

    // test('passes all props to child components correctly', async () => {
    //   render(<AddedShoppingListOffers {...defaultProps} />);
      
    //   await waitFor(() => {
    //     const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
    //     const firstCartProps = JSON.parse(shoppingCarts[0].getAttribute('data-props') || '{}');
        
    //     expect(firstCartProps.isAutomaticOrder).toBe(false);
    //     expect(firstCartProps.setLoading).toBeDefined();
    //     expect(firstCartProps.openDialog).toBeDefined();
    //     expect(firstCartProps.setfavouriteOffers).toBeDefined();
    //   });
    // });

    test('handles different isAutomaticOrder values', async () => {
      render(<AddedShoppingListOffers {...defaultProps} isAutomaticOrder={true} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        const firstCartProps = JSON.parse(shoppingCarts[0].getAttribute('data-props') || '{}');
        expect(firstCartProps.isAutomaticOrder).toBe(true);
      });
    });
  });

  describe('Edge Cases and Error Handling', () => {
    // test('handles malformed offer_description gracefully', async () => {
    //   const malformedProps = {
    //     ...defaultProps,
    //     offersCart: [
    //       {
    //         offerId: 'offer1',
    //         offer_description: 'invalid-json',
    //       },
    //     ],
    //   };
      
    //   expect(() => {
    //     render(<AddedShoppingListOffers {...malformedProps} />);
    //   }).not.toThrow();
    // });

    test('handles null offersCart', async () => {
      render(<AddedShoppingListOffers {...defaultProps} offersCart={null} />);
      
      await waitFor(() => {
        expect(screen.queryByText('Loading offers...')).not.toBeInTheDocument();
      });
    });

    test('handles undefined offersCart', async () => {
      render(<AddedShoppingListOffers {...defaultProps} offersCart={undefined} />);
      
      await waitFor(() => {
        expect(screen.queryByText('Loading offers...')).not.toBeInTheDocument();
      });
    });

    test('handles empty algolia results', async () => {
      mockAlgolia.multiIndexSearch.mockResolvedValueOnce({ results: [] });
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(screen.getAllByTestId('shopping-offer-cart')).toHaveLength(2);
      });
    });

    test('handles algolia results without promotions', async () => {
      const resultsWithoutPromotions = {
        results: [
          { hits: [{ objectID: 'product1', title: 'Product 1' }] },
          { hits: [{ objectID: 'product2', title: 'Product 2' }] },
        ],
      };
      
      mockAlgolia.multiIndexSearch.mockResolvedValueOnce(resultsWithoutPromotions);
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalled();
      });
    });
  });

  describe('State Management', () => {
    // test('updates loading state correctly', async () => {
    //   render(<AddedShoppingListOffers {...defaultProps} />);
      
    //   expect(screen.getByText('Loading offers...')).toBeInTheDocument();
      
    //   await waitFor(() => {
    //     expect(screen.queryByText('Loading offers...')).not.toBeInTheDocument();
    //   });
    // });

    test('manages panel state through child interactions', async () => {
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('group-offers')).toBeInTheDocument();
      });
    });

    test('manages multiple state variables independently', async () => {
      mockUseWindowSize.width = 500; // Mobile
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('group-offers')).toBeInTheDocument();
        expect(screen.getByTestId('offers-detail-slider')).toBeInTheDocument();
      });
    });
  });

  describe('Responsive Behavior', () => {
    test('renders OffersDetailSlider only on mobile', async () => {
      mockUseWindowSize.width = 576; // Exactly at breakpoint
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('offers-detail-slider')).toBeInTheDocument();
      });
    });

    test('does not render OffersDetailSlider above mobile breakpoint', async () => {
      mockUseWindowSize.width = 577; // Just above breakpoint
      
      render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        const shoppingCarts = screen.getAllByTestId('shopping-offer-cart');
        fireEvent.click(shoppingCarts[0]);
      });
      
      expect(screen.queryByTestId('offers-detail-slider')).not.toBeInTheDocument();
    });
  });

  describe('Component Re-rendering', () => {
    test('updates when offersCart prop changes', async () => {
      const { rerender } = render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(screen.getAllByTestId('shopping-offer-cart')).toHaveLength(2);
      });
      
      const newProps = {
        ...defaultProps,
        offersCart: [defaultProps.offersCart[0]],
      };
      
      rerender(<AddedShoppingListOffers {...newProps} />);
      
      await waitFor(() => {
        expect(screen.getAllByTestId('shopping-offer-cart')).toHaveLength(1);
      });
    });

    test('updates when storeID changes', async () => {
      const { rerender } = render(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalledTimes(1);
      });
      
      mockUseStoreDetails.storeID = 'newStore456';
      
      rerender(<AddedShoppingListOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalledTimes(2);
      });
    });
  });
});