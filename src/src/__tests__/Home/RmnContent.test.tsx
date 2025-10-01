
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import RmnContent from '@/templates/home/RmnContent';
import { useAppSelector, useEffect, useState } from '@/utils/hooks/reactUseCustomHooks';
import useMediaQuery from '@/utils/hooks/useMediaQuery';
import { useGigya } from '@dxp-feed/gigya';
import { fetchSecondryContainerData } from '@/services/aem';

// Mock CSS imports
jest.mock('@/styles/home.css', () => ({}));

// Mock all external dependencies
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as: Component = 'div', className, ...props }: any) =>
    React.createElement(Component, { 'data-testid': 'box-component', className, ...props }, children),
}));

jest.mock('@/templates/home/_components/Content/OffersCarousal', () => {
  return function OffersCarousal(props: any) {
    return <div data-testid="offers-carousal" {...props} />;
  };
});

jest.mock('@/templates/home/_components/Content/RecipeCarousal', () => {
  return function Recipe({ homepageBanner, homePageRecipeData }: any) {
    return (
      <div data-testid="recipe-carousal">
        <div data-testid="homepage-banner">{JSON.stringify(homepageBanner)}</div>
        <div data-testid="recipe-data">{JSON.stringify(homePageRecipeData)}</div>
      </div>
    );
  };
});

jest.mock('@/templates/home/_components/Content/MoreItemsCTA', () => {
  return function MoreItems({ columnControl }: any) {
    return <div data-testid="more-items">{JSON.stringify(columnControl)}</div>;
  };
});

jest.mock('@/templates/home/_components/Content/FreshBread', () => {
  return function FreshBread({ columnControl, productIds }: any) {
    return (
      <div data-testid="fresh-bread">
        <div data-testid="column-control">{JSON.stringify(columnControl)}</div>
        <div data-testid="product-ids">{JSON.stringify(productIds)}</div>
      </div>
    );
  };
});

jest.mock('@/templates/home/_components/Content/LatestCatchupTiles', () => {
  return function LatestCatchUp({ columnControl }: any) {
    return <div data-testid="latest-catchup">{JSON.stringify(columnControl)}</div>;
  };
});

jest.mock('@/templates/home/_components/Content/RmnLatestCatchupTiles', () => {
  return function RmnLatestCatchUp({ columnControl }: any) {
    return <div data-testid="rmn-latest-catchup">{JSON.stringify(columnControl)}</div>;
  };
});

jest.mock('@dxp-feed/ui/Columns', () => ({
  Columns: ({ children, className }: any) => (
    <div data-testid="columns-component" className={className}>{children}</div>
  ),
}));

jest.mock('@/templates/slider/emblaMainSlider', () => {
  return function EmblaMainSlider({ carouselData }: any) {
    return <div data-testid="embla-main-slider">{JSON.stringify(carouselData)}</div>;
  };
});

jest.mock('@/templates/slider/emblaShopSlider', () => {
  return function EmblaShopSlider({ productIds }: any) {
    return <div data-testid="embla-shop-slider">{JSON.stringify(productIds)}</div>;
  };
});

jest.mock('@/templates/slider/emblaCategorySlider', () => {
  return function EmblaCategorySlider({ productcategories }: any) {
    return <div data-testid="embla-category-slider">{JSON.stringify(productcategories)}</div>;
  };
});

jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children, className, ...props }: any) => (
    <div data-testid="site-container" className={className} {...props}>
      {children}
    </div>
  ),
}));

jest.mock('@/helpers/gpt', () => {
  return function AdSlot({ id, width, className }: any) {
    return <div data-testid="ad-slot" data-id={id} data-width={width} className={className} />;
  };
});

jest.mock('@/utils/adsTempConstant', () => ({
  adsScript: {
    '/': {
      leaderboard_A: { id: 'leaderboard-a-id' },
      leaderboard_B: { id: 'leaderboard-b-id' },
      sobeys_homepage_bottom_728x90: { id: 'bottom-ad-id' },
    },
    '/rmn': {
      leaderboard_A: { id: 'rmn-leaderboard-a-id' },
      leaderboard_B: { id: 'rmn-leaderboard-b-id' },
    },
  },
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
  useEffect: jest.fn((callback, deps) => {
    React.useEffect(callback, deps);
  }),
  useState: jest.fn((initial) => React.useState(initial)),
}));

jest.mock('@/utils/hooks/useMediaQuery', () => {
  return jest.fn(() => 1200);
});

