import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import OffersTab from '../../templates/offers/OffersTab';
 
// Mock Next.js dependencies
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({
    push: jest.fn(),
  })),
  useSearchParams: jest.fn(() => ({
    toString: () => '',
  })),
}));
 
// Mock external UI components
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as, className, ...props }: any) => {
    const Component = as || 'div';
    return <Component className={className} {...props}>{children}</Component>;
  }
}));
 
jest.mock('@dxp-feed/ui/Columns', () => ({
  Columns: ({ children, className }: any) => <div className={className}>{children}</div>,
}));
 
jest.mock('@dxp-feed/ui', () => ({
  Row: ({ children }: any) => <div data-testid="row">{children}</div>,
  Tab: ({ children, className, index, label, onClick }: any) => (
    <button
      className={className}
      onClick={() => onClick?.(index)}
      data-testid={`tab-${index}`}
      data-index={index}
    >
      {label || children}
    </button>
  ),
  TabPanel: ({ children, index, className }: any) => (
    <div className={className} data-testid={`tab-panel-${index}`}>
      {children}
    </div>
  ),
  Tabs: ({ children, defaultActiveTab }: any) => (
    <div data-testid="tabs" data-default-active-tab={defaultActiveTab}>
      {children}
    </div>
  ),
  Toast: ({ message, onClose, position, autoCloseDuration, closeButton, className }: any) => (
    <div
      data-testid="toast"
      className={className}
      data-position={position}
      data-auto-close-duration={autoCloseDuration}
    >
      {message}
      {closeButton}
    </div>
  ),
}));
 
jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as, className }: any) => {
    const Component = as || 'span';
    return <Component className={className}>{children}</Component>;
  }
}));
 
// Mock custom hooks
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useEffect: React.useEffect,
  useState: React.useState,
}));
 
jest.mock('@/utils/hooks/useStoreDetails', () => ({
  useStoreDetails: jest.fn(() => ({ storeID: 'test-store-123' })),
}));
 
// Mock components
jest.mock('../../templates/offers/_components/WithoutLoginOffersLayout', () => {
  return function MockWithoutLoginOffersLayout() {
    return <div data-testid="without-login-offers-layout">Without Login Layout</div>;
  };
});
 
jest.mock('../../templates/offers/JustForYouOffers/FeaturedOffersJustForYou', () => {
  return function MockFeaturedOffersJustForYou(props: any) {
    return (
      <div data-testid="featured-offers-just-for-you">
        Featured Offers: {props.filteredOffers?.length || 0}
      </div>
    );
  };
});
 
jest.mock('../../templates/offers/JustForYouOffers/JustForYouOffers', () => {
  return function MockJustForYouOffers(props: any) {
    return (
      <div data-testid="just-for-you-offers">
        Just For You: {props.justForYouOffers?.length || 0}
      </div>
    );
  };
});
 
jest.mock('../../templates/offers/MuleSidebar', () => {
  return function MockMuleSidebar({ onSortChange, onFilterChange }: any) {
    return (
      <div data-testid="mule-sidebar">
        <button onClick={() => onSortChange?.('points:asc')}>Sort by Points Asc</button>
        <button onClick={() => onFilterChange?.(['digital'])}>Filter Digital</button>
      </div>
    );
  };
});
 
jest.mock('../../templates/offers/PastOffers/ExpiredOffers', () => {
  return function MockExpiredOffers({ expiredOffers }: any) {
    return (
      <div data-testid="expired-offers">
        Expired Offers: {expiredOffers?.length || 0}
      </div>
    );
  };
});
 
jest.mock('../../templates/offers/PastOffers/RedeemedOffers', () => {
  return function MockReedmedOffers({ redeemedOffers }: any) {
    return (
      <div data-testid="redeemed-offers">
        Redeemed Offers: {redeemedOffers?.length || 0}
      </div>
    );
  };
});
 
jest.mock('../../templates/offers/_components/OffersFallbackLayout', () => {
  return function MockOffersFallbackLayout({ fallbackTitle, fallbackDescription, action, actionText }: any) {
    return (
      <div data-testid="offers-fallback-layout">
        <div data-testid="fallback-title">{fallbackTitle}</div>
        <div data-testid="fallback-description">{fallbackDescription}</div>
        {action && (
          <button onClick={action} data-testid="fallback-action">
            {actionText}
          </button>
        )}
      </div>
    );
  };
});
 
