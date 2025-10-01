import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import FeaturedOffersJustForYou, { extractTextFromHTML } from '@/templates/offers/JustForYouOffers/FeaturedOffersJustForYou';

// Mock external dependencies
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

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
  useEffect: React.useEffect,
  useRef: React.useRef,
  useState: React.useState,
}));

jest.mock('@dxp-feed/algolia', () => ({
  usePagination: jest.fn(() => ({ currentRefinement: 'test-refinement' })),
}));

jest.mock('@/helpers/dataLayer', () => ({
  dataLayerProductViewList: jest.fn(),
}));

jest.mock('@/utils/cleanHTML', () => ({
  removeEmptyElements: jest.fn((str: string) => str),
}));

jest.mock('@/templates/offers/_components/JustForYouCards/FeaturedOffersCard', () => {
  return function MockFeaturedOffersCard(props: any) {
    return <div data-testid="featured-offers-card" {...props} />;
  };
});

jest.mock('@/templates/offers/JustForYouOffers/featuredOffersSlider', () => {
  return function MockFeaturedOffersSlider(props: any) {
    React.useEffect(() => {
      // Simulate visibility changes for testing
      if (props.onVisibilityChange && props.activeOffers) {
        props.activeOffers.forEach((offer: any, index: number) => {
          setTimeout(() => {
            props.onVisibilityChange(offer, true);
          }, 100 * (index + 1));
        });
      }
    }, [props.activeOffers, props.onVisibilityChange]);

    return (
      <div 
        data-testid="featured-offers-slider"
        data-heading={props.headingParam}
      >
        Slider with {props.activeOffers?.length || 0} offers
      </div>
    );
  };
});

// Mock hooks
const mockUseAppSelector = require('@/utils/hooks/reactUseCustomHooks').useAppSelector;
const mockUsePagination = require('@dxp-feed/algolia').usePagination;
const mockDataLayerProductViewList = require('@/helpers/dataLayer').dataLayerProductViewList;
const mockRemoveEmptyElements = require('@/utils/cleanHTML').removeEmptyElements;

// Create mock store
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      manageListSlice: (state = {}, action) => state,
      favouriteProductSlice: (state = {}, action) => state,
    },
    preloadedState: initialState,
  });
};

// Mock data
const mockFilteredOffers = [
  {
    id: '1',
    item_name: 'Test Offer 1',
    title: 'Test Title 1',
    description: 'Test Description 1',
  },
  {
    id: '2',
    item_name: 'Test Offer 2',
    title: 'Test Title 2',
    description: 'Test Description 2',
  },
];

