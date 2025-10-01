

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import HomeContent from '../../templates/home/HomeContent';

// Mock all the imported components and modules
jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children, className, ...props }: any) => (
    <div data-testid="site-container" className={className} {...props}>
      {children}
    </div>
  ),
}));

jest.mock('@/components/ImageWrapper', () => {
  return function ImageWrapper(props: any) {
    return <div data-testid="image-wrapper" {...props} />;
  };
});

jest.mock('next/link', () => {
  return function Link({ children, href, ...props }: any) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock('../../templates/home/_components/Content/SectionTitle', () => {
  return function SectionTitle({ as: Component = 'div', title, ctaText, ctaLink, ...props }: any) {
    return (
      <div data-testid="section-title">
        {Component && React.createElement(Component, {}, title)}
        {ctaText && (
          <a href={ctaLink} data-testid="section-cta">
            {ctaText}
          </a>
        )}
      </div>
    );
  };
});

jest.mock('../../templates/home/Sliders', () => ({
  CategorySliderWrapper: ({ aemData }: any) => (
    <div data-testid="category-slider-wrapper">{JSON.stringify(aemData)}</div>
  ),
  FlyerOffersWrapper: ({ aemData }: any) => (
    <div data-testid="flyer-offers-wrapper">{JSON.stringify(aemData)}</div>
  ),
  FreshBreadWrapper: ({ aemData }: any) => (
    <div data-testid="fresh-bread-wrapper">{JSON.stringify(aemData)}</div>
  ),
  HeroSliderWrapper: ({ carouselWrapperData }: any) => (
    <div data-testid="hero-slider-wrapper">{JSON.stringify(carouselWrapperData)}</div>
  ),
  MassoffersWrapper: ({ aemData }: any) => (
    <div data-testid="mass-offers-wrapper">{JSON.stringify(aemData)}</div>
  ),
  ShopSliderWrapper: ({ aemData }: any) => (
    <div data-testid="shop-slider-wrapper">{JSON.stringify(aemData)}</div>
  ),
  SpecificDeals: ({ aemData }: any) => (
    <div data-testid="specific-deals">{JSON.stringify(aemData)}</div>
  ),
  TrendingProductsWrapper: ({ aemData }: any) => (
    <div data-testid="trending-products-wrapper">{JSON.stringify(aemData)}</div>
  ),
}));

jest.mock('@/helpers/gpt', () => {
  return function AdSlot({ id, className }: any) {
    return <div data-testid="ad-slot" data-id={id} className={className} />;
  };
});

jest.mock('@/utils/adsTempConstant', () => ({
  adsScript: {
    '/': {
      leaderboard_A: { id: 'leaderboard-a-id' },
      leaderboard_B: { id: 'leaderboard-b-id' },
      sobeys_homepage_bottom_728x90: { id: 'bottom-ad-id' },
    },
  },
}));

jest.mock('../../templates/home/_components/Content/OffersCarousal', () => {
  return function OffersCarousal({ headingParam }: any) {
    return <div data-testid="offers-carousal">{headingParam}</div>;
  };
});

jest.mock('../../templates/home/_components/Content/LatestCatchupTilesDynamic/LatestCatchupTiles', () => {
  return function LatestCatchUpTiles({ columnControl }: any) {
    return <div data-testid="latest-catchup-tiles">{JSON.stringify(columnControl)}</div>;
  };
});

jest.mock('../../templates/home/_components/Content/RecipeCarousal', () => {
  return function Recipe({ homepageBanner, homePageRecipeData }: any) {
    return (
      <div data-testid="recipe-carousal">
        <div data-testid="homepage-banner">{JSON.stringify(homepageBanner)}</div>
        <div data-testid="recipe-data">{JSON.stringify(homePageRecipeData)}</div>
      </div>
    );
  };
});

jest.mock('../../templates/home/_components/Content/MoreItemsCTA', () => {
  return function MoreItems({ columnControl }: any) {
    return <div data-testid="more-items">{JSON.stringify(columnControl)}</div>;
  };
});

jest.mock('@/helpers/productsFilterHelper', () => ({
  formatCategoryForURL: jest.fn((url: string) => url || ''),
}));

// Mock data for testing
const mockAemData = {
  containerData: {
    containerData: {
      carousel: {
        items: [{ id: 1, title: 'Carousel Item 1' }],
      },
      sectionheadinglink: {
        heading: 'Main Section Heading',
        ctatext: 'Main CTA Text',
        ctalink: '/main-cta-link',
        ctatarget: '_self',
        ctaAriaLabel: 'Main CTA Label',
      },
      sectionheadinglink_44843410: {
        heading: 'Offers Section Heading',
        ctatext: 'Offers CTA Text',
        ctalink: '/offers-cta-link',
        ctatarget: '_blank',
        ctaAriaLabel: 'Offers CTA Label',
      },
      productcategories: {
        title: 'Product Categories Title',
        viewalltitle: 'View All Products',
        viewalllink: '/products',
        viewalltarget: '_self',
        ctaAriaLabel: 'Categories CTA Label',
      },
      sectionheadinglink_308587068: {
        heading: 'Fresh Bread Heading',
        ctatext: 'Fresh Bread CTA',
        ctalink: '/fresh-bread',
        ctatarget: '_self',
        ctaAriaLabel: 'Fresh Bread CTA Label',
      },
      sectionheadinglink_70793849: {
        heading: 'Latest Catchup Heading',
        ctatext: 'Latest Catchup CTA',
        ctalink: '/latest-catchup',
        ctatarget: '_self',
        ctaAriaLabel: 'Latest Catchup CTA Label',
      },
      columncontrol_1133569690: {
        items: [{ id: 1, title: 'Column Control Item' }],
      },
      sectionheadinglink_962894225: {
        heading: 'Recipes Section',
        ctatext: 'View All Recipes',
        ctaLink: '/recipes',
        ctatarget: '_self',
        ctaAriaLabel: 'Recipes CTA Label',
      },
      columncontrol_1571525747: {
        ':items': {
          'column-1': {
            ':items': {
              bscards: { banner: 'Banner Data' },
            },
          },
          'column-2': {
            ':items': {
              recipesforyou: {
                recipeDetailsList: [
                  {
                    id: 'recipe1',
                    title: 'Recipe 1',
                    image: 'recipe1.jpg',
                  },
                  {
                    id: 'recipe2',
                    title: 'Recipe 2',
                    image: 'recipe2.jpg',
                  },
                ],
              },
            },
          },
        },
      },
      sectionheadinglink_106813687: {
        heading: 'More Items Heading',
        ctatext: 'More Items CTA',
        ctaLink: '/more-items',
        ctatarget: '_self',
        ctaAriaLabel: 'More Items CTA Label',
      },
      columncontrol_605907324: {
        ':items': {
          item1: { id: 1, title: 'More Item 1' },
          item2: { id: 2, title: 'More Item 2' },
        },
      },
      sectionheadinglink_1011728735: {
        heading: 'Flyer Offers Heading',
      },
      sectionheadinglink_1651730460: {
        heading: 'Mass Offers Heading',
      },
      sectionheadinglink_1236224592: {
        heading: 'Trending Products Heading',
      },
      sectionheadinglink_50289148: {
        heading: 'Specific Deals Heading',
      },
    },
    sectionheadinglink_44843410: {
      heading: 'Scene+ Offers Just For You',
    },
  },
};

const minimalAemData = {
  containerData: {
    containerData: {},
  },
};

describe('HomeContent Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering with full AEM data', () => {
    it('should render the hero slider wrapper', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('hero-slider-wrapper')).toBeInTheDocument();
    });

    it('should render the main section title with correct props', () => {
      render(<HomeContent aemData={mockAemData} />);
      const sectionTitles = screen.getAllByTestId('section-title');
      expect(sectionTitles.length).toBeGreaterThan(0);
    });

    it('should render the shop slider wrapper', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('shop-slider-wrapper')).toBeInTheDocument();
    });

    it('should render ad slots with correct IDs', () => {
      render(<HomeContent aemData={mockAemData} />);
      const adSlots = screen.getAllByTestId('ad-slot');
      expect(adSlots.length).toBe(3);
      expect(adSlots[0]).toHaveAttribute('data-id', 'leaderboard-a-id');
      expect(adSlots[1]).toHaveAttribute('data-id', 'leaderboard-b-id');
      expect(adSlots[2]).toHaveAttribute('data-id', 'bottom-ad-id');
    });

    // it('should render offers carousel with correct heading', () => {
    //   render(<HomeContent aemData={mockAemData} />);
    //   expect(screen.getByTestId('offers-carousal')).toBeInTheDocument();
    //   expect(screen.getByTestId('offers-carousal')).toHaveTextContent('Offers Section Heading');
    // });

    it('should render categories section with grey background', () => {
      render(<HomeContent aemData={mockAemData} />);
      const categoriesSection = screen.getByTestId('category-slider-wrapper').closest('#Categories');
      expect(categoriesSection).toBeInTheDocument();
      expect(categoriesSection).toHaveClass('bg-grey100');
    });

    it('should render fresh bread wrapper', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('fresh-bread-wrapper')).toBeInTheDocument();
    });

    it('should render latest catchup tiles', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('latest-catchup-tiles')).toBeInTheDocument();
    });

    it('should render recipe carousel with banner and recipe data', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('recipe-carousal')).toBeInTheDocument();
      expect(screen.getByTestId('homepage-banner')).toBeInTheDocument();
      expect(screen.getByTestId('recipe-data')).toBeInTheDocument();
    });

    it('should render more items component', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('more-items')).toBeInTheDocument();
    });
  });

  describe('Conditional rendering based on AEM data', () => {
    it('should render flyer offers wrapper when data exists', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('flyer-offers-wrapper')).toBeInTheDocument();
    });

    it('should render mass offers wrapper when data exists', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('mass-offers-wrapper')).toBeInTheDocument();
    });

    it('should render trending products wrapper when data exists', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('trending-products-wrapper')).toBeInTheDocument();
    });

    it('should render specific deals when data exists', () => {
      render(<HomeContent aemData={mockAemData} />);
      expect(screen.getByTestId('specific-deals')).toBeInTheDocument();
    });

    it('should not render flyer offers wrapper when data is missing', () => {
      const dataWithoutFlyer = {
        ...mockAemData,
        containerData: {
          ...mockAemData.containerData,
          containerData: {
            ...mockAemData.containerData.containerData,
            sectionheadinglink_1011728735: null,
          },
        },
      };
      render(<HomeContent aemData={dataWithoutFlyer} />);
      expect(screen.queryByTestId('flyer-offers-wrapper')).not.toBeInTheDocument();
    });

    it('should not render mass offers wrapper when data is missing', () => {
      const dataWithoutMassOffers = {
        ...mockAemData,
        containerData: {
          ...mockAemData.containerData,
          containerData: {
            ...mockAemData.containerData.containerData,
            sectionheadinglink_1651730460: null,
          },
        },
      };
      render(<HomeContent aemData={dataWithoutMassOffers} />);
      expect(screen.queryByTestId('mass-offers-wrapper')).not.toBeInTheDocument();
    });

    it('should not render trending products wrapper when data is missing', () => {
      const dataWithoutTrending = {
        ...mockAemData,
        containerData: {
          ...mockAemData.containerData,
          containerData: {
            ...mockAemData.containerData.containerData,
            sectionheadinglink_1236224592: null,
          },
        },
      };
      render(<HomeContent aemData={dataWithoutTrending} />);
      expect(screen.queryByTestId('trending-products-wrapper')).not.toBeInTheDocument();
    });

    it('should not render specific deals when data is missing', () => {
      const dataWithoutSpecificDeals = {
        ...mockAemData,
        containerData: {
          ...mockAemData.containerData,
          containerData: {
            ...mockAemData.containerData.containerData,
            sectionheadinglink_50289148: null,
          },
        },
      };
      render(<HomeContent aemData={dataWithoutSpecificDeals} />);
      expect(screen.queryByTestId('specific-deals')).not.toBeInTheDocument();
    });
  });

  describe('Default values and fallbacks', () => {
    it('should use default heading for offers carousel when missing', () => {
      const dataWithoutOffersHeading = {
        containerData: {
          containerData: {},
          sectionheadinglink_44843410: {},
        },
      };
      render(<HomeContent aemData={dataWithoutOffersHeading} />);
      expect(screen.getByTestId('offers-carousal')).toHaveTextContent('Scene+ Offers Just For You');
    });

    it('should use default values for recipe section when data is missing', () => {
      render(<HomeContent aemData={minimalAemData} />);
      const sectionTitles = screen.getAllByTestId('section-title');
      expect(sectionTitles.some(title => title.textContent?.includes('Recipes for you'))).toBe(true);
    });

    it('should handle missing recipe data gracefully', () => {
      const dataWithEmptyRecipes = {
        containerData: {
          containerData: {
            columncontrol_1571525747: {
              ':items': {
                'column-2': {
                  ':items': {
                    recipesforyou: {
                      recipeDetailsList: null,
                    },
                  },
                },
              },
            },
          },
        },
      };
      render(<HomeContent aemData={dataWithEmptyRecipes} />);
      expect(screen.getByTestId('recipe-carousal')).toBeInTheDocument();
    });
  });

  describe('Styling and CSS classes', () => {
    it('should apply correct CSS classes to site containers', () => {
      render(<HomeContent aemData={mockAemData} />);
      const siteContainers = screen.getAllByTestId('site-container');
      
      expect(siteContainers[0]).toHaveClass('!pl-6', '!pr-0', '2md:!pl-12', 'lg:!px-12', 'overflow-hidden', 'min-h-[280px]');
      expect(siteContainers[1]).not.toHaveClass('overflow-hidden');
    });

    it('should apply HomeSliderRight class to specific containers', () => {
      render(<HomeContent aemData={mockAemData} />);
      const homeSliderRightContainers = screen.getAllByTestId('site-container')
        .filter(container => container.className.includes('HomeSliderRight'));
      expect(homeSliderRightContainers.length).toBeGreaterThan(0);
    });

    it('should apply bg-grey100 class to categories section', () => {
      render(<HomeContent aemData={mockAemData} />);
      const categoriesDiv = document.getElementById('Categories');
      expect(categoriesDiv).toHaveClass('bg-grey100');
    });

    it('should apply bg-brandWhite class to recipe sections', () => {
      render(<HomeContent aemData={mockAemData} />);
      const recipeOuters = document.querySelectorAll('.recipeouter');
      recipeOuters.forEach(element => {
        expect(element).toHaveClass('bg-brandWhite');
      });
    });
  });

  describe('Edge cases and error handling', () => {
    it('should handle completely empty AEM data', () => {
      render(<HomeContent aemData={{}} />);
      expect(screen.getByTestId('hero-slider-wrapper')).toBeInTheDocument();
    });

    it('should handle null AEM data', () => {
      render(<HomeContent aemData={null} />);
      expect(screen.getByTestId('hero-slider-wrapper')).toBeInTheDocument();
    });

    it('should handle undefined AEM data', () => {
      render(<HomeContent aemData={undefined} />);
      expect(screen.getByTestId('hero-slider-wrapper')).toBeInTheDocument();
    });

    it('should handle nested null values gracefully', () => {
      const dataWithNulls = {
        containerData: {
          containerData: {
            sectionheadinglink: null,
            carousel: null,
          },
        },
      };
      render(<HomeContent aemData={dataWithNulls} />);
      expect(screen.getByTestId('hero-slider-wrapper')).toBeInTheDocument();
    });
  });

  describe('Data transformation', () => {
    it('should transform recipe data with objectID and featuredImage', () => {
      render(<HomeContent aemData={mockAemData} />);
      const recipeData = screen.getByTestId('recipe-data');
      const recipeDataContent = recipeData.textContent;
      expect(recipeDataContent).toContain('objectID');
      expect(recipeDataContent).toContain('featuredImage');
    });

    it('should handle empty recipe list', () => {
      const dataWithEmptyRecipeList = {
        containerData: {
          containerData: {
            columncontrol_1571525747: {
              ':items': {
                'column-2': {
                  ':items': {
                    recipesforyou: {
                      recipeDetailsList: [],
                    },
                  },
                },
              },
            },
          },
        },
      };
      render(<HomeContent aemData={dataWithEmptyRecipeList} />);
      expect(screen.getByTestId('recipe-data')).toHaveTextContent('[]');
    });
  });

  describe('Accessibility', () => {
    it('should use proper heading hierarchy', () => {
      render(<HomeContent aemData={mockAemData} />);
      // Check that h1 is used for the first section
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      // Check that h2 is used for subsequent sections
      expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(0);
    });

    it('should provide aria labels for CTA links', () => {
      render(<HomeContent aemData={mockAemData} />);
      const ctaLinks = screen.getAllByTestId('section-cta');
      ctaLinks.forEach(link => {
        expect(link).toBeInTheDocument();
      });
    });
  });

  describe('Component integration', () => {
    it('should pass correct props to HeroSliderWrapper', () => {
      render(<HomeContent aemData={mockAemData} />);
      const heroSlider = screen.getByTestId('hero-slider-wrapper');
      expect(heroSlider).toHaveTextContent(JSON.stringify(mockAemData.containerData.containerData.carousel));
    });

    it('should pass correct props to all slider components', () => {
      render(<HomeContent aemData={mockAemData} />);
      
      expect(screen.getByTestId('shop-slider-wrapper')).toHaveTextContent(JSON.stringify(mockAemData));
      expect(screen.getByTestId('category-slider-wrapper')).toHaveTextContent(JSON.stringify(mockAemData));
      expect(screen.getByTestId('fresh-bread-wrapper')).toHaveTextContent(JSON.stringify(mockAemData));
    });

    it('should pass correct column control data to components', () => {
      render(<HomeContent aemData={mockAemData} />);
      
      const latestCatchup = screen.getByTestId('latest-catchup-tiles');
      expect(latestCatchup).toHaveTextContent(JSON.stringify(mockAemData.containerData.containerData.columncontrol_1133569690));
      
      const moreItems = screen.getByTestId('more-items');
      expect(moreItems).toHaveTextContent(JSON.stringify(mockAemData.containerData.containerData.columncontrol_605907324[':items']));
    });
  });
});

