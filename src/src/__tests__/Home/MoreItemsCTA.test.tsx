import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import MoreItems from "@/templates/home/_components/Content/MoreItemsCTA";

// Mock the external dependencies
jest.mock('@/components/Link', () => {
  return function MockLink({ children, href, target, className, rel, ...props }: any) {
    return (
      <a href={href} target={target} className={className} rel={rel} {...props}>
        {children}
      </a>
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

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as = 'span', className, ...props }: any) => {
    const Component = as;
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock('@dxp-feed/ui/Button', () => ({
  Button: ({ children, variant, asChild, ...props }: any) => {
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, { ...props, 'data-variant': variant });
    }
    return (
      <button {...props} data-variant={variant}>
        {children}
      </button>
    );
  },
}));

jest.mock('@/helpers/gpt', () => {
  return function MockAdSlot({ id, height, className, Fallback, ...props }: any) {
    return (
      <div data-testid="ad-slot" data-id={id} data-height={height} className={className} {...props}>
        {Fallback || <div>Ad Content</div>}
      </div>
    );
  };
});

jest.mock('@/utils/adsTempConstant', () => ({
  adsScript: {
    'test-page': {
      homeSobeysApp: {
        id: 'test-ad-id',
      },
    },
  },
}));

jest.mock('@/components/ImageWrapper', () => {
  return function MockImageWrapper({ src, alt, width, height, className, ...props }: any) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        {...props}
      />
    );
  };
});

// Add missing mocks
jest.mock('@/helpers/dataLayer', () => ({
  addDataLayer: jest.fn(),
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
}));

// Mock environment variables
process.env.NEXT_PUBLIC_AEM_PATH_URL = 'https://test-aem-path.com';

// Mock DOMParser
global.DOMParser = jest.fn(() => ({
  parseFromString: jest.fn((html, type) => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return { body: { textContent: div.textContent } };
  }),
})) as any;

// Create a mock store
const createMockStore = (initialState = {}) => {
  const mockAdsSclice = {
    page: 'test-page',
    ...initialState,
  };

  return configureStore({
    reducer: {
      adsSclice: () => mockAdsSclice,
    },
  });
};

// Mock data for testing
const mockColumnControl = {
  'column-1': {
    ':items': {
      bscards: {
        image: '/test-image-1.jpg',
        heading: 'Test Heading 1',
        description: '<p>Test description 1</p>',
        ctaList: [
          {
            link: '/test-link-1',
            linkTitle: 'Test Link 1',
            target: '_blank',
            ariaLabel: 'Test Aria Label 1',
          },
        ],
      },
    },
  },
  'column-2': {
    ':items': {
      bscards_1665747952: {
        image: '/test-image-2.jpg',
        heading: 'Test Heading 2',
        description: '<p>Test description 2</p>',
        ctaList: [
          {
            link: '/test-link-2',
            linkTitle: 'Test Link 2',
            target: '_self',
            ariaLabel: 'Test Aria Label 2',
          },
        ],
      },
    },
  },
  'column-3': {
    ':items': {
      applinks: {
        heading: 'App Links Heading',
        description: 'App links description',
        appstorelink: 'https://apps.apple.com/test',
        appstoreimage: '/app-store-image.jpg',
        appstoreimagealt: 'App Store',
        playstorelink: 'https://play.google.com/test',
        playstoreimage: '/play-store-image.jpg',
        playstoreimagealt: 'Play Store',
        logoimage: '/logo-image.jpg',
        logoimagealt: 'Logo',
      },
    },
  },
};