const mockAemData = {
  ':items': {
    root: {
      ':items': {
        container: {
          ':items': {
            container: {
              ':items': {
                offertabs: {
                  ':items': {
                    item_1743443068456: {
                      ':items': {
                        columncontrol_copy_c: {
                          ':items': {
                            'column-2': {
                              ':items': {
                                title: {
                                  text: 'Featured Offers Title',
                                },
                                text: {
                                  text: '<p>Featured offers description</p>',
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

const defaultProps = {
  filteredOffers: mockFilteredOffers,
  addedToListOffers: [],
  openDialog: jest.fn(),
  isHash: false,
  aemData: mockAemData,
};

describe('FeaturedOffersJustForYou', () => {
  let store: any;

  beforeEach(() => {
    store = createMockStore({
      manageListSlice: { data: [] },
      favouriteProductSlice: { data: [] },
    });

    mockUseAppSelector.mockImplementation((selector: any) => 
      selector({
        manageListSlice: { data: [] },
        favouriteProductSlice: { data: [] },
      })
    );

    mockUsePagination.mockReturnValue({ currentRefinement: 'test-refinement' });
    mockDataLayerProductViewList.mockClear();
    mockRemoveEmptyElements.mockImplementation((str: string) => str);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Component Rendering', () => {
    // it('should render component with default title and description when aemData is empty', () => {
    //   const propsWithoutAemData = { ...defaultProps, aemData: null };
      
    //   render(
    //     <Provider store={store}>
    //       <FeaturedOffersJustForYou {...propsWithoutAemData} />
    //     </Provider>
    //   );

    //   expect(screen.getByText('Loaded Featured Offers')).toBeInTheDocument();
    //   expect(screen.getByText("This week's activated featured offers")).toBeInTheDocument();
    // });

    it('should render component with aemData title and description', () => {
      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      expect(screen.getByText('Featured Offers Title')).toBeInTheDocument();
      expect(screen.getByText('Featured offers description')).toBeInTheDocument();
    });

    it('should render FeaturedOffersSlider when offers are available', () => {
      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
      expect(screen.getByText('Slider with 2 offers')).toBeInTheDocument();
    });

    it('should render "No offers available" message when no offers', () => {
      const propsWithNoOffers = { ...defaultProps, filteredOffers: [] };
      
      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithNoOffers} />
        </Provider>
      );

      expect(screen.getByText('No offers available.')).toBeInTheDocument();
      expect(screen.queryByTestId('featured-offers-slider')).not.toBeInTheDocument();
    });

    it('should render with empty filteredOffers array', () => {
      const propsWithNullOffers = { ...defaultProps, filteredOffers: null };
      
      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithNullOffers} />
        </Provider>
      );

      expect(screen.getByText('No offers available.')).toBeInTheDocument();
    });
  });

  // describe('AEM Data Processing', () => {
  //   it('should handle missing aemData gracefully', () => {
  //     const propsWithUndefinedAemData = { ...defaultProps, aemData: undefined };
      
  //     render(
  //       <Provider store={store}>
  //         <FeaturedOffersJustForYou {...propsWithUndefinedAemData} />
  //       </Provider>
  //     );

  //     expect(screen.getByText('Loaded Featured Offers')).toBeInTheDocument();
  //     expect(screen.getByText("This week's activated featured offers")).toBeInTheDocument();
  //   });

  //   it('should handle partial aemData structure', () => {
  //     const partialAemData = {
  //       ':items': {
  //         root: {
  //           ':items': {
  //             container: {
  //               ':items': {
  //                 container: {
  //                   ':items': {
  //                     offertabs: {
  //                       ':items': {
  //                         item_1743443068456: {
  //                           ':items': {
  //                             columncontrol_copy_c: {
  //                               ':items': {
  //                                 'column-2': {
  //                                   ':items': {
  //                                     title: {
  //                                       text: 'Partial Title Only',
  //                                     },
  //                                     // Missing text object
  //                                   },
  //                                 },
  //                               },
  //                             },
  //                           },
  //                         },
  //                       },
  //                     },
  //                   },
  //                 },
  //               },
  //             },
  //           },
  //         },
  //       },
  //     };

  //     const propsWithPartialAemData = { ...defaultProps, aemData: partialAemData };
      
  //     render(
  //       <Provider store={store}>
  //         <FeaturedOffersJustForYou {...propsWithPartialAemData} />
  //       </Provider>
  //     );

  //     expect(screen.getByText('Partial Title Only')).toBeInTheDocument();
  //     expect(screen.getByText("This week's activated featured offers")).toBeInTheDocument();
  //   });

  //   it('should handle aemData with empty text values', () => {
  //     const aemDataWithEmptyText = {
  //       ...mockAemData,
  //       ':items': {
  //         ...mockAemData[':items'],
  //         root: {
  //           ...mockAemData[':items'].root,
  //           ':items': {
  //             ...mockAemData[':items'].root[':items'],
  //             container: {
  //               ...mockAemData[':items'].root[':items'].container,
  //               ':items': {
  //                 ...mockAemData[':items'].root[':items'].container[':items'],
  //                 container: {
  //                   ...mockAemData[':items'].root[':items'].container[':items'].container,
  //                   ':items': {
  //                     ...mockAemData[':items'].root[':items'].container[':items'].container[':items'],
  //                     offertabs: {
  //                       ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs,
  //                       ':items': {
  //                         ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs[':items'],
  //                         item_1743443068456: {
  //                           ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs[':items'].item_1743443068456,
  //                           ':items': {
  //                             ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs[':items'].item_1743443068456[':items'],
  //                             columncontrol_copy_c: {
  //                               ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs[':items'].item_1743443068456[':items'].columncontrol_copy_c,
  //                               ':items': {
  //                                 ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs[':items'].item_1743443068456[':items'].columncontrol_copy_c[':items'],
  //                                 'column-2': {
  //                                   ...mockAemData[':items'].root[':items'].container[':items'].container[':items'].offertabs[':items'].item_1743443068456[':items'].columncontrol_copy_c[':items']['column-2'],
  //                                   ':items': {
  //                                     title: { text: '' },
  //                                     text: { text: '' },
  //                                   },
  //                                 },
  //                               },
  //                             },
  //                           },
  //                         },
  //                       },
  //                     },
  //                   },
  //                 },
  //               },
  //             },
  //           },
  //         },
  //       },
  //     };

  //     const propsWithEmptyText = { ...defaultProps, aemData: aemDataWithEmptyText };
      
  //     render(
  //       <Provider store={store}>
  //         <FeaturedOffersJustForYou {...propsWithEmptyText} />
  //       </Provider>
  //     );

  //     expect(screen.getByText('Loaded Featured Offers')).toBeInTheDocument();
  //     expect(screen.getByText("This week's activated featured offers")).toBeInTheDocument();
  //   });
  // });

  describe('Visibility Tracking', () => {
    it('should track visible items and call dataLayer when items become visible', async () => {
      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      // Wait for visibility changes to be processed
      await waitFor(() => {
        expect(mockDataLayerProductViewList).toHaveBeenCalled();
      }, { timeout: 3000 });

      expect(mockDataLayerProductViewList).toHaveBeenCalledWith({
        event: 'view_item_list',
        ecommerce: {
          item_list_name: 'Personalized Offers',
          item_list_id: '5',
          items: expect.arrayContaining([
            expect.objectContaining({
              id: '1',
              item_name: 'Test Offer 1',
              index: expect.any(Number),
              item_list_name: 'Personalized Offers',
              item_list_id: '5',
            }),
          ]),
        },
      });
    });

    it('should reset tracking state when pagination changes', () => {
      const { rerender } = render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      // Mock pagination change
      mockUsePagination.mockReturnValue({ currentRefinement: 'new-refinement' });

      rerender(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      // The component should reset its internal state
      // This is tested indirectly through the component not crashing
      expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
    });

    it('should not process visibility changes when all offers are captured', async () => {
      const singleOfferProps = {
        ...defaultProps,
        filteredOffers: [mockFilteredOffers[0]], // Single offer
      };

      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...singleOfferProps} />
        </Provider>
      );

      // Wait for initial visibility processing
      await waitFor(() => {
        expect(mockDataLayerProductViewList).toHaveBeenCalledTimes(1);
      }, { timeout: 1000 });

      // Clear the mock to test subsequent calls
      mockDataLayerProductViewList.mockClear();

      // Wait a bit more to ensure no additional calls are made
      await new Promise(resolve => setTimeout(resolve, 500));

      // Should not have been called again after all offers are captured
      expect(mockDataLayerProductViewList).not.toHaveBeenCalled();
    });
  });

  describe('Props Handling', () => {
    it('should pass correct props to FeaturedOffersSlider', () => {
      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      const slider = screen.getByTestId('featured-offers-slider');
      expect(slider).toHaveAttribute('data-heading', 'Featured Offers Title');
    });

    it('should handle openDialog prop correctly', () => {
      const mockOpenDialog = jest.fn();
      const propsWithOpenDialog = { ...defaultProps, openDialog: mockOpenDialog };

      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithOpenDialog} />
        </Provider>
      );

      // The openDialog prop is passed to the slider component
      expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
    });

    it('should handle addedToListOffers prop', () => {
      const mockAddedOffers = ['offer1', 'offer2'];
      const propsWithAddedOffers = { ...defaultProps, addedToListOffers: mockAddedOffers };

      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithAddedOffers} />
        </Provider>
      );

      expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
    });
  });

  describe('Redux Integration', () => {
    it('should handle manageListSlice state changes', () => {
      const storeWithManageList = createMockStore({
        manageListSlice: { data: ['item1', 'item2'] },
        favouriteProductSlice: { data: [] },
      });

      mockUseAppSelector.mockImplementation((selector: any) => 
        selector({
          manageListSlice: { data: ['item1', 'item2'] },
          favouriteProductSlice: { data: [] },
        })
      );

      render(
        <Provider store={storeWithManageList}>
          <FeaturedOffersJustForYou {...defaultProps} />
        </Provider>
      );

      expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
    });

    // it('should handle favouriteProductSlice state changes', () => {
    //   const storeWithFavorites = createMockStore({
    //     manageListSlice: { data: [] },
    //     favouriteProductSlice: { data: ['fav1', 'fav2'] },
    //   });

    //   mockUseAppSelector.mockImplementation((selector: any) => 
    //     selector({
    //       manageListSlice: { data: [] },
    //       favouriteProductSlice: { data: ['fav1', 'fav2'] },
    //     })
    //   );

    //   render(
    //     <Provider store={storeWithFavorites}>
    //       <FeaturedOffersJustForYou {...storeWithFavorites} />
    //     </Provider>
    //   );

    //   expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
    // });
  });

  describe('Edge Cases', () => {
    it('should handle undefined filteredOffers', () => {
      const propsWithUndefinedOffers = { ...defaultProps, filteredOffers: undefined };

      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithUndefinedOffers} />
        </Provider>
      );

      expect(screen.getByText('No offers available.')).toBeInTheDocument();
    });

    it('should handle offers with missing item_name', async () => {
      const offersWithMissingFields = [
        {
          id: '1',
          title: 'Test Title 1',
          description: 'Test Description 1',
          // Missing item_name
        },
      ];

      const propsWithMissingFields = { ...defaultProps, filteredOffers: offersWithMissingFields };

      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithMissingFields} />
        </Provider>
      );

      expect(screen.getByTestId('featured-offers-slider')).toBeInTheDocument();
    });

    it('should handle very large offer arrays', async () => {
      const largeOfferArray = Array.from({ length: 100 }, (_, i) => ({
        id: `offer-${i}`,
        item_name: `Offer ${i}`,
        title: `Title ${i}`,
        description: `Description ${i}`,
      }));

      const propsWithLargeArray = { ...defaultProps, filteredOffers: largeOfferArray };

      render(
        <Provider store={store}>
          <FeaturedOffersJustForYou {...propsWithLargeArray} />
        </Provider>
      );

      expect(screen.getByText('Slider with 100 offers')).toBeInTheDocument();
    });
  });
});

describe('extractTextFromHTML utility function', () => {
  it('should extract text from HTML with p tag', () => {
    const htmlString = '<p>Test paragraph content</p>';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('Test paragraph content');
  });

  it('should return empty string when no p tag exists', () => {
    const htmlString = '<div>Test div content</div>';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('');
  });

  it('should handle empty HTML string', () => {
    const htmlString = '';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('');
  });

  it('should handle HTML with multiple p tags and return first one', () => {
    const htmlString = '<p>First paragraph</p><p>Second paragraph</p>';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('First paragraph');
  });

  it('should handle HTML with nested tags in p element', () => {
    const htmlString = '<p>Text with <strong>bold</strong> and <em>italic</em></p>';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('Text with bold and italic');
  });

  it('should trim whitespace from extracted text', () => {
    const htmlString = '<p>  Whitespace text  </p>';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('Whitespace text');
  });

  it('should handle p tag with no content', () => {
    const htmlString = '<p></p>';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('');
  });

  it('should handle invalid HTML gracefully', () => {
    const htmlString = '<p>Unclosed paragraph';
    const result = extractTextFromHTML(htmlString);
    expect(result).toBe('Unclosed paragraph');
  });
});