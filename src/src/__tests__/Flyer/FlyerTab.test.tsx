import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import axios from 'axios';
import FlyerTab from '@/templates/flyer/_components/FlyerTab';
import { setCurrentPage } from '@/utils/redux/ads';
import { addDataLayer } from '@/helpers/dataLayer';
import useGoogleAdsReload from '@/utils/hooks/useGoogleAdsReload';
import { FLYER_ROUTES, FLYER_VIEWS } from '@/utils/constant';

// Mock dependencies
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
  usePathname: jest.fn(),
}));

jest.mock('axios');
jest.mock('@/helpers/dataLayer');
jest.mock('@/utils/hooks/useGoogleAdsReload');
jest.mock('@/templates/flyer/_components/FlyerPdf', () => {
  return function DisplayFlyer({ storeCode }: { storeCode: string }) {
    return <div data-testid="display-flyer">DisplayFlyer - {storeCode}</div>;
  };
});

jest.mock('@/templates/flyer/_components/FlyerGrid', () => {
  return function FlyerGrid() {
    return <div data-testid="flyer-grid">FlyerGrid</div>;
  };
});

jest.mock('@/helpers/gpt', () => {
  return function AdSlot({ id, className }: { id: string; className: string }) {
    return <div data-testid={`ad-slot-${id}`} className={className}>AdSlot</div>;
  };
});

jest.mock('@/templates/algolia/SearchProvider', () => {
  return function AlgoliaSearchProvider({ children, indexName }: { children: React.ReactNode; indexName: string }) {
    return <div data-testid={`algolia-provider-${indexName}`}>{children}</div>;
  };
});

// Mock UI components
jest.mock('@dxp-feed/ui/Row', () => ({
  Row: ({ children, ...props }: any) => <div data-testid="row" {...props}>{children}</div>
}));

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as = 'div', ...props }: any) => React.createElement(as, { ...props, 'data-testid': 'box' }, children)
}));

jest.mock('@dxp-feed/ui/Columns', () => ({
  Columns: ({ children, ...props }: any) => <div data-testid="columns" {...props}>{children}</div>
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as = 'p', ...props }: any) => React.createElement(as, { ...props, 'data-testid': 'text' }, children)
}));

jest.mock('@dxp-feed/ui/Button', () => ({
  Button: ({ children, ...props }: any) => <button data-testid="button" {...props}>{children}</button>
}));

jest.mock('@dxp-feed/ui', () => ({
  Tab: ({ children, onClick, index, className, ...props }: any) => (
    <button
      data-testid={`tab-${index}`}
      className={className}
      onClick={() => onClick && onClick(index)}
      {...props}
    >
      {children}
    </button>
  ),
  TabPanel: ({ children, index, ...props }: any) => (
    <div data-testid={`tab-panel-${index}`} {...props}>{children}</div>
  ),
  Tabs: ({ children, defaultActiveTab, ...props }: any) => (
    <div data-testid="tabs" data-default-active-tab={defaultActiveTab} {...props}>{children}</div>
  )
}));