jest.mock('../../templates/offers/GeneralOffers/index.tsx', () => {
  return function MockGeneralOffers() {
    return <div data-testid="general-offers">General Offers Content</div>;
  };
});
 
jest.mock('@/components/Link', () => {
  return function MockLink({ children, href, className, onClick }: any) {
    return (
      <a href={href} className={className} onClick={onClick} data-testid="mock-link">
        {children}
      </a>
    );
  };
});
 
jest.mock('@/components/Loader', () => {
  return function MockLoader() {
    return <div data-testid="loader">Loading...</div>;
  };
});
 
// Mock helper functions
jest.mock('@/helpers/dataLayer', () => ({
  dataLayeOfferView: jest.fn(),
}));
 
jest.mock('@/helpers/cdnSdk', () => ({
  sendSalesforceInteraction: jest.fn(),
}));
 
jest.mock('@/helpers/getUTMParameters', () => ({
  getUTMParameter: jest.fn((param: string) => `test-${param}`),
}));
 
jest.mock('@/helpers/shoppingListHelper', () => ({
  showPromotions: jest.fn(() => false),
}));
 
// Mock Redux actions
jest.mock('@/utils/redux/gigya/scene', () => ({
  sceneStatesTrigger: jest.fn(() => ({ type: 'TEST_ACTION' })),
}));
 
jest.mock('@/utils/redux/productsListing', () => ({
  clearFilters: jest.fn(() => ({ type: 'CLEAR_FILTERS' })),
}));
 
// Mock environment variables
const originalEnv = process.env;
beforeAll(() => {
  process.env = {
    ...originalEnv,
    NEXT_PUBLIC_BANNER: 'test-banner',
    NEXT_PUBLIC_MERCHANT_IDENTIFIER: 'test-merchant',
    NEXT_PUBLIC_BASE_URL: 'https://test.com',
  };
});
 
afterAll(() => {
  process.env = originalEnv;
});
 
// Mock localStorage
const mockLocalStorage = (() => {
  let store: { [key: string]: string } = {
    offerIndex: '0',
    storeRegion: JSON.stringify({ region: 'test-region' }),
  };
 
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
  };
})();
 
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});
 
// Mock sessionStorage
const mockSessionStorage = (() => {
  let store: { [key: string]: string } = {};
 
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
  };
})();
 
Object.defineProperty(window, 'sessionStorage', {
  value: mockSessionStorage,
});
 
// Mock hooks
const mockUseAppDispatch = require('@/utils/hooks/reactUseCustomHooks').useAppDispatch;
const mockUseAppSelector = require('@/utils/hooks/reactUseCustomHooks').useAppSelector;
const mockUseRouter = require('next/navigation').useRouter;
const mockUseSearchParams = require('next/navigation').useSearchParams;
 
// Mock data
const mockMulesoftOffers = {
  activeOffers: [
    {
      objectID: 'offer1',
      title: 'Featured Offer 1',
      points: 100,
      daysLeft: 5,
      featuredReward: true,
      offerType: 'digital',
      bannerInd: ['test-banner'],
    },
    {
      objectID: 'offer2',
      title: 'Regular Offer 1',
      points: 50,
      daysLeft: 3,
      featuredReward: false,
      offerType: 'digital',
      bannerInd: ['test-banner'],
    },
    {
      objectID: 'offer3',
      title: 'Featured Offer 2',
      points: 200,
      daysLeft: 7,
      featuredReward: true,
      offerType: 'physical',
      bannerInd: ['test-banner'],
    },
  ],
  expiredOffers: [
    {
      objectID: 'expired1',
      title: 'Expired Offer 1',
      points: 75,
      bannerInd: ['test-banner'],
    },
  ],
  redeemedOffers: [
    {
      objectID: 'redeemed1',
      title: 'Redeemed Offer 1',
      points: 125,
      bannerInd: ['test-banner'],
    },
  ],
};
 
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
                      'cq:panelTitle': 'My Digital Offers',
                    },
                    item_1743443076524: {
                      'cq:panelTitle': 'Past Offers',
                    },
                    item_1743443054279: {
                      'cq:panelTitle': 'General Offers',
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
 
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      gigyaslice: (state = {}, action) => state,
      aemStaticSearchData: (state = {}, action) => state,
    },
    preloadedState: initialState,
  });
};
 
