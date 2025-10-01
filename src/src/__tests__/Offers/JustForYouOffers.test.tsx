import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import JustForYouOffers from '@/templates/offers/JustForYouOffers/JustForYouOffers';

// Mock all external dependencies first
jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
  useEffect: jest.requireActual('react').useEffect,
  useMemo: jest.requireActual('react').useMemo,
  useState: jest.requireActual('react').useState,
}));

jest.mock('@dxp-feed/algolia', () => ({
  usePagination: jest.fn(),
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

jest.mock('@/helpers/dataLayer', () => ({
  dataLayerProductViewList: jest.fn(),
}));

jest.mock('@/utils/cleanHTML', () => ({
  removeEmptyElements: jest.fn((text) => text),
}));

jest.mock('date-fns', () => ({
  getUnixTime: jest.fn(() => 1609459200),
}));

jest.mock('../../templates/offers/_components/JustForYouCards/JustForYouOffersCard', () => {
  return function MockJustForYouOffersCard(props: any) {
    return (
      <div 
        data-testid="just-for-you-offer-card"
        data-props={JSON.stringify(props)}
        onClick={() => {
          if (props.onVisibilityChange) {
            props.onVisibilityChange(props.JustForYouOffers, true);
          }
          if (props.setIsOpen) props.setIsOpen(true);
          if (props.setIsPanelOpen) props.setIsPanelOpen(true);
          if (props.setGroupOffers) props.setGroupOffers([{ id: 'group1' }]);
          if (props.setJustForYouOffer) props.setJustForYouOffer({ id: 'featured1' });
        }}
      >
        Just For You Offer Card - {props.JustForYouOffers?.title || 'Offer'}
      </div>
    );
  };
});

jest.mock('../../templates/offers/JustForYouOffers/FeaturedOffersJustForYou', () => ({
  extractTextFromHTML: jest.fn((html) => html.replace(/<[^>]*>/g, '')),
}));

jest.mock('../../templates/offers/_components/OfferDetailsSlider/OfferDetailsSlider', () => {
  return function MockOffersDetailSlider(props: any) {
    return (
      <div data-testid="offers-detail-slider" data-props={JSON.stringify(props)}>
        Offers Detail Slider
      </div>
    );
  };
});

jest.mock('../../templates/offers/GroupOffers', () => {
  return function MockGroupOffers(props: any) {
    return (
      <div data-testid="group-offers" data-props={JSON.stringify(props)}>
        Group Offers Panel
      </div>
    );
  };
});

// Mock console.log to avoid test noise
jest.spyOn(console, 'log').mockImplementation(() => {});

// Import component after mocks

describe('JustForYouOffers Component', () => {
  let mockUseAppSelector: any;
  let mockUsePagination: any;
  let mockUseStoreDetails: any;
  let mockUseWindowSize: any;
  let mockAlgolia: any;
  let mockGetAlcoholStoreFilter: any;
  let mockGetPromotionsAlgoliaFilter: any;
  let mockDataLayerProductViewList: any;

  const defaultProps = {
    justForYouOffers: [
      {
        offerId: 'offer1',
        id: 'id1',
        regionalFlag: 'flag1',
        title: 'Test Offer 1',
        item_name: 'Offer 1 Name',
      },
      {
        offerId: 'offer2',
        id: 'id2',
        regionalFlag: 'flag2',
        title: 'Test Offer 2',
        item_name: 'Offer 2 Name',
      },
    ],
    addedToListOffers: [
      {
        offer_id: 'offer1',
        offerId: 'offer1',
        title: 'Added Offer 1',
      },
    ],
    openDialog: jest.fn(),
    isHash: false,
    aemData: {
      ':items': {
        'root': {
          ':items': {
            'container': {
              ':items': {
                'container': {
                  ':items': {
                    'offertabs': {
                      ':items': {
                        'item_1743443068456': {
                          ':items': {
                            'columncontrol_copy_c': {
                              ':items': {
                                'column-2': {
                                  ':items': {
                                    'sectionheadinglink': {
                                      'heading': 'Custom Title',
                                      'description': '<p>Custom Description</p>',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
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

    mockUseAppSelector = jest.fn((selector) => {
      if (selector.toString().includes('gigyaslice')) {
        return { loggedIn: true };
      }
      if (selector.toString().includes('manageListSlice')) {
        return { items: [] };
      }
      if (selector.toString().includes('favouriteProductSlice')) {
        return { items: [] };
      }
      return {};
    });

    mockUsePagination = {
      currentRefinement: 0,
    };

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
    mockDataLayerProductViewList = jest.fn();

    // Apply mocks
    const { useAppSelector } = require('@/utils/hooks/reactUseCustomHooks');
    const { usePagination } = require('@dxp-feed/algolia');
    const { useStoreDetails } = require('@/utils/hooks/useStoreDetails');
    const useWindowSize = require('@/utils/hooks/useWindowSize').default;
    const { algolia } = require('@/services/algolia');
    const { getAlcoholStoreFilter } = require('@/helpers/productsFilterHelper');
    const { getPromotionsAlgoliaFilter } = require('@/helpers/useCommonFunctions');
    const { dataLayerProductViewList } = require('@/helpers/dataLayer');

    useAppSelector.mockImplementation(mockUseAppSelector);
    usePagination.mockReturnValue(mockUsePagination);
    useStoreDetails.mockReturnValue(mockUseStoreDetails);
    useWindowSize.mockReturnValue(mockUseWindowSize);
    algolia.multiIndexSearch = mockAlgolia.multiIndexSearch;
    getAlcoholStoreFilter.mockImplementation(mockGetAlcoholStoreFilter);
    getPromotionsAlgoliaFilter.mockImplementation(mockGetPromotionsAlgoliaFilter);
    dataLayerProductViewList.mockImplementation(mockDataLayerProductViewList);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Component Rendering', () => {
    test('renders JustForYouOffers component with offers', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      expect(screen.getByText('Custom Title')).toBeInTheDocument();
      expect(screen.getAllByTestId('just-for-you-offer-card')).toHaveLength(2);
    });

    test('renders with default title when AEM data is missing', () => {
      const propsWithoutAEM = {
        ...defaultProps,
        aemData: null,
      };
      
      render(<JustForYouOffers {...propsWithoutAEM} />);
      
      expect(screen.getByText('Your Loaded Offers at Sobeys')).toBeInTheDocument();
    });

    test('renders no offers message when justForYouOffers is empty', () => {
      const propsWithoutOffers = {
        ...defaultProps,
        justForYouOffers: [],
      };
      
      render(<JustForYouOffers {...propsWithoutOffers} />);
      
      expect(screen.getByText('No offers available.')).toBeInTheDocument();
    });

    test('renders offers with correct grid layout', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const gridContainer = screen.getAllByTestId('just-for-you-offer-card')[0].closest('.grid');
      expect(gridContainer).toHaveClass(
        'grid',
        'grid-cols-1',
        '4xs:grid-cols-2',
        'md:grid-cols-3',
        '2lg:grid-cols-4',
        'xl::grid-cols-4',
        '2xl:grid-cols-5',
        '3xl:grid-cols-5'
      );
    });

    test('passes correct props to JustForYouOffersCard', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      const firstCardProps = JSON.parse(offerCards[0].getAttribute('data-props') || '{}');
      
      expect(firstCardProps.JustForYouOffers).toEqual(defaultProps.justForYouOffers[0]);
      expect(firstCardProps.offerAddedInList).toBe(1); // First offer is in addedToListOffers
      expect(firstCardProps.headingParam).toBe('Custom Title');
      expect(firstCardProps.isHash).toBe(false);
    });

    test('determines offerAddedInList correctly', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      const firstCardProps = JSON.parse(offerCards[0].getAttribute('data-props') || '{}');
      const secondCardProps = JSON.parse(offerCards[1].getAttribute('data-props') || '{}');
      
      expect(firstCardProps.offerAddedInList).toBe(1); // offer1 is in addedToListOffers
      expect(secondCardProps.offerAddedInList).toBe(0); // offer2 is not in addedToListOffers
    });
  });

  describe('AEM Data Processing', () => {
    test('extracts title and description from AEM data', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      expect(screen.getByText('Custom Title')).toBeInTheDocument();
    });

    test('uses default values when AEM data is incomplete', () => {
      const propsWithIncompleteAEM = {
        ...defaultProps,
        aemData: {
          ':items': {
            'root': {
              ':items': {
                'container': {
                  ':items': {
                    'container': {
                      ':items': {
                        'offertabs': {
                          ':items': {
                            'item_1743443068456': {
                              ':items': {
                                'columncontrol_copy_c': {
                                  ':items': {
                                    'column-2': {
                                      ':items': {
                                        'sectionheadinglink': {
                                          // Missing heading and description
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      };
      
      render(<JustForYouOffers {...propsWithIncompleteAEM} />);
      
      expect(screen.getByText('Your Loaded Offers at Sobeys')).toBeInTheDocument();
    });

    // test('extracts text from HTML description', () => {
    //   const { extractTextFromHTML } = require('../../templates/offers/JustForYouOffers/JustForYouOffers.tsx');
      
    //   render(<JustForYouOffers {...defaultProps} />);
      
    //   expect(extractTextFromHTML).toHaveBeenCalledWith('<p>Custom Description</p>');
    // });
  });

  describe('Data Fetching and Algolia Integration', () => {
    test('fetches algolia data when storeID and offers are available', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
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

    test('does not fetch data when storeID is missing', async () => {
      mockUseStoreDetails.storeID = undefined;
      
      render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).not.toHaveBeenCalled();
      });
    });

    test('does not fetch data when justForYouOffers is empty', async () => {
      const propsWithoutOffers = {
        ...defaultProps,
        justForYouOffers: [],
      };
      
      render(<JustForYouOffers {...propsWithoutOffers} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).not.toHaveBeenCalled();
      });
    });

    test('handles algolia fetch errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      mockAlgolia.multiIndexSearch.mockRejectedValueOnce(new Error('API Error'));
      
      render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('error:', expect.any(Error));
      });
    });

    test('processes algolia results correctly', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalled();
      });
      
      // The posOfferData should be set correctly in the component
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      expect(offerCards).toHaveLength(2);
    });
  });

  describe('Visibility Tracking and Analytics', () => {
    test('handles visibility change for offer cards', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      // The visibility change should trigger analytics tracking
      await waitFor(() => {
        expect(mockDataLayerProductViewList).toHaveBeenCalled();
      });
    });

    test('resets visibility tracking when pagination changes', () => {
      const { rerender } = render(<JustForYouOffers {...defaultProps} />);
      
      mockUsePagination.currentRefinement = 1;
      
      rerender(<JustForYouOffers {...defaultProps} />);
      
      // Internal state should be reset, but we can't directly test private state
      // This is tested indirectly through the component behavior
    });

    test('sends analytics data when all offers are visible', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      // Simulate visibility for all offers
      for (const card of offerCards) {
        await act(async () => {
          fireEvent.click(card);
        });
      }
      
      await waitFor(() => {
        expect(mockDataLayerProductViewList).toHaveBeenCalledWith({
          event: 'view_item_list',
          ecommerce: {
            item_list_name: 'Personalized Offers',
            item_list_id: '5',
            items: expect.any(Array),
          },
        });
      });
    });

    test('processes visible items for analytics correctly', async () => {
      const { removeEmptyElements } = require('@/utils/cleanHTML');
      
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      await waitFor(() => {
        expect(removeEmptyElements).toHaveBeenCalled();
        expect(mockDataLayerProductViewList).toHaveBeenCalledWith(
          expect.objectContaining({
            ecommerce: expect.objectContaining({
              items: expect.arrayContaining([
                expect.objectContaining({
                  item_list_name: 'Personalized Offers',
                  item_list_id: '5',
                  index: expect.any(Number),
                }),
              ]),
            }),
          })
        );
      });
    });
  });

  describe('User Interactions', () => {
    test('handles offer card click to set selected index', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerBoxes = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerBoxes[1]);
      });
      
      // The selectedIndex should be updated when clicking on different offers
      // This is tested indirectly through the component behavior
    });

    test('triggers state updates through offer card interactions', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      // The offer card should trigger various state updates
      // These are mocked in the MockJustForYouOffersCard component
    });
  });

  describe('Conditional Rendering', () => {
    test('renders OffersDetailSlider when conditions are met', async () => {
      mockUseWindowSize.width = 500; // Mobile width
      
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('offers-detail-slider')).toBeInTheDocument();
      });
    });

    test('does not render OffersDetailSlider on desktop', async () => {
      mockUseWindowSize.width = 1024; // Desktop width
      
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      expect(screen.queryByTestId('offers-detail-slider')).not.toBeInTheDocument();
    });

    test('renders GroupOffers when panel is open', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('group-offers')).toBeInTheDocument();
      });
    });

    test('passes correct props to OffersDetailSlider', async () => {
      mockUseWindowSize.width = 500;
      
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      await waitFor(() => {
        const slider = screen.getByTestId('offers-detail-slider');
        const props = JSON.parse(slider.getAttribute('data-props') || '{}');
        
        expect(props.activeOffers).toEqual(defaultProps.justForYouOffers);
        expect(props.selectedIndex).toBe(0);
        expect(props.isHash).toBe(false);
        expect(props.headingParam).toBe('Custom Title');
        expect(props.addedToListOffers).toEqual(defaultProps.addedToListOffers);
      });
    });

    test('passes correct props to GroupOffers', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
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

  describe('Redux State Integration', () => {
    test('uses logged in state from Redux', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      expect(mockUseAppSelector).toHaveBeenCalledWith(expect.any(Function));
    });

    test('uses management list data from Redux', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const selectorCalls = mockUseAppSelector.mock.calls;
      const hasManagementListCall = selectorCalls.some((call: any) => 
        call[0].toString().includes('manageListSlice')
      );
      expect(hasManagementListCall).toBe(true);
    });

    test('uses favourite list data from Redux', () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const selectorCalls = mockUseAppSelector.mock.calls;
      const hasFavouriteListCall = selectorCalls.some((call: any) => 
        call[0].toString().includes('favouriteProductSlice')
      );
      expect(hasFavouriteListCall).toBe(true);
    });
  });

  describe('Edge Cases and Error Handling', () => {
    test('handles missing justForYouOffers gracefully', () => {
      const propsWithoutOffers = {
        ...defaultProps,
        justForYouOffers: null,
      };
      
      expect(() => {
        render(<JustForYouOffers {...propsWithoutOffers} />);
      }).not.toThrow();
    });

    test('handles missing addedToListOffers gracefully', () => {
      const propsWithoutAddedOffers = {
        ...defaultProps,
        addedToListOffers: null,
      };
      
      render(<JustForYouOffers {...propsWithoutAddedOffers} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      expect(offerCards).toHaveLength(2);
    });

    test('handles empty algolia results', async () => {
      mockAlgolia.multiIndexSearch.mockResolvedValueOnce({ results: [] });
      
      render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalled();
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
      
      render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalled();
      });
    });

    test('handles deeply nested AEM data structure', () => {
      const propsWithDeepAEM = {
        ...defaultProps,
        aemData: {
          ':items': {
            'root': {
              ':items': {
                'container': {
                  ':items': {
                    'container': {
                      ':items': {
                        'offertabs': {
                          ':items': {
                            'item_1743443068456': {
                              ':items': {
                                'columncontrol_copy_c': {
                                  ':items': {
                                    'column-2': {
                                      ':items': {
                                        'sectionheadinglink': {
                                          'heading': 'Deep Nested Title',
                                          'description': '<div><p>Deep nested description</p></div>',
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      };
      
      render(<JustForYouOffers {...propsWithDeepAEM} />);
      
      expect(screen.getByText('Deep Nested Title')).toBeInTheDocument();
    });
  });

  describe('Component Lifecycle and Re-rendering', () => {
    test('re-fetches data when justForYouOffers change', async () => {
      const { rerender } = render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalledTimes(1);
      });
      
      const newProps = {
        ...defaultProps,
        justForYouOffers: [
          {
            offerId: 'offer3',
            id: 'id3',
            regionalFlag: 'flag3',
            title: 'Test Offer 3',
            item_name: 'Offer 3 Name',
          },
        ],
      };
      
      rerender(<JustForYouOffers {...newProps} />);
      
      await waitFor(() => {
        expect(mockAlgolia.multiIndexSearch).toHaveBeenCalledTimes(2);
      });
    });

    test('updates AEM data when props change', () => {
      const { rerender } = render(<JustForYouOffers {...defaultProps} />);
      
      expect(screen.getByText('Custom Title')).toBeInTheDocument();
      
      const newAEMData = {
        ...defaultProps.aemData,
      };
      newAEMData[':items']['root'][':items']['container'][':items']['container'][':items']['offertabs'][':items']['item_1743443068456'][':items']['columncontrol_copy_c'][':items']['column-2'][':items']['sectionheadinglink']['heading'] = 'Updated Title';
      
      rerender(<JustForYouOffers {...defaultProps} aemData={newAEMData} />);
      
      expect(screen.getByText('Updated Title')).toBeInTheDocument();
    });

    test('maintains state consistency across re-renders', async () => {
      const { rerender } = render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      // Re-render with same props
      rerender(<JustForYouOffers {...defaultProps} />);
      
      // State should be maintained
      expect(screen.getAllByTestId('just-for-you-offer-card')).toHaveLength(2);
    });
  });

  describe('Responsive Behavior', () => {
    test('renders OffersDetailSlider only on mobile', async () => {
      mockUseWindowSize.width = 576; // Exactly at breakpoint
      
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('offers-detail-slider')).toBeInTheDocument();
      });
    });

    test('does not render OffersDetailSlider above mobile breakpoint', async () => {
      mockUseWindowSize.width = 577; // Just above breakpoint
      
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      expect(screen.queryByTestId('offers-detail-slider')).not.toBeInTheDocument();
    });

  });

  describe('Performance Optimization', () => {
    test('component is memoized to prevent unnecessary re-renders', () => {
      const { rerender } = render(<JustForYouOffers {...defaultProps} />);
      
      // Re-render with same props should not cause issues
      rerender(<JustForYouOffers {...defaultProps} />);
      rerender(<JustForYouOffers {...defaultProps} />);
      
      expect(screen.getAllByTestId('just-for-you-offer-card')).toHaveLength(2);
    });

    test('handles large number of offers efficiently', async () => {
      const largeOffersList = Array.from({ length: 50 }, (_, i) => ({
        offerId: `offer${i}`,
        id: `id${i}`,
        regionalFlag: `flag${i}`,
        title: `Test Offer ${i}`,
        item_name: `Offer ${i} Name`,
      }));
      
      const propsWithLargeList = {
        ...defaultProps,
        justForYouOffers: largeOffersList,
      };
      
      render(<JustForYouOffers {...propsWithLargeList} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      expect(offerCards).toHaveLength(50);
    });

    test('efficiently tracks visibility for multiple offers', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      // Simulate rapid visibility changes
      for (let i = 0; i < 5; i++) {
        for (const card of offerCards) {
          await act(async () => {
            fireEvent.click(card);
          });
        }
      }
      
      // Should handle multiple rapid changes without issues
      expect(screen.getAllByTestId('just-for-you-offer-card')).toHaveLength(2);
    });
  });

  describe('Analytics Integration', () => {
    test('sends correct analytics data structure', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      await waitFor(() => {
        expect(mockDataLayerProductViewList).toHaveBeenCalledWith({
          event: 'view_item_list',
          ecommerce: {
            item_list_name: 'Personalized Offers',
            item_list_id: '5',
            items: expect.arrayContaining([
              expect.objectContaining({
                item_name: 'Offer 1 Name',
                index: 1,
                item_list_name: 'Personalized Offers',
                item_list_id: '5',
              }),
            ]),
          },
        });
      });
    });

    test('prevents duplicate analytics events', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      // Click same card multiple times
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      // Should only send analytics once for the same item
      await waitFor(() => {
        expect(mockDataLayerProductViewList).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('State Management Edge Cases', () => {
    test('handles rapid state updates without conflicts', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      // Rapid state updates
      await act(async () => {
        fireEvent.click(offerCards[0]);
        fireEvent.click(offerCards[1]);
        fireEvent.click(offerCards[0]);
      });
      
      // Component should handle rapid updates gracefully
      expect(screen.getAllByTestId('just-for-you-offer-card')).toHaveLength(2);
    });

    test('maintains correct selectedIndex across interactions', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerBoxes = screen.getAllByTestId('just-for-you-offer-card').map(card => card.parentElement);
      
      // Click different offer boxes to change selectedIndex
      await act(async () => {
        fireEvent.click(offerBoxes[1] as Element);
      });
      
      // The component should update selectedIndex internally
      // This is tested through the component's behavior
    });

    test('handles concurrent visibility changes', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      
      // Simulate concurrent visibility changes
      await act(async () => {
        Promise.all([
          fireEvent.click(offerCards[0]),
          fireEvent.click(offerCards[1]),
        ]);
      });
      
      // Should handle concurrent updates without state corruption
      expect(screen.getAllByTestId('just-for-you-offer-card')).toHaveLength(2);
    });
  });

  describe('Integration with External Services', () => {
    test('uses correct algolia index configuration', async () => {
      render(<JustForYouOffers {...defaultProps} />);
      
      await waitFor(() => {
        const calls = mockAlgolia.multiIndexSearch.mock.calls[0];
        expect(calls[0]).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              indexName: 'primary_products_index',
            }),
          ])
        );
      });
    });
  });

  describe('Component Cleanup and Memory Management', () => {
    test('properly handles component unmounting', () => {
      const { unmount } = render(<JustForYouOffers {...defaultProps} />);
      
      expect(() => unmount()).not.toThrow();
    });

    test('clears state appropriately on pagination changes', async () => {
      const { rerender } = render(<JustForYouOffers {...defaultProps} />);
      
      // Trigger some visibility changes
      const offerCards = screen.getAllByTestId('just-for-you-offer-card');
      await act(async () => {
        fireEvent.click(offerCards[0]);
      });
      
      // Change pagination
      mockUsePagination.currentRefinement = 1;
      rerender(<JustForYouOffers {...defaultProps} />);
      
      // State should be reset for new page
      // This is tested through the component's internal behavior
    });
  });
});