describe('MoreItems Component', () => {
  let mockStore: any;
  let addDataLayerMock: jest.Mock;

  beforeEach(() => {
    mockStore = createMockStore();
    addDataLayerMock = require('@/helpers/dataLayer').addDataLayer;
    addDataLayerMock.mockClear();
    jest.clearAllMocks();

    // Mock useAppSelector
    const mockUseAppSelector = require('@/utils/hooks/reactUseCustomHooks').useAppSelector;
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector({ adsSclice: { page: 'test-page' } })
    );
  });

  const renderComponent = (props = {}) => {
    const defaultProps = {
      columnControl: mockColumnControl,
      ...props,
    };

    return render(
      <Provider store={mockStore}>
        <MoreItems {...defaultProps} />
      </Provider>
    );
  };

  describe('Component Rendering', () => {
    test('renders without crashing', () => {
      renderComponent();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('renders with correct main container classes', () => {
      const { container } = renderComponent();
      const mainContainer = container.querySelector('.more-from-sobeys-section');
      expect(mainContainer).toBeInTheDocument();
      expect(mainContainer).toHaveClass('bg-brandWhite', 'pb-[0px]', 'lg:pb-[0px]');
    });

    test('renders grid layout correctly', () => {
      const { container } = renderComponent();
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass(
        'md:grid-cols-2',
        'lg:grid-cols-3',
        'gap-[12px]',
        'md:gap-[0]',
        'lg:gap-[24px]',
        'lg:pt-[0px]'
      );
    });
  });

  describe('Column 1 (First Card)', () => {
    test('renders first card with correct content', () => {
      renderComponent();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
      expect(screen.getByText('Test description 1')).toBeInTheDocument();
      expect(screen.getByText('Test Link 1')).toBeInTheDocument();
    });

    test('renders first card image with correct props', () => {
      renderComponent();
      const images = screen.getAllByAltText('Transaction Gif');
      const firstImage = images[0];
      expect(firstImage).toHaveAttribute('src', 'https://test-aem-path.com/test-image-1.jpg');
      expect(firstImage).toHaveAttribute('width', '464');
      expect(firstImage).toHaveAttribute('height', '218');
    });

    test('renders first card link with correct attributes', () => {
      renderComponent();
      const link = screen.getByRole('link', { name: 'Test Aria Label 1' });
      expect(link).toHaveAttribute('href', '/test-link-1');
      expect(link).toHaveAttribute('target', '_blank');
    });

    test('renders first card container with correct classes', () => {
      const { container } = renderComponent();
      const firstCard = container.querySelector('.col-span-1');
      expect(firstCard).toHaveClass(
        'bg-brandWhite',
        'rounded-xl',
        'shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]',
        'md:mr-[12px]',
        'lg:mr-[0]',
        'flex',
        'flex-col',
        'justify-start',
        'items-stretch'
      );
    });

    test('handles missing CTA list gracefully', () => {
      const columnControlWithoutCTA = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              ctaList: [],
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutCTA });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
      expect(screen.queryByText('Test Link 1')).not.toBeInTheDocument();
    });

    test('handles missing ctaList[0] gracefully', () => {
      const columnControlWithoutCTAFirstItem = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              ctaList: [null],
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutCTAFirstItem });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
      expect(screen.queryByText('Test Link 1')).not.toBeInTheDocument();
    });

    test('handles missing ctaList[0].link gracefully', () => {
      const columnControlWithoutCTALink = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              ctaList: [{ link: undefined, linkTitle: 'Test Link 1' }],
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutCTALink });
      const link = screen.getByRole('link', { name: /Test Link 1/i });
      expect(link).toHaveAttribute('href', '#');
    });

    test('handles missing heading gracefully', () => {
      const columnControlWithoutHeading = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              heading: undefined,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutHeading });
      expect(screen.queryByText('Test Heading 1')).not.toBeInTheDocument();
    });

    test('handles missing image gracefully', () => {
      const columnControlWithoutImage = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              image: undefined,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutImage });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });
  });

  describe('Column 2 (Second Card)', () => {
    test('renders second card with correct content', () => {
      renderComponent();
      expect(screen.getByText('Test Heading 2')).toBeInTheDocument();
      expect(screen.getByText('Test description 2')).toBeInTheDocument();
      expect(screen.getByText('Test Link 2')).toBeInTheDocument();
    });

    test('renders second card image with correct props', () => {
      renderComponent();
      const images = screen.getAllByAltText('Transaction Gif');
      const secondImage = images[1];
      expect(secondImage).toHaveAttribute('src', 'https://test-aem-path.com/test-image-2.jpg');
      expect(secondImage).toHaveAttribute('width', '464');
      expect(secondImage).toHaveAttribute('height', '218');
    });

    test('renders second card link with correct attributes', () => {
      renderComponent();
      const link = screen.getByRole('link', { name: 'Test Aria Label 2' });
      expect(link).toHaveAttribute('href', '/test-link-2');
      expect(link).toHaveAttribute('target', '_self');
    });

    test('renders second card container with correct classes', () => {
      const { container } = renderComponent();
      const secondCard = container.querySelectorAll('.col-span-1')[1];
      expect(secondCard).toHaveClass(
        'bg-brandWhite',
        'rounded-xl',
        'shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]',
        'md:ml-[12px]',
        'lg:ml-[0]',
        'flex',
        'flex-col',
        'justify-start',
        'items-stretch'
      );
    });

    test('handles missing CTA list gracefully for second card', () => {
      const columnControlWithoutCTA = {
        ...mockColumnControl,
        'column-2': {
          ':items': {
            bscards_1665747952: {
              ...mockColumnControl['column-2'][':items'].bscards_1665747952,
              ctaList: [],
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutCTA });
      expect(screen.getByText('Test Heading 2')).toBeInTheDocument();
      expect(screen.queryByText('Test Link 2')).not.toBeInTheDocument();
    });

    test('handles missing ctaList[0].link for second card gracefully', () => {
      const columnControlWithoutCTALink = {
        ...mockColumnControl,
        'column-2': {
          ':items': {
            bscards_1665747952: {
              ...mockColumnControl['column-2'][':items'].bscards_1665747952,
              ctaList: [{ link: '', linkTitle: 'Test Link 2', target: '_self', ariaLabel: 'Test Aria Label 2' }],
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutCTALink });
      expect(screen.getByText('Test Heading 2')).toBeInTheDocument();
      expect(screen.queryByText('Test Link 2')).not.toBeInTheDocument();
    });

    test('second card only renders CTA when link exists', () => {
      const columnControlWithoutLink = {
        ...mockColumnControl,
        'column-2': {
          ':items': {
            bscards_1665747952: {
              ...mockColumnControl['column-2'][':items'].bscards_1665747952,
              ctaList: [{ link: null, linkTitle: 'Test Link 2' }],
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutLink });
      expect(screen.getByText('Test Heading 2')).toBeInTheDocument();
      expect(screen.queryByText('Test Link 2')).not.toBeInTheDocument();
    });

    test('handles missing heading for second card gracefully', () => {
      const columnControlWithoutHeading = {
        ...mockColumnControl,
        'column-2': {
          ':items': {
            bscards_1665747952: {
              ...mockColumnControl['column-2'][':items'].bscards_1665747952,
              heading: undefined,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutHeading });
      expect(screen.queryByText('Test Heading 2')).not.toBeInTheDocument();
    });
  });

  describe('Column 3 (App Links)', () => {
    test('renders app store links with correct attributes', () => {
      renderComponent();
      const appStoreLinks = screen.getAllByRole('link', { name: /app store/i });
      expect(appStoreLinks.length).toBeGreaterThan(0);
      appStoreLinks.forEach(link => {
        expect(link).toHaveAttribute('href', 'https://apps.apple.com/test');
        expect(link).toHaveAttribute('target', '_blank');
      });
    });

    test('renders play store links with correct attributes', () => {
      renderComponent();
      const playStoreLinks = screen.getAllByRole('link', { name: /play store/i });
      expect(playStoreLinks.length).toBeGreaterThan(0);
      playStoreLinks.forEach(link => {
        expect(link).toHaveAttribute('href', 'https://play.google.com/test');
        expect(link).toHaveAttribute('target', '_blank');
      });
    });

    test('renders logo image with correct props', () => {
      renderComponent();
      const logoImages = screen.getAllByAltText('Logo');
      expect(logoImages.length).toBeGreaterThan(0);
      logoImages.forEach((logo) => {
        expect(logo).toHaveAttribute('src', 'https://test-aem-path.com/logo-image.jpg');
        expect(logo).toHaveAttribute('width', '215');
        expect(logo).toHaveAttribute('height', '270');
      });
    });

    test('calls addDataLayer on app store link click', () => {
      renderComponent();
      const appStoreLinks = screen.getAllByRole('link', { name: /App Store/i });
      fireEvent.click(appStoreLinks[0]);
      expect(addDataLayerMock).toHaveBeenCalledWith({
        event: "app_downloads",
        click_text: "iOS",
        click_url: "https://apps.apple.com/test",
        section: "tile",
        page_title: expect.any(String)
      });
    });

    test('calls addDataLayer on play store link click', () => {
      renderComponent();
      const playStoreLinks = screen.getAllByRole('link', { name: /Play Store/i });
      fireEvent.click(playStoreLinks[0]);
      expect(addDataLayerMock).toHaveBeenCalledWith({
        event: "app_downloads",
        click_text: "Android",
        click_url: "https://play.google.com/test",
        section: "tile",
        page_title: expect.any(String)
      });
    });

    test('handles missing app store link gracefully', () => {
      const columnControlWithoutAppStore = {
        ...mockColumnControl,
        'column-3': {
          ':items': {
            applinks: {
              ...mockColumnControl['column-3'][':items'].applinks,
              appstorelink: undefined,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutAppStore });
      const appStoreLinks = screen.getAllByRole('link', { name: /App Store/i });
      fireEvent.click(appStoreLinks[0]);
      expect(addDataLayerMock).toHaveBeenCalledWith({
        event: "app_downloads",
        click_text: "iOS",
        click_url: "default",
        section: "tile",
        page_title: expect.any(String)
      });
    });

    test('renders app links heading and description', () => {
      renderComponent();
      expect(screen.getAllByText('App Links Heading').length).toBeGreaterThan(0);
      expect(screen.getAllByText('App links description').length).toBeGreaterThan(0);
    });

    test('handles missing applinks data gracefully', () => {
      const columnControlWithoutApplinks = {
        ...mockColumnControl,
        'column-3': {
          ':items': {},
        },
      };
      renderComponent({ columnControl: columnControlWithoutApplinks });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('renders app store images with correct props', () => {
      renderComponent();
      const appStoreImages = screen.getAllByAltText('App Store');
      expect(appStoreImages.length).toBeGreaterThan(0);
      appStoreImages.forEach((img) => {
        expect(img).toHaveAttribute('src', 'https://test-aem-path.com/app-store-image.jpg');
        expect(img).toHaveAttribute('width', '107');
        expect(img).toHaveAttribute('height', '34');
      });
    });

    test('renders play store images with correct props', () => {
      renderComponent();
      const playStoreImages = screen.getAllByAltText('Play Store');
      expect(playStoreImages.length).toBeGreaterThan(0);
      playStoreImages.forEach((img) => {
        expect(img).toHaveAttribute('src', 'https://test-aem-path.com/play-store-image.jpg');
        expect(img).toHaveAttribute('width', '107');
        expect(img).toHaveAttribute('height', '34');
      });
    });

    test('renders logo with correct responsive classes', () => {
      const { container } = renderComponent();
      const logoLink = container.querySelector('.mobile-screen-image');
      expect(logoLink).toHaveClass('absolute', 'bottom-0', 'right-[10px]', '3xs:right-[20px]');
    });
  });

  describe('AdSlot Integration', () => {
    test('renders AdSlot component with correct props', () => {
      renderComponent();
      const adSlot = screen.getByTestId('ad-slot');
      expect(adSlot).toBeInTheDocument();
      expect(adSlot).toHaveAttribute('data-id', 'test-ad-id');
      expect(adSlot).toHaveAttribute('data-height', '100%');
    });

    test('renders AdSlot with correct classes', () => {
      renderComponent();
      const adSlot = screen.getByTestId('ad-slot');
      expect(adSlot).toHaveClass(
        'hidden',
        'xl:flex',
        '[&>div>iframe]:!rounded-lg',
        'items-center',
        'justify-center',
        'h-full',
        'min-h-full'
      );
    });

    test('renders AdSlot fallback content', () => {
      renderComponent();
      const adSlot = screen.getByTestId('ad-slot');
      expect(adSlot).toBeInTheDocument();
      expect(screen.getAllByText('App Links Heading').length).toBeGreaterThan(0);
    });

    test('handles missing adsScript gracefully', () => {
      jest.doMock('@/utils/adsTempConstant', () => ({
        adsScript: {},
      }));
      renderComponent();
      const adSlot = screen.getByTestId('ad-slot');
      expect(adSlot).toBeInTheDocument();
    });

    test('handles missing path from store gracefully', () => {
      const storeWithoutPath = createMockStore({ page: undefined });
      render(
        <Provider store={storeWithoutPath}>
          <MoreItems columnControl={mockColumnControl} />
        </Provider>
      );
      const adSlot = screen.getByTestId('ad-slot');
      expect(adSlot).toBeInTheDocument();
    });
  });

  describe('HTML Content Parsing', () => {
    test('parses HTML description correctly for first card', () => {
      renderComponent();
      expect(screen.getByText('Test description 1')).toBeInTheDocument();
    });

    test('parses HTML description correctly for second card', () => {
      renderComponent();
      expect(screen.getByText('Test description 2')).toBeInTheDocument();
    });

    test('handles empty description gracefully', () => {
      const columnControlWithEmptyDescription = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              description: '',
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithEmptyDescription });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles missing description gracefully', () => {
      const columnControlWithoutDescription = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              description: undefined,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithoutDescription });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles null description gracefully', () => {
      const columnControlWithNullDescription = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              description: null,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithNullDescription });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('DOMParser handles malformed HTML gracefully', () => {
      const columnControlWithMalformedHTML = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              description: '<p>Unclosed tag',
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithMalformedHTML });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles DOMParser returning null body', () => {
      global.DOMParser = jest.fn(() => ({
        parseFromString: jest.fn(() => ({
          body: null
        }))
      })) as any;

      const { container } = renderComponent();
      expect(container.querySelector('.more-from-sobeys-section')).toBeInTheDocument();
    });

    test('handles DOMParser body.textContent being null', () => {
      global.DOMParser = jest.fn(() => ({
        parseFromString: jest.fn(() => ({
          body: { textContent: null }
        }))
      })) as any;

      renderComponent();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    test('handles missing columnControl gracefully', () => {
      const { container } = renderComponent({ columnControl: null });
      expect(container.querySelector('.more-from-sobeys-section')).toBeInTheDocument();
    });

    test('handles missing column data gracefully', () => {
      const incompleteColumnControl = {
        'column-1': null,
        'column-2': null,
        'column-3': null,
      };
      const { container } = renderComponent({ columnControl: incompleteColumnControl });
      expect(container.querySelector('.more-from-sobeys-section')).toBeInTheDocument();
    });

    test('handles missing nested data gracefully', () => {
      const columnControlWithMissingData = {
        'column-1': {
          ':items': {},
        },
        'column-2': {
          ':items': {},
        },
        'column-3': {
          ':items': {},
        },
      };
      const { container } = renderComponent({ columnControl: columnControlWithMissingData });
      expect(container.querySelector('.more-from-sobeys-section')).toBeInTheDocument();
    });

    test('handles empty columnControl object gracefully', () => {
      const { container } = renderComponent({ columnControl: {} });
      expect(container.querySelector('.more-from-sobeys-section')).toBeInTheDocument();
    });

    test('handles undefined NEXT_PUBLIC_AEM_PATH_URL', () => {
      const originalEnv = process.env.NEXT_PUBLIC_AEM_PATH_URL;
      process.env.NEXT_PUBLIC_AEM_PATH_URL = undefined;

      renderComponent();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();

      process.env.NEXT_PUBLIC_AEM_PATH_URL = originalEnv;
    });

    // test('handles deeply nested missing properties', () => {
    //   const columnControlMissingDeep = {
    //     'column-1': {
    //       ':items': {
    //         bscards: {
    //           heading: 'Only Heading'
    //         }
    //       }
    //     },
    //     'column-2': {
    //       ':items': {
    //         bscards_1665747952: null
    //       }
    //     },
    //     'column-3': {
    //       ':items': {
    //         applinks: null
    //       }
    //     }
    //   };
    //   renderComponent({ columnControl: columnControlMissingDeep });
    //   expect(screen.getByText('Only Heading')).toBeInTheDocument();
    // });
  });

  describe('Redux Store Integration', () => {
    test('uses page value from Redux store', () => {
      const storeWithDifferentPage = createMockStore({ page: 'different-page' });
      render(
        <Provider store={storeWithDifferentPage}>
          <MoreItems columnControl={mockColumnControl} />
        </Provider>
      );
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles missing page value in store', () => {
      const storeWithMissingPage = createMockStore({ page: null });
      render(
        <Provider store={storeWithMissingPage}>
          <MoreItems columnControl={mockColumnControl} />
        </Provider>
      );
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles useAppSelector returning null', () => {
      const mockUseAppSelector = require('@/utils/hooks/reactUseCustomHooks').useAppSelector;
      mockUseAppSelector.mockImplementation(() => null);

      renderComponent();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles missing adsSclice in store', () => {
      const storeWithoutAdsSclice = configureStore({
        reducer: {},
      });
      render(
        <Provider store={storeWithoutAdsSclice}>
          <MoreItems columnControl={mockColumnControl} />
        </Provider>
      );
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });
  });

  describe('Responsive Design Classes', () => {
    test('has correct responsive classes on main grid', () => {
      const { container } = renderComponent();
      const gridContainer = container.querySelector('.grid');
      expect(gridContainer).toHaveClass('md:grid-cols-2', 'lg:grid-cols-3');
    });

    test('has correct responsive classes on first card', () => {
      const { container } = renderComponent();
      const firstCard = container.querySelector('.col-span-1');
      expect(firstCard).toHaveClass('md:mr-[12px]', 'lg:mr-[0]');
    });

    test('has correct responsive classes on second card', () => {
      const { container } = renderComponent();
      const secondCard = container.querySelectorAll('.col-span-1')[1];
      expect(secondCard).toHaveClass('md:ml-[12px]', 'lg:ml-[0]');
    });

    test('has correct responsive classes on third column', () => {
      const { container } = renderComponent();
      const thirdColumn = container.querySelector('.flex.xl\\:hidden');
      expect(thirdColumn).toHaveClass('col-span-1', 'md:col-span-3', 'lg:col-span-1', 'md:mt-[24px]', 'lg:mt-[0]');
    });
  });

  describe('Mobile and Tablet Section', () => {
    test('mobile section renders with correct container classes', () => {
      const { container } = renderComponent();
      const mobileSection = container.querySelector('.flex.xl\\:hidden');
      expect(mobileSection).toHaveClass(
        'col-span-1',
        'relative',
        'bg-primary200',
        'rounded-xl',
        'md:col-span-3',
        'lg:col-span-1',
        'md:mt-[24px]',
        'lg:mt-[0]'
      );
    });

    test('mobile section renders all required content', () => {
      renderComponent();
      expect(screen.getAllByText('App Links Heading').length).toBeGreaterThan(1);
      expect(screen.getAllByText('App links description').length).toBeGreaterThan(1);
    });

    test('mobile section has correct 2xl hidden/visible classes', () => {
      const { container } = renderComponent();
      const mobileContentBlocks = container.querySelectorAll('.contentouter');

      const mobileBlocks = Array.from(mobileContentBlocks).filter(block =>
        block.classList.contains('2xl:hidden') || block.classList.contains('2xl:flex')
      );

      expect(mobileBlocks.length).toBeGreaterThan(0);
    });
  });

  describe('Desktop AdSlot Fallback', () => {
    // test('desktop fallback content has correct responsive classes', () => {
    //   const { container } = renderComponent();
    //   const desktopFallback = container.querySelector('.hidden.xl\\:flex');
    //   expect(desktopFallback).toHaveClass(
    //     'col-span-1',
    //     'relative',
    //     'bg-primary200',
    //     'rounded-xl',
    //     'md:col-span-3',
    //     'lg:col-span-1',
    //     'md:mt-[24px]',
    //     'lg:mt-[0]'
    //   );
    // });

    test('desktop fallback renders 2xl specific content', () => {
      const { container } = renderComponent();
      const xl2Content = container.querySelector('.hidden.\\32 xl\\:flex');
      expect(xl2Content).toHaveClass('2xl:flex-col');
    });

    test('desktop fallback app store images have lg:h-[34px] class', () => {
      const { container } = renderComponent();
      const desktopImages = container.querySelectorAll('.hidden.\\32 xl\\:flex img[alt="App Store"], .hidden.\\32 xl\\:flex img[alt="Play Store"]');
      desktopImages.forEach(img => {
        expect(img).toHaveClass('lg:h-[34px]');
      });
    });
  });

  describe('DataLayer Analytics', () => {
    test('calls addDataLayer with correct data for iOS clicks', () => {
      renderComponent();
      const appStoreLinks = screen.getAllByRole('link', { name: /App Store/i });
      fireEvent.click(appStoreLinks[0]);

      expect(addDataLayerMock).toHaveBeenCalledWith({
        event: "app_downloads",
        click_text: "iOS",
        click_url: "https://apps.apple.com/test",
        section: "tile",
        page_title: expect.any(String)
      });
    });

    test('calls addDataLayer with correct data for Android clicks', () => {
      renderComponent();
      const playStoreLinks = screen.getAllByRole('link', { name: /Play Store/i });
      fireEvent.click(playStoreLinks[0]);

      expect(addDataLayerMock).toHaveBeenCalledWith({
        event: "app_downloads",
        click_text: "Android",
        click_url: "https://play.google.com/test",
        section: "tile",
        page_title: expect.any(String)
      });
    });

    // test('handles addDataLayer throwing an error', () => {
    //   const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });
    //   addDataLayerMock.mockImplementation(() => {
    //     throw new Error('DataLayer error');
    //   });

    //   renderComponent();
    //   const appStoreLinks = screen.getAllByRole('link', { name: /App Store/i });

    //   expect(() => {
    //     fireEvent.click(appStoreLinks[0]);
    //   }).not.toThrow();

    //   consoleSpy.mockRestore();
    // });

    // test('handles missing document.title gracefully', () => {
    //   const originalTitle = document.title;
    //   Object.defineProperty(document, 'title', {
    //     writable: true,
    //     value: ''
    //   });

    //   renderComponent();
    //   const appStoreLinks = screen.getAllByRole('link', { name: /App Store/i });
    //   fireEvent.click(appStoreLinks[0]);

    //   expect(addDataLayerMock).toHaveBeenCalledWith({
    //     event: "app_downloads",
    //     click_text: "iOS",
    //     click_url: "https://apps.apple.com/test",
    //     section: "tile",
    //     page_title: ""
    //   });

    //   Object.defineProperty(document, 'title', {
    //     writable: true,
    //     value: originalTitle
    //   });
    // });

    // test('handles missing play store link gracefully', () => {
    //   const columnControlWithoutPlayStore = {
    //     ...mockColumnControl,
    //     'column-3': {
    //       ':items': {
    //         applinks: {
    //           ...mockColumnControl['column-3'][':items'].applinks,
    //           playstorelink: undefined,
    //         },
    //       },
    //     },
    //   };
    //   renderComponent({ columnControl: columnControlWithoutPlayStore });
    //   const playStoreLinks = screen.getAllByRole('link', { name: /Play Store/i });
    //   fireEvent.click(playStoreLinks[0]);
    //   expect(addDataLayerMock).toHaveBeenCalledWith({
    //     event: "app_downloads",
    //     click_text: "Android",
    //     click_url: "default",
    //     section: "tile",
    //     page_title: expect.any(String)
    //   });
    // });
  });

  describe('Content Container Classes', () => {
    test('renders first card content container with correct classes', () => {
      const { container } = renderComponent();
      const contentContainer = container.querySelector('.contentouter');
      expect(contentContainer).toHaveClass(
        'p-[16px]',
        'lg:p-[24px]',
        'flex',
        'flex-col',
        'justify-between',
        'items-start',
        'h-full'
      );
    });

    test('renders second card content container with correct classes', () => {
      const { container } = renderComponent();
      const contentContainers = container.querySelectorAll('.contentouter');
      const secondContent = contentContainers[1];
      expect(secondContent).toHaveClass(
        'p-[16px]',
        'lg:p-[24px]',
        'flex',
        'flex-col',
        'justify-between',
        'items-start',
        'h-full'
      );
    });

    test('renders app links content container with correct classes', () => {
      const { container } = renderComponent();
      const appContentContainers = container.querySelectorAll('.contentouter');
      const appContent = Array.from(appContentContainers).find(container =>
        container.classList.contains('pb-[118px]')
      );
      expect(appContent).toHaveClass(
        'p-[16px]',
        'pb-[118px]',
        'mb:px-[24px]',
        'md:pb-[32px]',
        'lg:p-[32px]',
        'lg:pe-[72px]'
      );
    });
  });

  describe('Text Component Classes', () => {
    test('renders first card heading with correct classes', () => {
      const { container } = renderComponent();
      const heading = container.querySelector('h3');
      expect(heading).toHaveClass(
        'text-brandBlack',
        'text-[20px]',
        'font-extrabold',
        'leading-normal',
        'mb-[4px]',
        'md:mb-[8px]',
        'lg:mb-[16px]',
        'common-sec-title',
        'font-sans'
      );
    });

    test('renders second card heading with correct classes', () => {
      const { container } = renderComponent();
      const headings = container.querySelectorAll('h3');
      const secondHeading = headings[1];
      expect(secondHeading).toHaveClass(
        'text-brandBlack',
        'text-xl',
        'font-extrabold',
        'leading-normal',
        'mb-[4px]',
        'md:mb-[8px]',
        'lg:mb-[16px]',
        'common-sec-title',
        'font-sans'
      );
    });

    test('renders description with correct classes', () => {
      const { container } = renderComponent();
      const description = container.querySelector('p');
      expect(description).toHaveClass(
        'text-brandBlack',
        'text-body',
        'font-normal',
        'leading-normal',
        'mb-[16px]',
        'md:mb-[8px]',
        'lg:mb-[16px]'
      );
    });

    test('renders app links heading with correct classes', () => {
      const { container } = renderComponent();
      const appHeadings = container.querySelectorAll('h3');
      const appHeading = Array.from(appHeadings).find(heading =>
        heading.classList.contains('text-2xl')
      );
      expect(appHeading).toHaveClass(
        'text-brandBlack',
        'text-2xl',
        'font-extrabold',
        'leading-normal',
        'mb-[8px]',
        'lg:mb-[16px]',
        'common-sec-title'
      );
    });
  });

  describe('Image Components', () => {
    test('renders card images with correct classes', () => {
      const { container } = renderComponent();
      const cardImages = container.querySelectorAll('.imageouter img');
      cardImages.forEach(img => {
        expect(img).toHaveClass(
          'mx-auto',
          'w-full',
          'md:h-auto',
          'rounded-t-xl',
          'h-[135px]',
          'object-cover'
        );
      });
    });

    test('renders logo images with responsive classes', () => {
      const { container } = renderComponent();
      const logoImages = container.querySelectorAll('img[alt="Logo"]');
      logoImages.forEach(img => {
        expect(img).toHaveClass(
          'w-[160px]',
          'lg:w-[140px]',
          'xl:w-[200px]',
          '2xl:w-[215px]'
        );
      });
    });
  });

  describe('CSS Class Combinations', () => {
    test('verifies shadow classes are applied correctly', () => {
      const { container } = renderComponent();
      const shadowElements = container.querySelectorAll('.shadow-\\[0px_0px_4px_0px_rgba\\(0\\,0\\,0\\,0\\.25\\)\\]');
      expect(shadowElements.length).toBe(2);
    });

    test('verifies rounded corner classes', () => {
      const { container } = renderComponent();
      const roundedElements = container.querySelectorAll('.rounded-xl, .rounded-t-xl');
      expect(roundedElements.length).toBeGreaterThan(0);
    });

    test('verifies responsive grid classes', () => {
      const { container } = renderComponent();
      const gridElement = container.querySelector('.md\\:grid-cols-2');
      expect(gridElement).toHaveClass('lg:grid-cols-3');
    });

    test('verifies CTA links have correct classes', () => {
      const { container } = renderComponent();
      const ctaLinks = container.querySelectorAll('a[data-variant="primary"]');
      ctaLinks.forEach(link => {
        expect(link).toHaveClass(
          'font-normal',
          'border-[1px]',
          '!text-body',
          'px-[24px]'
        );
      });
    });
  });

  describe('Performance and Edge Cases', () => {
    test('handles very long descriptions gracefully', () => {
      const longDescription = '<p>' + 'a'.repeat(1000) + '</p>';
      const columnControlWithLongDesc = {
        ...mockColumnControl,
        'column-1': {
          ':items': {
            bscards: {
              ...mockColumnControl['column-1'][':items'].bscards,
              description: longDescription,
            },
          },
        },
      };
      renderComponent({ columnControl: columnControlWithLongDesc });
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('handles multiple render cycles gracefully', () => {
      const { rerender } = renderComponent();
      rerender(
        <Provider store={mockStore}>
          <MoreItems columnControl={mockColumnControl} />
        </Provider>
      );
      rerender(
        <Provider store={mockStore}>
          <MoreItems columnControl={mockColumnControl} />
        </Provider>
      );
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('component unmounts cleanly', () => {
      const { unmount } = renderComponent();
      unmount();
      expect(true).toBe(true);
    });

    // test('handles partial column-3 data', () => {
    //   const partialColumn3 = {
    //     ...mockColumnControl,
    //     'column-3': {
    //       ':items': {
    //         applinks: {
    //           heading: 'Only Heading',
    //         },
    //       },
    //     },
    //   };
    //   renderComponent({ columnControl: partialColumn3 });
    //   expect(screen.getByText('Only Heading')).toBeInTheDocument();
    // });
  });

  describe('Alt Text and Accessibility', () => {
    // test('handles undefined alt text for images', () => {
    //   const columnControlWithoutAltText = {
    //     ...mockColumnControl,
    //     'column-3': {
    //       ':items': {
    //         applinks: {
    //           ...mockColumnControl['column-3'][':items'].applinks,
    //           appstoreimagealt: undefined,
    //           playstoreimagealt: undefined,
    //           logoimagealt: undefined,
    //         },
    //       },
    //     },
    //   };
    //   renderComponent({ columnControl: columnControlWithoutAltText });
    //   expect(screen.getByText('App Links Heading')).toBeInTheDocument();
    // });

    test('handles empty string alt text', () => {
      const columnControlWithEmptyAltText = {
        ...mockColumnControl,
        'column-3': {
          ':items': {
            applinks: {
              ...mockColumnControl['column-3'][':items'].applinks,
              appstoreimagealt: '',
              playstoreimagealt: '',
              logoimagealt: '',
            },
          },
        },
      };
      const { container } = renderComponent({ columnControl: columnControlWithEmptyAltText });
      const images = container.querySelectorAll('img[alt=""]');
      expect(images.length).toBeGreaterThan(0);
    });
  });
});