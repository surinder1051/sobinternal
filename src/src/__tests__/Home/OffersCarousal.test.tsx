import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import OffersCarousal from "@/templates/home/_components/Content/OffersCarousal";

jest.mock('@/templates/slider/emblaExclusiveSlider', () => {
  return function MockEmblaExclusiveSlider({
    addedToListOffers,
    activeOffers,
    onVisibilityChange,
    openDialog,
    isOfferLoaded
  }: any) {
    return (
      <div data-testid="embla-slider">
        <div data-testid="active-offers-count">{activeOffers?.length || 0}</div>
        <div data-testid="added-offers-count">{addedToListOffers?.length || 0}</div>
        <button
          onClick={() => onVisibilityChange({ item_id: 'test-offer-1' }, true)}
          data-testid="visibility-trigger"
        >
          Trigger Visibility
        </button>
        <button onClick={openDialog} data-testid="open-dialog-trigger">
          Open Dialog
        </button>
        <div data-testid="is-offer-loaded">{isOfferLoaded ? 'loading' : 'loaded'}</div>
      </div>
    );
  };
});

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as = 'div', className, ...props }: any) => {
    const Component = as;
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock('@dxp-feed/ui', () => ({
  Text: ({ children, as = 'span', className, ...props }: any) => {
    const Component = as;
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  },
  Toast: ({ message, onClose, position, autoCloseDuration, closeButton, className, ...props }: any) => (
    <div
      data-testid="toast"
      className={className}
      data-position={position}
      data-duration={autoCloseDuration}
      {...props}
    >
      {message}
      {closeButton}
    </div>
  ),
}));

jest.mock('@/templates/home/_components/FallbackLayout/UserLoggedInFallback.tsx', () => {
  return function MockUserLoggedInFallback({
    title,
    description,
    actionOneText,
    actionTwoText,
    actionOne,
    actionTwo
  }: any) {
    return (
      <div data-testid="user-logged-in-fallback">
        <h2>{title}</h2>
        <p>{description}</p>
        {actionOneText && (
          <button onClick={actionOne} data-testid="action-one">
            {actionOneText}
          </button>
        )}
        {actionTwoText && (
          <button onClick={actionTwo} data-testid="action-two">
            {actionTwoText}
          </button>
        )}
      </div>
    );
  };
});

jest.mock('@/components/Link', () => {
  return function MockLink({ children, href, className, ...props }: any) {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock('@/helpers/useCommonFunctions', () => ({
  useLogin: () => ({
    loadLogin: jest.fn(),
  }),
}));

jest.mock('@/utils/redux/favOffers/actions', () => ({
  fetchFavoirateOffers: jest.fn(),
}));

jest.mock('@/utils/redux/gigya/scene', () => ({
  sceneStatesTrigger: jest.fn(),
}));

jest.mock('@/helpers/dataLayer', () => ({
  dataLayerProductViewList: jest.fn(),
}));

jest.mock('@dxp-feed/gigya', () => ({
  useGigya: () => ({
    gigya: {},
    isLoaded: true,
  }),
}));

jest.mock('@/helpers/gigyaCentralSsoHook', () => ({
  useGigyaAccountInfo: () => 'mock-gigya-token',
}));

process.env.NEXT_PUBLIC_BANNER = 'test-banner';

jest.useFakeTimers();

const createMockStore = (initialState: any = {}) => {
  const defaultState = {
    gigyaslice: {
      loggedIn: false,
      isLoading: false,
      scene: null,
      uid: null,
      ...initialState?.gigyaslice,
    },
    offersSlice: {
      activeOffers: [],
      loading: false,
      ...initialState.offersSlice,
    },
    favoirateOffersSlice: {
      favOffers: {
        basketBuilderOffers: [],
        favouriteOffers: [],
      },
      offersToBeAdded: [],
      ...initialState.favoirateOffersSlice,
    },
  };

  return configureStore({
    reducer: {
      gigyaslice: () => defaultState.gigyaslice,
      offersSlice: () => defaultState.offersSlice,
      favoirateOffersSlice: () => defaultState.favoirateOffersSlice,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

// Mock data
const mockActiveOffers = [
  {
    offerId: 'offer-1',
    description: 'Test Offer 1',
    bannerInd: ['test-banner'],
  },
  {
    offerId: 'offer-2',
    description: 'Test Offer 2',
    bannerInd: ['test-banner'],
  },
  {
    offerId: 'offer-3',
    description: 'Test Offer 3',
    bannerInd: ['other-banner'],
  },
];

const mockFavOffers = {
  basketBuilderOffers: [{ id: 'basket-1' }],
  favouriteOffers: [{ id: 'fav-1' }, { id: 'fav-2' }],
};

describe('OffersCarousal Component', () => {
  let mockStore: any;
  let mockDispatch: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
    mockDispatch = jest.fn();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.useFakeTimers();
  });

  const renderComponent = (storeState = {}) => {
    mockStore = createMockStore(storeState);
    mockStore.dispatch = mockDispatch;

    return render(
      <Provider store={mockStore}>
        <OffersCarousal />
      </Provider>
    );
  };

  describe('Component Rendering States', () => {
    // test('renders skeleton when loading', () => {
    //   renderComponent({
    //     gigyaslice: { isLoading: true },
    //   });

    //   expect(screen.getByTestId('offers-skeleton')).toBeInTheDocument();
    // });

    test('renders user not logged in fallback', () => {
      renderComponent({
        gigyaslice: {
          loggedIn: false,
          isLoading: false
        },
      });

      expect(screen.getByTestId('user-logged-in-fallback')).toBeInTheDocument();
      expect(screen.getByText("Don't miss out on new deals!")).toBeInTheDocument();
      expect(screen.getByText('Sign in now to unlock your exclusive offers.')).toBeInTheDocument();
      expect(screen.getByTestId('action-one')).toHaveTextContent('Log In');
      expect(screen.getByTestId('action-two')).toHaveTextContent('Sign Up');
    });

    test('renders scene card missing fallback', () => {
      renderComponent({
        gigyaslice: {
          loggedIn: true,
          isLoading: false,
          scene: null,
        },
      });

      expect(screen.getByTestId('user-logged-in-fallback')).toBeInTheDocument();
      expect(screen.getByText("Don't miss out on new deals!")).toBeInTheDocument();
      expect(screen.getByText('Add Scene+ to see your exclusive offers.')).toBeInTheDocument();
      expect(screen.getByTestId('action-one')).toHaveTextContent('Add your Scene+ Card');
    });

    // test('renders skeleton when offers are loading', () => {
    //   renderComponent({
    //     gigyaslice: {
    //       loggedIn: true,
    //       isLoading: false,
    //       scene: { cardNumber: '123456' },
    //     },
    //     offersSlice: { loading: true },
    //   });

    //   expect(screen.getByTestId('offers-skeleton')).toBeInTheDocument();
    // });

    test('renders embla slider when fully loaded', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
          favoirateOffersSlice: {
            favOffers: mockFavOffers,
          },
        });
      });

      await waitFor(() => {
        expect(screen.getByTestId('embla-slider')).toBeInTheDocument();
      });
    });
  });

  describe('Offers Filtering', () => {
    test('filters offers by banner indicator', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
        });
      });

      await waitFor(() => {
        const activeOffersCount = screen.getByTestId('active-offers-count');
        expect(activeOffersCount).toHaveTextContent('2');
      });
    });

    test('handles empty offers array', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: [],
            loading: false,
          },
        });
      });

      await waitFor(() => {
        const activeOffersCount = screen.getByTestId('active-offers-count');
        expect(activeOffersCount).toHaveTextContent('0');
      });
    });
  });

  describe('Favorite Offers Integration', () => {
    test('combines basket builder and favorite offers', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
          favoirateOffersSlice: {
            favOffers: mockFavOffers,
          },
        });
      });

      await waitFor(() => {
        const addedOffersCount = screen.getByTestId('added-offers-count');
        // Should combine basketBuilderOffers (1) + favouriteOffers (2) = 3
        expect(addedOffersCount).toHaveTextContent('3');
      });
    });

    test('handles missing favorite offers', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
          favoirateOffersSlice: {
            favOffers: null,
          },
        });
      });

      await waitFor(() => {
        const addedOffersCount = screen.getByTestId('added-offers-count');
        expect(addedOffersCount).toHaveTextContent('0');
      });
    });
  });

  describe('Toast Functionality', () => {
    // test('shows toast when dialog is opened', async () => {
    //   await act(async () => {
    //     renderComponent({
    //       gigyaslice: {
    //         loggedIn: true,
    //         isLoading: false,
    //         scene: { cardNumber: '123456' },
    //       },
    //       offersSlice: {
    //         activeOffers: mockActiveOffers,
    //         loading: false,
    //       },
    //     });
    //   });

    //   await waitFor(() => {
    //     const openDialogButton = screen.getByTestId('open-dialog-trigger');
    //     fireEvent.click(openDialogButton);
    //   });

    //   expect(screen.getByTestId('toast')).toBeInTheDocument();
    //   expect(screen.getByText('Your offer was successfully added to your Shopping List.')).toBeInTheDocument();
    //   expect(screen.getByText('View List')).toBeInTheDocument();
    // });

    test('toast auto-closes after 3 seconds', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
        });
      });

      await waitFor(() => {
        const openDialogButton = screen.getByTestId('open-dialog-trigger');
        fireEvent.click(openDialogButton);
      });

      expect(screen.getByTestId('toast')).toBeInTheDocument();

      act(() => {
        jest.advanceTimersByTime(3000);
      });

      await waitFor(() => {
        expect(screen.queryByTestId('toast')).not.toBeInTheDocument();
      });
    });

  });

  describe('Visibility Change and Analytics', () => {

    test('prevents duplicate analytics calls', async () => {
      const mockDataLayerProductViewList = require('@/helpers/dataLayer').dataLayerProductViewList;

      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
        });
      });

      await waitFor(() => {
        const visibilityTrigger = screen.getByTestId('visibility-trigger');
        fireEvent.click(visibilityTrigger);
        fireEvent.click(visibilityTrigger);
        fireEvent.click(visibilityTrigger);
      });

      await act(async () => {
        jest.runAllTimers();
      });

      expect(mockDataLayerProductViewList).toHaveBeenCalledTimes(1);
    });
  });

  describe('User Actions', () => {
    test('handles add scene card action', async () => {
      const mockSceneStatesTrigger = require('@/utils/redux/gigya/scene').sceneStatesTrigger;

      renderComponent({
        gigyaslice: {
          loggedIn: true,
          isLoading: false,
          scene: null,
        },
      });

      const addCardButton = screen.getByTestId('action-one');
      fireEvent.click(addCardButton);

      expect(mockDispatch).toHaveBeenCalledWith(
        mockSceneStatesTrigger({
          popupType: 'addCard',
          suppression: false,
        })
      );
    });
  });

  describe('Error Handling', () => {
    test('handles mulesoftOffers error gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });

      const problematicOffers = new Proxy([], {
        get() {
          throw new Error('Test error');
        },
      });

      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: problematicOffers,
            loading: false,
          },
        });
      });

      expect(consoleSpy).toHaveBeenCalledWith('Error fetching Mulesoft offers:', expect.any(Error));
      consoleSpy.mockRestore();
    });

    test('handles undefined activeOffers', async () => {
      await act(async () => {
        renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: undefined,
            loading: false,
          },
        });
      });

      await waitFor(() => {
        const activeOffersCount = screen.getByTestId('active-offers-count');
        expect(activeOffersCount).toHaveTextContent('0');
      });
    });
  });

  describe('Component Cleanup', () => {
    test('clears timeout on unmount', async () => {
      const { unmount } = await act(async () => {
        return renderComponent({
          gigyaslice: {
            loggedIn: true,
            isLoading: false,
            scene: { cardNumber: '123456' },
          },
          offersSlice: {
            activeOffers: mockActiveOffers,
            loading: false,
          },
        });
      });

      await waitFor(() => {
        const openDialogButton = screen.getByTestId('open-dialog-trigger');
        fireEvent.click(openDialogButton);
      });

      const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');

      unmount();

      expect(clearTimeoutSpy).toHaveBeenCalled();
      clearTimeoutSpy.mockRestore();
    });
  });
});

const OffersCarousalSkeleton = () => {
  return (
    <div
      data-testid="offers-skeleton"
      className="w-full bg-[url(/home/skelton_offers.svg)] bg-cover bg-no-repeat h-full min-h-[350px]"
    />
  );
};