jest.mock('@/templates/home/_components/Content/SectionTitle', () => {
  return function SectionTitle({ title, ctaText, ctaLink, ctatarget }: any) {
    return (
      <div data-testid="section-title">
        <span data-testid="title">{title}</span>
        {ctaText && <span data-testid="cta-text">{ctaText}</span>}
        {ctaLink && <span data-testid="cta-link">{ctaLink}</span>}
        {ctatarget && <span data-testid="cta-target">{ctatarget}</span>}
      </div>
    );
  };
});

jest.mock('@/components/Loader', () => {
  return function Loader() {
    return <div data-testid="loader">Loading...</div>;
  };
});

jest.mock('@dxp-feed/gigya', () => ({
  useGigya: jest.fn(() => ({
    gigya: { mock: 'gigya' },
    isLoaded: true,
  })),
}));

jest.mock('@/services/aem', () => ({
  fetchSecondryContainerData: jest.fn(),
}));

// Mock data
const mockHomeContentData = {
  containerData: {
    carousel: {
      carouselList: [
        { id: 1, title: 'Carousel Item 1' },
        { id: 2, title: 'Carousel Item 2' },
      ],
    },
    sectionheadinglink: {
      heading: 'Featured Products',
      ctatext: 'View All Products',
      ctalink: '/products',
      ctatarget: '_self',
    },
    featuredproducts: {
      productIds: ['product1', 'product2', 'product3'],
    },
    sectionheadinglink_44843410: {
      heading: 'Special Offers',
      ctatext: 'View All Offers',
      ctalink: '/offers',
      ctatarget: '_blank',
    },
    productcategories: {
      title: 'Browse Categories',
      viewalltitle: 'View All Categories',
      categorieslist: [
        { id: 'cat1', name: 'Category 1' },
        { id: 'cat2', name: 'Category 2' },
      ],
    },
    sectionheadinglink_308587068: {
      heading: 'Fresh Bread',
      ctatext: 'Shop Fresh Bread',
      ctalink: '/fresh-bread',
      ctatarget: '_self',
    },
    columncontrol: {
      ':items': {
        'column-1': { items: ['item1'] },
        'column-2': {
          ':items': {
            featuredproducts: {
              productIds: ['bread1', 'bread2'],
            },
          },
        },
      },
    },
    sectionheadinglink_70793849: {
      heading: 'Latest News',
      ctatext: 'Read More',
      ctatarget: '_self',
    },
    ssectionheadinglink_70793849: {
      ctalink: '/news',
    },
    columncontrol_1133569690: {
      ':items': {
        item1: { id: 1, title: 'News Item 1' },
        item2: { id: 2, title: 'News Item 2' },
      },
    },
    sectionheadinglink_962894225: {
      heading: 'Popular Recipes',
      ctatext: 'View All Recipes',
      ctaLink: '/recipes',
      ctatarget: '_self',
    },
    containerData: {
      columncontrol_1571525747: {
        ':items': {
          'column-1': {
            ':items': {
              bscards: { banner: 'Recipe Banner' },
            },
          },
          'column-2': {
            ':items': {
              recipesforyou: {
                recipeDetailsList: [
                  { id: 'recipe1', title: 'Recipe 1', image: 'recipe1.jpg' },
                  { id: 'recipe2', title: 'Recipe 2', image: 'recipe2.jpg' },
                ],
              },
            },
          },
        },
      },
      sectionheadinglink_962894225: {
        heading: 'Recipe Section',
      },
    },
    sectionheadinglink_106813687: {
      heading: 'More Items',
      ctatext: 'Explore More',
      ctaLink: '/more-items',
      ctatarget: '_self',
    },
    columncontrol_605907324: {
      ':items': {
        item1: { id: 1, title: 'More Item 1' },
        item2: { id: 2, title: 'More Item 2' },
      },
    },
  },
};

