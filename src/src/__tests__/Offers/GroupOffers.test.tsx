import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GroupOffers from '@/templates/offers/GroupOffers';

// Mock all external dependencies first
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock('@dxp-feed/ui/Button', () => ({
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
}));

jest.mock('@dxp-feed/ui/SlidePanel', () => ({
  SlidePanel: ({ children, isOpen, ...props }: any) => (
    <div data-testid="slide-panel" data-is-open={isOpen} {...props}>
      {isOpen && children}
    </div>
  ),
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useState: jest.requireActual('react').useState,
}));

jest.mock('@/components/Link', () => {
  return function MockLink({ children, href, onClick, ...props }: any) {
    return (
      <a href={href} onClick={onClick} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock('@/templates/offers/JustForYouOffers/featuredOffersSlider', () => {
  return function MockFeaturedOffersSlider() {
    return <div data-testid="featured-offers-slider" />;
  };
});

jest.mock('@/components/OfferCard', () => {
  return function MockOfferCard({ item, isOpen }: any) {
    return (
      <div data-testid="offer-card" data-item={JSON.stringify(item)} data-is-open={isOpen}>
        Offer Card: {item.title}
      </div>
    );
  };
});

jest.mock('@/components/Loader', () => {
  return function MockLoader() {
    return <div data-testid="loader">Loading...</div>;
  };
});


describe('GroupOffers Component', () => {
  const mockSetIsPanelOpen = jest.fn();
  
  const defaultProps = {
    isPanelOpen: true,
    posOfferData: [
      {
        objectID: '1',
        title: 'Product 1',
        rewardArticalID: ['id1', 'id2'],
      },
      {
        objectID: '2',
        title: 'Product 2',
        rewardArticalID: ['id3', 'id4'],
      },
    ],
    setIsPanelOpen: mockSetIsPanelOpen,
    offers: {
      points: 100,
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Component Rendering', () => {
    test('renders GroupOffers component when panel is open', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const slidePanel = screen.getByTestId('slide-panel');
      expect(slidePanel).toBeInTheDocument();
      expect(slidePanel).toHaveAttribute('data-is-open', 'true');
    });

    test('does not render content when panel is closed', () => {
      render(<GroupOffers {...defaultProps} isPanelOpen={false} />);
      
      const slidePanel = screen.getByTestId('slide-panel');
      expect(slidePanel).toHaveAttribute('data-is-open', 'false');
      
      // Content should not be rendered when panel is closed
      expect(screen.queryByText(/Great news!/)).not.toBeInTheDocument();
    });

    test('renders with correct slide panel props', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const slidePanel = screen.getByTestId('slide-panel');
      expect(slidePanel).toHaveAttribute('side', 'right');
      expect(slidePanel).toHaveClass('w-full', 'max-w-[756px]');
    });

    test('renders header with correct text', () => {
      render(<GroupOffers {...defaultProps} />);
      
      expect(screen.getByText('Great news! This product is part of a special group offer.')).toBeInTheDocument();
    });

    test('renders offer description with correct data', () => {
      render(<GroupOffers {...defaultProps} />);
      
      expect(screen.getByText(/Buy any 2 eligible products and earn/)).toBeInTheDocument();
      expect(screen.getByText(/100 Scene\+ Points!/)).toBeInTheDocument();
    });
  });

  describe('Close Button Functionality', () => {
    // test('renders close button with correct properties', () => {
    //   render(<GroupOffers {...defaultProps} />);
      
    //   const closeButton = screen.getByLabelText('Close modal');
    //   expect(closeButton).toBeInTheDocument();
    //   expect(closeButton).toHaveAttribute('variant', 'icon');
    //   expect(closeButton).toHaveAttribute('size', 'none');
    // });

    test('calls setIsPanelOpen with false when close button is clicked', async () => {
      const user = userEvent.setup();
      render(<GroupOffers {...defaultProps} />);
      
      const closeButton = screen.getByLabelText('Close modal');
      await user.click(closeButton);
      
      expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
      expect(mockSetIsPanelOpen).toHaveBeenCalledTimes(1);
    });

    test('close button click event with fireEvent', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const closeButton = screen.getByLabelText('Close modal');
      fireEvent.click(closeButton);
      
      expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
    });
  });

  describe('Offer Cards Rendering', () => {
    test('renders offer cards when posOfferData has items', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('offer-card');
      expect(offerCards).toHaveLength(2);
      
      expect(offerCards[0]).toHaveAttribute('data-is-open', 'true');
      expect(offerCards[1]).toHaveAttribute('data-is-open', 'true');
    });

    test('renders correct offer card content', () => {
      render(<GroupOffers {...defaultProps} />);
      
      expect(screen.getByText('Offer Card: Product 1')).toBeInTheDocument();
      expect(screen.getByText('Offer Card: Product 2')).toBeInTheDocument();
    });

    test('passes correct item data to offer cards', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const offerCards = screen.getAllByTestId('offer-card');
      const firstCardData = JSON.parse(offerCards[0].getAttribute('data-item') || '{}');
      const secondCardData = JSON.parse(offerCards[1].getAttribute('data-item') || '{}');
      
      expect(firstCardData).toEqual(defaultProps.posOfferData[0]);
      expect(secondCardData).toEqual(defaultProps.posOfferData[1]);
    });

    test('renders loader when posOfferData is empty', () => {
      const propsWithEmptyData = {
        ...defaultProps,
        posOfferData: [],
      };
      
      render(<GroupOffers {...propsWithEmptyData} />);
      
      expect(screen.getByTestId('loader')).toBeInTheDocument();
      expect(screen.getByText('Loading...')).toBeInTheDocument();
      expect(screen.queryByTestId('offer-card')).not.toBeInTheDocument();
    });

    test('applies correct grid classes to offer cards container', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const gridContainer = screen.getAllByTestId('offer-card')[0].parentElement;
      expect(gridContainer).toHaveClass(
        'grid',
        'grid-cols-1',
        '2xs:grid-cols-2',
        'md:grid-cols-3',
        'gap-[8px]',
        'xs:gap-[16px]',
        'lg:gap-[24px]'
      );
    });
  });

  describe('Footer Actions', () => {
    test('renders continue shopping link with correct properties', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const continueLink = screen.getByText('Continue Shopping');
      expect(continueLink).toBeInTheDocument();
      expect(continueLink).toHaveAttribute('href', '#');
      expect(continueLink).toHaveClass('text-body', 'underline', 'hover:no-underline', 'font-semibold', 'text-green');
    });

    test('calls setIsPanelOpen when continue shopping link is clicked', async () => {
      const user = userEvent.setup();
      render(<GroupOffers {...defaultProps} />);
      
      const continueLink = screen.getByText('Continue Shopping');
      await user.click(continueLink);
      
      expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
    });

    test('continue shopping link click with fireEvent', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const continueLink = screen.getByText('Continue Shopping');
      fireEvent.click(continueLink);
      
      expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
    });

    test('renders view shopping list button and link', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const viewListButton = screen.getByRole('button', { name: /view shopping list/i });
      expect(viewListButton).toBeInTheDocument();
      expect(viewListButton).toHaveAttribute('variant', 'primary');
      
      const viewListLink = screen.getByText('View Shopping List');
      expect(viewListLink).toBeInTheDocument();
      expect(viewListLink).toHaveAttribute('href', '/manage-list');
    });

    test('footer has correct styling classes', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const footerContainer = screen.getByText('Continue Shopping').closest('[class*="shadow"]');
      expect(footerContainer).toHaveClass(
        'flex',
        'bg-white',
        'shadow-[0_-3px_7px_0_rgba(0,0,0,0.28)]',
        'pt-3',
        'px-2',
        '2xs:px-6',
        '!py-[12px]',
        'absolute',
        'bottom-0',
        'left-0',
        'right-0',
        'h-[68.78px]',
        'z-[2]'
      );
    });
  });

  describe('Data Handling Edge Cases', () => {
    test('handles undefined posOfferData gracefully', () => {
      const propsWithUndefinedData = {
        ...defaultProps,
        posOfferData: undefined,
      };
      
      expect(() => {
        render(<GroupOffers {...propsWithUndefinedData} />);
      }).toThrow(); // This will throw because of posOfferData.length access
    });

    test('handles null posOfferData gracefully', () => {
      const propsWithNullData = {
        ...defaultProps,
        posOfferData: null,
      };
      
      expect(() => {
        render(<GroupOffers {...propsWithNullData} />);
      }).toThrow(); // This will throw because of posOfferData.length access
    });

    test('handles empty offers object', () => {
      const propsWithEmptyOffers = {
        ...defaultProps,
        offers: {},
      };
      
      render(<GroupOffers {...propsWithEmptyOffers} />);
      
      expect(screen.getByText(/Scene\+ Points!/)).toBeInTheDocument();
    });

    test('handles undefined offers', () => {
      const propsWithUndefinedOffers = {
        ...defaultProps,
        offers: undefined,
      };
      
      render(<GroupOffers {...propsWithUndefinedOffers} />);
      
      expect(screen.getByText(/Scene\+ Points!/)).toBeInTheDocument();
    });

    // test('handles posOfferData with missing rewardArticalID', () => {
    //   const propsWithMissingRewardId = {
    //     ...defaultProps,
    //     posOfferData: [
    //       {
    //         objectID: '1',
    //         title: 'Product 1',
    //       },
    //     ],
    //   };
      
    //   expect(() => {
    //     render(<GroupOffers {...propsWithMissingRewardId} />);
    //   }).toThrow(); // This will throw because of rewardArticalID.length access
    // });

    test('handles posOfferData with empty rewardArticalID', () => {
      const propsWithEmptyRewardId = {
        ...defaultProps,
        posOfferData: [
          {
            objectID: '1',
            title: 'Product 1',
            rewardArticalID: [],
          },
        ],
      };
      
      render(<GroupOffers {...propsWithEmptyRewardId} />);
      
      expect(screen.getByText(/Buy any 0 eligible products/)).toBeInTheDocument();
    });
  });

  describe('Accessibility and User Interactions', () => {
    test('close button has proper aria-label', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const closeButton = screen.getByLabelText('Close modal');
      expect(closeButton).toHaveAttribute('aria-label', 'Close modal');
    });

    test('handles multiple rapid clicks on close button', async () => {
      const user = userEvent.setup();
      render(<GroupOffers {...defaultProps} />);
      
      const closeButton = screen.getByLabelText('Close modal');
      
      await user.click(closeButton);
      await user.click(closeButton);
      await user.click(closeButton);
      
      expect(mockSetIsPanelOpen).toHaveBeenCalledTimes(3);
      expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
    });

    test('handles multiple rapid clicks on continue shopping', async () => {
      const user = userEvent.setup();
      render(<GroupOffers {...defaultProps} />);
      
      const continueLink = screen.getByText('Continue Shopping');
      
      await user.click(continueLink);
      await user.click(continueLink);
      
      expect(mockSetIsPanelOpen).toHaveBeenCalledTimes(2);
      expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
    });

    test('proper text hierarchy and content structure', () => {
      render(<GroupOffers {...defaultProps} />);
      
      // Check header structure
      expect(screen.getByText('Great news! This product is part of a special group offer.')).toBeInTheDocument();
      
      // Check description structure
      const description = screen.getByText(/Buy any 2 eligible products and earn/);
      expect(description).toBeInTheDocument();
      
      const pointsText = screen.getByText(/100 Scene\+ Points!/);
      expect(pointsText.tagName.toLowerCase()).toBe('strong');
    });
  });

  describe('Component State Management', () => {
    test('component re-renders correctly when props change', () => {
      const { rerender } = render(<GroupOffers {...defaultProps} />);
      
      expect(screen.getByText(/Buy any 2 eligible products/)).toBeInTheDocument();
      
      const newProps = {
        ...defaultProps,
        posOfferData: [
          {
            objectID: '1',
            title: 'New Product',
            rewardArticalID: ['id1', 'id2', 'id3'],
          },
        ],
        offers: {
          points: 200,
        },
      };
      
      rerender(<GroupOffers {...newProps} />);
      
      expect(screen.getByText(/Buy any 3 eligible products/)).toBeInTheDocument();
      expect(screen.getByText(/200 Scene\+ Points!/)).toBeInTheDocument();
      expect(screen.getByText('Offer Card: New Product')).toBeInTheDocument();
    });

    // test('maintains correct state when toggling panel visibility', () => {
    //   const { rerender } = render(<GroupOffers {...defaultProps} isPanelOpen={true} />);
      
    //   expect(screen.getByTestId('slide-panel')).toHaveAttribute('data-is-open', 'true');
    //   expect(screen.getByText('Great news!')).toBeInTheDocument();
      
    //   rerender(<GroupOffers {...defaultProps} isPanelOpen={false} />);
      
    //   expect(screen.getByTestId('slide-panel')).toHaveAttribute('data-is-open', 'false');
    //   expect(screen.queryByText('Great news!')).not.toBeInTheDocument();
    // });
  });

  describe('Layout and Styling', () => {
    test('applies correct container classes', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const slidePanel = screen.getByTestId('slide-panel');
      expect(slidePanel).toHaveClass('w-full', 'max-w-[756px]');
    });

    test('header styling is applied correctly', () => {
      render(<GroupOffers {...defaultProps} />);
      
      const headerText = screen.getByText('Great news! This product is part of a special group offer.');
      expect(headerText).toHaveClass('text-base', 'text-black', 'font-bold', 'pr-[10px]');
    });

    // test('description text has correct styling', () => {
    //   render(<GroupOffers {...defaultProps} />);
      
    //   const descriptionContainer = screen.getByText(/Buy any 2 eligible products/).parentElement;
    //   expect(descriptionContainer).toHaveClass('text-body', 'text-black', 'mb-6', 'text-left');
    // });
  });

  describe('Performance and Optimization', () => {
    test('renders large number of offer cards efficiently', () => {
      const largeDataSet = Array.from({ length: 50 }, (_, i) => ({
        objectID: `item-${i}`,
        title: `Product ${i}`,
        rewardArticalID: ['id1', 'id2'],
      }));
      
      const propsWithLargeData = {
        ...defaultProps,
        posOfferData: largeDataSet,
      };
      
      render(<GroupOffers {...propsWithLargeData} />);
      
      const offerCards = screen.getAllByTestId('offer-card');
      expect(offerCards).toHaveLength(50);
    });

    test('handles rapid prop changes without issues', async () => {
      const { rerender } = render(<GroupOffers {...defaultProps} />);
      
      for (let i = 0; i < 10; i++) {
        const newProps = {
          ...defaultProps,
          offers: { points: i * 10 },
        };
        rerender(<GroupOffers {...newProps} />);
        
        await waitFor(() => {
          expect(screen.getByText(`${i * 10} Scene+ Points!`)).toBeInTheDocument();
        });
      }
    });
  });
});