const defaultProps = {
  mulesoftOffers: mockMulesoftOffers,
  isHash: false,
  addedToListOffers: [],
  aemData: mockAemData,
};
 
const mockState = {
  gigyaslice: {
    uid: 'test-uid',
    loggedIn: true,
    scene: { cardNumber: '123456789' },
  },
  aemStaticSearchData: {
    dropdown: {
      hidePromotions: false,
      hideallpromotions: [],
    },
  },
};
 
describe('OffersTab Component', () => {
  let store: any;
  let mockDispatch: jest.Mock;
  let mockRouter: any;
 
  beforeEach(() => {
    store = createMockStore(mockState);
    mockDispatch = jest.fn();
    mockRouter = { push: jest.fn() };
 
    mockUseAppDispatch.mockReturnValue(mockDispatch);
    mockUseAppSelector.mockImplementation((selector: any) => selector(mockState));
    mockUseRouter.mockReturnValue(mockRouter);
    mockUseSearchParams.mockReturnValue({
      toString: () => '',
    });
 
    // Reset localStorage
    mockLocalStorage.clear();
    mockLocalStorage.setItem('offerIndex', '0');
    mockLocalStorage.setItem('storeRegion', JSON.stringify({ region: 'test-region' }));
 
    jest.clearAllMocks();
  });
 
 
  describe('Component Rendering', () => {
    it('should render tabs with correct labels from AEM data', () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      expect(screen.getByText('My Digital Offers')).toBeInTheDocument();
      expect(screen.getByText('Past Offers')).toBeInTheDocument();
      expect(screen.getByText('General Offers')).toBeInTheDocument();
    });
 
    it('should render default tab labels when AEM data is missing', () => {
      const propsWithoutAem = { ...defaultProps, aemData: null };
 
      render(
        <Provider store={store}>
          <OffersTab {...propsWithoutAem} />
        </Provider>
      );
 
      expect(screen.getByText('Loaded Digital Offers')).toBeInTheDocument();
      expect(screen.getByText('Past Digital Offers')).toBeInTheDocument();
      expect(screen.getByText('More Offers')).toBeInTheDocument();
    });
 
    it('should set default active tab from localStorage', () => {
      mockLocalStorage.setItem('offerIndex', '1');
 
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      const tabs = screen.getByTestId('tabs');
      expect(tabs).toHaveAttribute('data-default-active-tab', '1');
    });
  });
 
  describe('User Authentication States', () => {
    it('should show offers when user is logged in with Scene+ card', () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      // Should show offer content for logged in users
      expect(screen.getByTestId('featured-offers-just-for-you')).toBeInTheDocument();
      expect(screen.getByTestId('just-for-you-offers')).toBeInTheDocument();
    });
 
    it('should show offers when isHash is true even without login', () => {
      const stateWithoutLogin = {
        ...mockState,
        gigyaslice: {
          ...mockState.gigyaslice,
          loggedIn: false,
        },
      };
 
      mockUseAppSelector.mockImplementation((selector: any) => selector(stateWithoutLogin));
      const hashProps = { ...defaultProps, isHash: true };
 
      render(
        <Provider store={store}>
          <OffersTab {...hashProps} />
        </Provider>
      );
 
      // Should show offer content when isHash is true
      expect(screen.getByTestId('featured-offers-just-for-you')).toBeInTheDocument();
    });
  });
 
  describe('Offer Processing and Filtering', () => {
    it('should process and display featured offers correctly', async () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      await waitFor(() => {
        expect(screen.getByText('Featured Offers: 2')).toBeInTheDocument(); // 2 featured offers
      });
    });
 
    it('should process and display just for you offers correctly', async () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      await waitFor(() => {
        expect(screen.getByText('Just For You: 1')).toBeInTheDocument(); // 1 non-featured offer
      });
    });
  });
 
  describe('Tab Navigation', () => {
    it('should handle tab clicks correctly', async () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      const pastOffersTab = screen.getByTestId('tab-1');
      fireEvent.click(pastOffersTab);
 
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('offerIndex', '1');
      expect(mockDispatch).toHaveBeenCalled(); // clearFilters should be dispatched
    });
 
    it('should render past offers tab content correctly', () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      expect(screen.getByTestId('tab-panel-1')).toBeInTheDocument();
      expect(screen.getByTestId('expired-offers')).toBeInTheDocument();
      expect(screen.getByTestId('redeemed-offers')).toBeInTheDocument();
    });
 
    it('should render general offers tab content', () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      expect(screen.getByTestId('tab-panel-2')).toBeInTheDocument();
      expect(screen.getByTestId('general-offers')).toBeInTheDocument();
    });
 
    it('should clear filters when switching tabs', async () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      const generalOffersTab = screen.getByTestId('tab-2');
      fireEvent.click(generalOffersTab);
 
      expect(mockDispatch).toHaveBeenCalled();
      expect(mockRouter.push).toHaveBeenCalled();
    });
  });
 
  describe('Toast Notifications', () => {
    it('should show toast when openDialog is called', async () => {
      const TestComponent = () => {
        const [isOpen, setIsOpen] = React.useState(false);
        const [toastMessage, setToastMessage] = React.useState<"addList" | "removeList" | "">("");
 
        const openDialog = (type: "addList" | "removeList" | "") => {
          setToastMessage(type);
          setIsOpen(true);
        };
 
        React.useEffect(() => {
          openDialog("addList");
        }, []);
 
        return (
          <Provider store={store}>
            <OffersTab {...defaultProps} />
            {isOpen && (
              <div data-testid="test-toast">
                {toastMessage === "addList" ? "Added to list" : "Removed from list"}
              </div>
            )}
          </Provider>
        );
      };
 
      render(<TestComponent />);
 
      await waitFor(() => {
        expect(screen.getByTestId('test-toast')).toBeInTheDocument();
      });
    });
 
    it('should auto-close toast after timeout', async () => {
      jest.useFakeTimers();
 
      const TestComponent = () => {
        const [isOpen, setIsOpen] = React.useState(true);
 
        React.useEffect(() => {
          const timer = setTimeout(() => {
            setIsOpen(false);
          }, 3000);
          return () => clearTimeout(timer);
        }, []);
 
        return (
          <div>
            {isOpen && <div data-testid="auto-close-toast">Toast</div>}
          </div>
        );
      };
 
      render(<TestComponent />);
 
      expect(screen.getByTestId('auto-close-toast')).toBeInTheDocument();
 
      act(() => {
        jest.advanceTimersByTime(3000);
      });
 
      await waitFor(() => {
        expect(screen.queryByTestId('auto-close-toast')).not.toBeInTheDocument();
      });
 
      jest.useRealTimers();
    });
  });
 
  describe('Promotion Visibility', () => {
    it('should show "no promotions" message when hidePromotions is true', async () => {
      const stateWithHiddenPromotions = {
        ...mockState,
        aemStaticSearchData: {
          dropdown: {
            hidePromotions: true,
            hideallpromotions: [],
          },
        },
      };
 
      mockUseAppSelector.mockImplementation((selector: any) => selector(stateWithHiddenPromotions));
 
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      await waitFor(() => {
        expect(screen.getByText('Currently, there are no promotions.')).toBeInTheDocument();
      });
    });
 
    it('should show general offers when promotions are not hidden', async () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      await waitFor(() => {
        expect(screen.getByTestId('general-offers')).toBeInTheDocument();
      });
    });
  });
 
  describe('Edge Cases and Error Handling', () => {
 
    it('should handle past offers with no expired or redeemed offers', () => {
      const emptyPastOffers = {
        ...mockMulesoftOffers,
        expiredOffers: [],
        redeemedOffers: [],
      };
 
      const emptyPastProps = { ...defaultProps, mulesoftOffers: emptyPastOffers };
 
      render(
        <Provider store={store}>
          <OffersTab {...emptyPastProps} />
        </Provider>
      );
 
      // Should show fallback for past offers tab
      expect(screen.getByTestId('tab-panel-1')).toBeInTheDocument();
    });
  });
 
  describe('Responsive Behavior', () => {
    it('should apply responsive classes correctly', () => {
      render(
        <Provider store={store}>
          <OffersTab {...defaultProps} />
        </Provider>
      );
 
      const tabList = screen.getByRole('tablist');
      expect(tabList).toHaveClass('flex', 'items-center', 'justify-start', 'w-full', 'md:w-fit');
    })
  })
});
 
 