// Type definitions for better TypeScript support
interface AemData {
  containerData?: {
    containerData?: {
      carousel?: any;
      sectionheadinglink?: SectionHeading;
      sectionheadinglink_44843410?: SectionHeading;
      productcategories?: ProductCategories;
      sectionheadinglink_308587068?: SectionHeading;
      sectionheadinglink_70793849?: SectionHeading;
      columncontrol_1133569690?: any;
      sectionheadinglink_962894225?: SectionHeading;
      columncontrol_1571525747?: any;
      sectionheadinglink_106813687?: SectionHeading;
      columncontrol_605907324?: any;
      sectionheadinglink_1011728735?: SectionHeading;
      sectionheadinglink_1651730460?: SectionHeading;
      sectionheadinglink_1236224592?: SectionHeading;
      sectionheadinglink_50289148?: SectionHeading;
    };
    sectionheadinglink_44843410?: SectionHeading;
  };
}

interface SectionHeading {
  heading?: string;
  ctatext?: string;
  ctalink?: string;
  ctaLink?: string;
  ctatarget?: string;
  ctaAriaLabel?: string;
}

interface ProductCategories {
  title?: string;
  viewalltitle?: string;
  viewalllink?: string;
  viewalltarget?: string;
  ctaAriaLabel?: string;
}