jest.mock('@/components/Link', () => {
  return function Link({ children, onClick, href, ...props }: any) {
    return (
      <a
        data-testid="link"
        href={href}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  };
});

// Mock constants
jest.mock('@/utils/constant', () => ({
  FLYER_ROUTES: {
    FLYER: '/flyer',
    PRODUCT: '/flyer/product'
  },
  FLYER_VIEWS: {
    VIEW: 'view',
    LIST: 'list'
  }
}));

jest.mock('@/utils/adsTempConstant', () => ({
  adsScript: {
    '/flyer': {
      leaderboardTop_A: { id: 'ad-top-a' },
      rectangleMiddle_A: { id: 'ad-middle-a' },
      leaderboardBottom_A: { id: 'ad-bottom-a' },
      leaderboardTop_B: { id: 'ad-top-b' },
      leaderboardBottom_B: { id: 'ad-bottom-b' }
    },
    '/flyer/product': {
      leaderboardTop_A: { id: 'ad-product-top-a' },
      rectangleMiddle_A: { id: 'ad-product-middle-a' },
      leaderboardBottom_A: { id: 'ad-product-bottom-a' },
      leaderboardTop_B: { id: 'ad-product-top-b' },
      leaderboardBottom_B: { id: 'ad-product-bottom-b' }
    }
  }
}));

jest.mock('@/services/algolia/config', () => ({
  algoliaConfig: {
    indexNames: {
      products: 'test-products-index'
    }
  }
}));

// Create mock Redux store
const createMockStore = (initialState = {}) => {
  const adsSlice = {
    name: 'adsSclice',
    initialState: { page: '/flyer' },
    reducers: {
      setCurrentPage: (state: any, action: any) => {
        state.page = action.payload;
      }
    }
  };

  return configureStore({
    reducer: {
      adsSclice: (state = { page: '/flyer', ...initialState }, action) => {
        if (action.type === 'ads/setCurrentPage') {
          return { ...state, page: action.payload };
        }
        return state;
      }
    }
  });
};

// Test wrapper component
const TestWrapper = ({ children, initialState = {} }: { children: React.ReactNode; initialState?: any }) => {
  const store = createMockStore(initialState);
  return <Provider store={store}>{children}</Provider>;
};

describe('FlyerTab Component', () => {
  const mockRouter = {
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn()
  };

  const mockSearchParams = new URLSearchParams();
  const mockPathname = '/flyer';

  const defaultProps = {
    isGrid: true,
    setIsGrid: jest.fn(),
    storeCode: 'TEST123'
  };

  const mockFlyerData = {
    pdf_url: 'https://example.com/flyer.pdf'
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (usePathname as jest.Mock).mockReturnValue(mockPathname);
    (useSearchParams as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue(null),
      toString: jest.fn().mockReturnValue('')
    });
    (axios.get as jest.Mock).mockResolvedValue({ data: [mockFlyerData] });
    (useGoogleAdsReload as jest.Mock).mockImplementation(() => { });
    (addDataLayer as jest.Mock).mockImplementation(() => { });

    // Mock environment variable
    process.env.NEXT_PUBLIC_FLIP_FLYER_PDF_URL = 'https://api.example.com/flyer/';
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Component Rendering', () => {
    // it('should render the component with grid view by default', () => {
    //   render(
    //     <TestWrapper>
    //       <FlyerTab {...defaultProps} />
    //     </TestWrapper>
    //   );

    //   expect(screen.getByTestId('tabs')).toBeInTheDocument();
    //   expect(screen.getByText('Flyer Display :')).toBeInTheDocument();
    //   expect(screen.getByText('Print This Flyer')).toBeInTheDocument();
    //   expect(screen.getByTestId('display-flyer')).toBeInTheDocument();
    // });

    it('should render with list view when search params indicate list view', () => {
      (useSearchParams as jest.Mock).mockReturnValue({
        get: jest.fn().mockImplementation((key) => key === FLYER_VIEWS.VIEW ? FLYER_VIEWS.LIST : null),
        toString: jest.fn().mockReturnValue('view=list')
      });

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} isGrid={false} />
        </TestWrapper>
      );

      expect(screen.getByTestId('flyer-grid')).toBeInTheDocument();
      expect(screen.getByTestId('algolia-provider-test-products-index')).toBeInTheDocument();
    });

    it('should render both tab buttons', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByTestId('tab-0')).toBeInTheDocument();
      expect(screen.getByTestId('tab-1')).toBeInTheDocument();
    });

    // it('should render ad slots in list view', () => {
    //   render(
    //     <TestWrapper>
    //       <FlyerTab {...defaultProps} isGrid={false} />
    //     </TestWrapper>
    //   );

    //   fireEvent.click(screen.getByTestId('tab-1'));

    //   expect(screen.getByTestId('ad-slot-ad-top-a')).toBeInTheDocument();
    //   expect(screen.getByTestId('ad-slot-ad-top-b')).toBeInTheDocument();
    // });
  });

  describe('API Data Fetching', () => {
    it('should fetch flyer data on component mount', async () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(axios.get).toHaveBeenCalledWith('https://api.example.com/flyer/TEST123');
      });
    });

    // it('should handle API error gracefully', async () => {
    //   const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    //   (axios.get as jest.Mock).mockRejectedValue(new Error('API Error'));

    //   render(
    //     <TestWrapper>
    //       <FlyerTab {...defaultProps} />
    //     </TestWrapper>
    //   );

    //   await waitFor(() => {
    //     expect(consoleErrorSpy).toHaveBeenCalledWith('Error while fetching categories data:', expect.any(Error));
    //   });

    //   consoleErrorSpy.mockRestore();
    // });

    it('should refetch data when storeCode changes', async () => {
      const { rerender } = render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(axios.get).toHaveBeenCalledWith('https://api.example.com/flyer/TEST123');
      });

      jest.clearAllMocks();

      rerender(
        <TestWrapper>
          <FlyerTab {...defaultProps} storeCode="NEW456" />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(axios.get).toHaveBeenCalledWith('https://api.example.com/flyer/NEW456');
      });
    });
  });

  describe('Tab Functionality', () => {
    it('should switch to list view when tab 1 is clicked', async () => {
      const setIsGridMock = jest.fn();

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} setIsGrid={setIsGridMock} />
        </TestWrapper>
      );

      fireEvent.click(screen.getByTestId('tab-1'));

      expect(setIsGridMock).toHaveBeenCalledWith(false);
    });

    it('should switch to grid view when tab 0 is clicked', async () => {
      const setIsGridMock = jest.fn();

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} isGrid={false} setIsGrid={setIsGridMock} />
        </TestWrapper>
      );

      fireEvent.click(screen.getByTestId('tab-0'));

      expect(setIsGridMock).toHaveBeenCalledWith(true);
    });

    // it('should update URL params when switching tabs', () => {
    //   const mockSearchParamsInstance = {
    //     get: jest.fn().mockReturnValue(null),
    //     toString: jest.fn().mockReturnValue(''),
    //     delete: jest.fn(),
    //     set: jest.fn()
    //   };

    //   (useSearchParams as jest.Mock).mockReturnValue(mockSearchParamsInstance);

    //   // Mock URLSearchParams constructor
    //   const mockURLSearchParams = jest.fn().mockImplementation(() => ({
    //     delete: jest.fn(),
    //     set: jest.fn(),
    //     toString: jest.fn().mockReturnValue('view=list')
    //   }));
    //   global.URLSearchParams = mockURLSearchParams;

    //   render(
    //     <TestWrapper>
    //       <FlyerTab {...defaultProps} />
    //     </TestWrapper>
    //   );

    //   fireEvent.click(screen.getByTestId('tab-1'));

    //   expect(mockURLSearchParams).toHaveBeenCalledWith(mockSearchParamsInstance);
    // });
  });

  describe('Print Functionality', () => {
    // it('should trigger download when print button is clicked', async () => {
    //   // Mock document methods
    //   const mockLink = {
    //     href: '',
    //     click: jest.fn(),
    //     style: {}
    //   };
    //   const createElementSpy = jest.spyOn(document, 'createElement').mockReturnValue(mockLink as any);
    //   const appendChildSpy = jest.spyOn(document.body, 'appendChild').mockImplementation(() => mockLink as any);
    //   const removeChildSpy = jest.spyOn(document.body, 'removeChild').mockImplementation(() => mockLink as any);

    //   render(
    //     <TestWrapper>
    //       <FlyerTab {...defaultProps} />
    //     </TestWrapper>
    //   );

    //   await waitFor(() => {
    //     expect(axios.get).toHaveBeenCalled();
    //   });

    //   const printButton = screen.getByTestId('link');
    //   fireEvent.click(printButton);

    //   await waitFor(() => {
    //     expect(addDataLayer).toHaveBeenCalledWith({
    //       event: 'cta_click',
    //       click_text: 'print_flyer',
    //       click_url: mockFlyerData.pdf_url,
    //       page_title: 'flyer'
    //     });
    //   });

    //   expect(createElementSpy).toHaveBeenCalledWith('a');
    //   expect(mockLink.href).toBe(mockFlyerData.pdf_url);
    //   expect(mockLink.click).toHaveBeenCalled();

    //   createElementSpy.mockRestore();
    //   appendChildSpy.mockRestore();
    //   removeChildSpy.mockRestore();
    // });

    // it('should handle download error gracefully', async () => {
    //   const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    //   const createElementSpy = jest.spyOn(document, 'createElement').mockImplementation(() => {
    //     throw new Error('Download failed');
    //   });

    //   render(
    //     <TestWrapper>
    //       <FlyerTab {...defaultProps} />
    //     </TestWrapper>
    //   );

    //   await waitFor(() => {
    //     expect(axios.get).toHaveBeenCalled();
    //   });

    //   const printButton = screen.getByTestId('link');
    //   fireEvent.click(printButton);

    //   await waitFor(() => {
    //     expect(consoleErrorSpy).toHaveBeenCalledWith('Error downloading pdf:', expect.any(Error));
    //   });

    //   createElementSpy.mockRestore();
    //   consoleErrorSpy.mockRestore();
    // });
  });

  describe('Redux Integration', () => {
    it('should dispatch setCurrentPage action when isGrid changes', () => {
      const store = createMockStore();
      const dispatchSpy = jest.spyOn(store, 'dispatch');

      render(
        <Provider store={store}>
          <FlyerTab {...defaultProps} />
        </Provider>
      );

      expect(dispatchSpy).toHaveBeenCalledWith(expect.objectContaining({
        type: 'ads/setCurrentPage',
        payload: '/flyer'
      }));
    });

    it('should use current page from Redux state', () => {
      const initialState = { page: '/flyer/product' };

      render(
        <TestWrapper initialState={initialState}>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      expect(useGoogleAdsReload).toHaveBeenCalledWith(
        expect.arrayContaining(['ad-product-top-a', 'ad-product-middle-a']),
        [true]
      );
    });
  });

  describe('Google Ads Integration', () => {
    it('should call useGoogleAdsReload with correct ad IDs', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      expect(useGoogleAdsReload).toHaveBeenCalledWith(
        ['ad-top-a', 'ad-middle-a', 'ad-bottom-a', 'ad-top-b', 'ad-bottom-b'],
        [true]
      );
    });

    it('should reload ads when isGrid state changes', () => {
      const { rerender } = render(
        <TestWrapper>
          <FlyerTab {...defaultProps} isGrid={true} />
        </TestWrapper>
      );

      rerender(
        <TestWrapper>
          <FlyerTab {...defaultProps} isGrid={false} />
        </TestWrapper>
      );

      expect(useGoogleAdsReload).toHaveBeenCalledWith(
        expect.any(Array),
        [false]
      );
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByLabelText('Flyer Tabs')).toBeInTheDocument();
      expect(screen.getByLabelText('Flyer Grid View')).toBeInTheDocument();
      expect(screen.getByLabelText('Flyer List View')).toBeInTheDocument();
      expect(screen.getAllByLabelText('Print This Flyer')).toHaveLength(2);
    });

    it('should handle keyboard navigation on print button', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      const printButton = screen.getByTestId('link');
      const clickSpy = jest.spyOn(printButton, 'click');

      fireEvent.keyDown(printButton, { key: 'Enter' });

      expect(clickSpy).toHaveBeenCalled();
    });

    it('should have proper role attributes', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByRole('tablist')).toBeInTheDocument();
    });
  });

  describe('Initial State Based on URL Params', () => {
    it('should initialize with list view when URL params indicate list view', () => {
      (useSearchParams as jest.Mock).mockReturnValue({
        get: jest.fn().mockImplementation((key) => key === FLYER_VIEWS.VIEW ? FLYER_VIEWS.LIST : null),
        toString: jest.fn().mockReturnValue('view=list')
      });

      const setIsGridMock = jest.fn();

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} setIsGrid={setIsGridMock} />
        </TestWrapper>
      );

      expect(setIsGridMock).toHaveBeenCalledWith(false);
    });

    it('should initialize with grid view by default', () => {
      const setIsGridMock = jest.fn();

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} setIsGrid={setIsGridMock} />
        </TestWrapper>
      );

      // setIsGrid should not be called in useEffect when not in list view
      expect(setIsGridMock).not.toHaveBeenCalled();
    });
  });

  describe('Component Props', () => {
    it('should pass storeCode to DisplayFlyer component', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} storeCode="CUSTOM123" />
        </TestWrapper>
      );

      expect(screen.getByText('DisplayFlyer - CUSTOM123')).toBeInTheDocument();
    });

    it('should handle undefined storeCode', () => {
      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} storeCode={undefined} />
        </TestWrapper>
      );

      expect(screen.getByTestId('display-flyer')).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('should handle missing environment variable gracefully', async () => {
      delete process.env.NEXT_PUBLIC_FLIP_FLYER_PDF_URL;

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(axios.get).toHaveBeenCalledWith('undefinedTEST123');
      });
    });

    it('should handle missing flyer data', async () => {
      (axios.get as jest.Mock).mockResolvedValue({ data: [] });

      render(
        <TestWrapper>
          <FlyerTab {...defaultProps} />
        </TestWrapper>
      );

      const printButton = screen.getByTestId('link');
      fireEvent.click(printButton);

      // Should not crash when data is undefined
      expect(printButton).toBeInTheDocument();
    });
  });
});