describe('RmnContent Component', () => {
  const mockUseAppSelector = useAppSelector as jest.MockedFunction<typeof useAppSelector>;
  const mockUseEffect = useEffect as jest.MockedFunction<typeof useEffect>;
  const mockUseState = useState as jest.MockedFunction<typeof useState>;
  const mockUseMediaQuery = useMediaQuery as jest.MockedFunction<typeof useMediaQuery>;
  const mockUseGigya = useGigya as jest.MockedFunction<typeof useGigya>;
  const mockFetchSecondryContainerData = fetchSecondryContainerData as jest.MockedFunction<typeof fetchSecondryContainerData>;

  beforeEach(() => {
    jest.clearAllMocks();

    // Default mock implementations
    mockUseAppSelector.mockImplementation((selector: any) => {
      const mockState = {
        adsSclice: { page: '/rmn' },
        gigyaslice: { loggedIn: true },
      };
      return selector(mockState);
    });

    mockUseMediaQuery.mockReturnValue(1200);

    mockUseGigya.mockReturnValue({
      gigya: { mock: 'gigya' },
      isLoaded: true,
    });

    // Mock useState to return controlled state
    let isLoadingState = true;
    let homeContentDataState: any = null;

    mockUseState.mockImplementation((initial: any) => {
      if (typeof initial === 'boolean') {
        return [isLoadingState, jest.fn((newValue) => { isLoadingState = newValue as any })];
      }
      if (initial === null) {
        return [homeContentDataState, jest.fn((newValue) => { homeContentDataState = newValue; })];
      }
      return React.useState(initial);
    });

    // Mock fetchSecondryContainerData to resolve with mock data
    mockFetchSecondryContainerData.mockResolvedValue(mockHomeContentData);
  });

  describe('Loading State', () => {
    it('should show loader when isLoading is true and homeContentData exists', () => {
      // Mock state where loading is true and data exists
      let callCount = 0;
      mockUseState.mockImplementation((initial: any) => {
        callCount++;
        if (callCount === 1) { // homeContentData state
          return [mockHomeContentData, jest.fn()];
        }
        if (callCount === 2) { // isLoading state
          return [true, jest.fn()];
        }
        return React.useState(initial);
      });

      render(<RmnContent />);

      expect(screen.getByTestId('loader')).toBeInTheDocument();
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });
  });

  describe('Data Fetching', () => {
    it('should call fetchSecondryContainerData on component mount', () => {
      // Mock useEffect to actually call the callback
      mockUseEffect.mockImplementation((callback, deps) => {
        if (deps && deps.length === 0) { // Only for the data fetching effect
          callback();
        }
      });

      render(<RmnContent />);

      expect(mockFetchSecondryContainerData).toHaveBeenCalledTimes(1);
    });
  });

  describe('Content Rendering with Data', () => {
    beforeEach(() => {
      // Mock successful loaded state
      let callCount = 0;
      mockUseState.mockImplementation((initial: any) => {
        callCount++;
        if (callCount === 1) { // homeContentData state
          return [mockHomeContentData, jest.fn()];
        }
        if (callCount === 2) { // isLoading state
          return [false, jest.fn()];
        }
        return React.useState(initial);
      });
    });

    it('should render main slider with carousel data', () => {
      render(<RmnContent />);

      const mainSlider = screen.getByTestId('embla-main-slider');
      expect(mainSlider).toBeInTheDocument();
      expect(mainSlider).toHaveTextContent(JSON.stringify(mockHomeContentData.containerData.carousel.carouselList));
    });

    it('should render section titles with correct data', () => {
      render(<RmnContent />);

      const sectionTitles = screen.getAllByTestId('section-title');
      expect(sectionTitles.length).toBeGreaterThan(0);

      // Check first section title
      const firstTitle = screen.getAllByTestId('title')[0];
      expect(firstTitle).toHaveTextContent('Featured Products');
    });

    it('should render shop slider with product IDs', () => {
      render(<RmnContent />);

      const shopSlider = screen.getByTestId('embla-shop-slider');
      expect(shopSlider).toBeInTheDocument();
      expect(shopSlider).toHaveTextContent(JSON.stringify(mockHomeContentData.containerData.featuredproducts.productIds));
    });

    it('should render ad slots with correct IDs and width', () => {
      render(<RmnContent />);

      const adSlots = screen.getAllByTestId('ad-slot');
      expect(adSlots.length).toBeGreaterThan(0);

      // Check leaderboard A ad
      const leaderboardA = adSlots.find(slot => slot.getAttribute('data-id') === 'rmn-leaderboard-a-id');
      expect(leaderboardA).toBeInTheDocument();
      expect(leaderboardA).toHaveAttribute('data-width', '1160px'); // 1200 - 40
    });

    it('should render offers carousel', () => {
      render(<RmnContent />);

      expect(screen.getByTestId('offers-carousal')).toBeInTheDocument();
    });

    it('should render category slider with categories data', () => {
      render(<RmnContent />);

      const categorySlider = screen.getByTestId('embla-category-slider');
      expect(categorySlider).toBeInTheDocument();
      expect(categorySlider).toHaveTextContent(JSON.stringify(mockHomeContentData.containerData.productcategories.categorieslist));
    });

    it('should render fresh bread component with correct props', () => {
      render(<RmnContent />);

      const freshBread = screen.getByTestId('fresh-bread');
      expect(freshBread).toBeInTheDocument();

      const columnControl = screen.getByTestId('column-control');
      const productIds = screen.getByTestId('product-ids');

      expect(columnControl).toHaveTextContent(JSON.stringify(mockHomeContentData.containerData.columncontrol[':items']));
      expect(productIds).toHaveTextContent(JSON.stringify(['bread1', 'bread2']));
    });

    it('should render RMN latest catch up component', () => {
      render(<RmnContent />);

      const rmnLatestCatchup = screen.getByTestId('rmn-latest-catchup');
      expect(rmnLatestCatchup).toBeInTheDocument();
      expect(rmnLatestCatchup).toHaveTextContent(JSON.stringify(mockHomeContentData.containerData.columncontrol_1133569690[':items']));
    });

    it('should render recipe carousel with transformed data', () => {
      render(<RmnContent />);

      const recipeCarousel = screen.getByTestId('recipe-carousal');
      expect(recipeCarousel).toBeInTheDocument();

      const recipeData = screen.getByTestId('recipe-data');
      const recipeDataContent = recipeData.textContent;
      expect(recipeDataContent).toContain('objectID');
      expect(recipeDataContent).toContain('featuredImage');
    });

    it('should render more items component', () => {
      render(<RmnContent />);

      const moreItems = screen.getByTestId('more-items');
      expect(moreItems).toBeInTheDocument();
      expect(moreItems).toHaveTextContent(JSON.stringify(mockHomeContentData.containerData.columncontrol_605907324[':items']));
    });
  });

  describe('Default Values and Fallbacks', () => {
    it('should use default values for recipe section when data is missing', () => {
      const dataWithoutRecipeData = {
        containerData: {
          ...mockHomeContentData.containerData,
          sectionheadinglink_962894225: {},
        },
      };

      let callCount = 0;
      mockUseState.mockImplementation((initial: any) => {
        callCount++;
        if (callCount === 1) { // homeContentData state
          return [dataWithoutRecipeData, jest.fn()];
        }
        if (callCount === 2) { // isLoading state
          return [false, jest.fn()];
        }
        return React.useState(initial);
      });

      render(<RmnContent />);

      const titles = screen.getAllByTestId('title');
      const recipeTitle = titles.find(title => title.textContent === 'Recipes for you');
      expect(recipeTitle).toBeInTheDocument();
    });
  });

  describe('CSS Classes and Styling', () => {
    beforeEach(() => {
      // Mock successful loaded state
      let callCount = 0;
      mockUseState.mockImplementation((initial: any) => {
        callCount++;
        if (callCount === 1) { // homeContentData state
          return [mockHomeContentData, jest.fn()];
        }
        if (callCount === 2) { // isLoading state
          return [false, jest.fn()];
        }
        return React.useState(initial);
      });
    });

    it('should apply correct CSS classes to main container', () => {
      render(<RmnContent />);

      const mainBox = screen.getAllByTestId('box-component')[0];
      expect(mainBox).toHaveClass('relative', 'w-full', 'max-w-[1920px]', 'mx-auto', 'bg-brandWhite');
    });

    it('should apply correct CSS classes to site containers', () => {
      render(<RmnContent />);

      const siteContainers = screen.getAllByTestId('site-container');
      expect(siteContainers[0]).toHaveClass('!pl-6', '!pr-0', '2md:!pl-12', 'lg:!px-12');
    });

    it('should apply HomeSliderRight class to category container', () => {
      render(<RmnContent />);

      const homeSliderContainer = screen.getAllByTestId('site-container')
        .find(container => container.className.includes('HomeSliderRight'));
      expect(homeSliderContainer).toBeInTheDocument();
    });

    it('should apply background colors to different sections', () => {
      render(<RmnContent />);

      const greyBackgrounds = screen.getAllByTestId('box-component')
        .filter(box => box.className.includes('bg-[#F4F4F4]'));
      expect(greyBackgrounds.length).toBeGreaterThan(0);

      const whiteBackgrounds = screen.getAllByTestId('box-component')
        .filter(box => box.className.includes('bg-brandWhite'));
      expect(whiteBackgrounds.length).toBeGreaterThan(0);
    });
  });

  describe('Media Query Integration', () => {
    it('should handle different screen widths', () => {
      mockUseMediaQuery.mockReturnValue(768);

      let callCount = 0;
      mockUseState.mockImplementation((initial: any) => {
        callCount++;
        if (callCount === 1) { // homeContentData state
          return [mockHomeContentData, jest.fn()];
        }
        if (callCount === 2) { // isLoading state
          return [false, jest.fn()];
        }
        return React.useState(initial);
      });

      render(<RmnContent />);

      const adSlots = screen.getAllByTestId('ad-slot');
      const leaderboardA = adSlots.find(slot => slot.getAttribute('data-width') === '728px'); // 768 - 40
      expect(leaderboardA).toBeInTheDocument();
    });

  });
});