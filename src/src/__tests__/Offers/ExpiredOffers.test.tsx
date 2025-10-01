import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpiredOffers from '@/templates/offers/PastOffers/ExpiredOffers';

// Mock UI components
jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as: Component = 'div', className, ...props }: any) => (
    <Component className={className} {...props}>
      {children}
    </Component>
  ),
}));

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, as: Component = 'div', className, ...props }: any) => (
    <Component className={className} {...props}>
      {children}
    </Component>
  ),
}));

// Mock the ExpiredOffersCard component
jest.mock('@/templates/offers/_components/PastOffersCards/ExpiredOffersCard', () => {
  return function MockExpiredOffersCard({ ExpiredOffers }: any) {
    return (
      <div data-testid="expired-offers-card">
        <span>{ExpiredOffers?.title || 'Mock Expired Offer'}</span>
        <span>{ExpiredOffers?.regionalFlag}</span>
      </div>
    );
  };
});

describe('ExpiredOffers Component', () => {
  const mockExpiredOffers = [
    {
      id: 1,
      title: 'Summer Sale',
      regionalFlag: 'US',
      description: 'Great summer deals',
      expiryDate: '2024-08-31',
    },
    {
      id: 2,
      title: 'Winter Discounts',
      regionalFlag: 'UK',
      description: 'Winter special offers',
      expiryDate: '2024-12-31',
    },
    {
      id: 3,
      title: 'Spring Collection',
      regionalFlag: 'CA',
      description: 'New spring arrivals',
      expiryDate: '2024-05-31',
    },
  ];

  it('renders expired offers when expiredOffers array has items', () => {
    render(<ExpiredOffers expiredOffers={mockExpiredOffers} />);
    const expiredOffersCards = screen.getAllByTestId('expired-offers-card');
    expect(expiredOffersCards).toHaveLength(3);
  });

  it('renders each expired offer card with correct props', () => {
    render(<ExpiredOffers expiredOffers={mockExpiredOffers} />);
    expect(screen.getByText('Summer Sale')).toBeInTheDocument();
    expect(screen.getByText('Winter Discounts')).toBeInTheDocument();
    expect(screen.getByText('Spring Collection')).toBeInTheDocument();
    expect(screen.getByText('US')).toBeInTheDocument();
    expect(screen.getByText('UK')).toBeInTheDocument();
    expect(screen.getByText('CA')).toBeInTheDocument();
  });

  it('renders "no expired offers" message when expiredOffers array is empty', () => {
    render(<ExpiredOffers expiredOffers={[]} />);
    expect(screen.getByText('Currently, there are no expired offers')).toBeInTheDocument();
    expect(screen.queryByTestId('expired-offers-card')).not.toBeInTheDocument();
  });

  it('applies correct CSS classes to the main container', () => {
    const { container } = render(<ExpiredOffers expiredOffers={mockExpiredOffers} />);
    const mainContainer = container.firstChild as HTMLElement;
    expect(mainContainer).toHaveClass('p-0');
  });

  // it('applies correct CSS classes to the heading', () => {
  //   render(<ExpiredOffers expiredOffers={mockExpiredOffers} />);
  //   const heading = screen.getByText('Expired Digital Offers');
  //   expect(heading).toHaveClass('mb-0', 'lg:mb-1', 'block', 'text-2xl', 'font-raleway');
  // });

  it('applies correct CSS classes to the grid container when offers exist', () => {
    const { container } = render(<ExpiredOffers expiredOffers={mockExpiredOffers} />);
    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toHaveClass(
      'grid',
      'grid-cols-1',
      '2xs:grid-cols-2',
      'md:grid-cols-3',
      '2lg:grid-cols-4',
      'xl::grid-cols-4',
      '2xl:grid-cols-5',
      '3xl:grid-cols-5',
      'gap-2',
      'xs:gap-4',
      'lg:gap-6',
      'mb-6'
    );
  });

  it('applies correct CSS classes to individual offer cards', () => {
    const { container } = render(<ExpiredOffers expiredOffers={mockExpiredOffers} />);
    const offerCards = container.querySelectorAll('.offersinner');
    expect(offerCards).toHaveLength(3);
    offerCards.forEach(card => {
      expect(card).toHaveClass(
        'px-[0px]',
        'shadow-cardShadow',
        'offersinner',
        'mb-[0px]',
        'w-full',
        'rounded-[12px]',
        'bg-brandWhite'
      );
    });
  });

  it('applies correct CSS classes to the "no offers" message', () => {
    render(<ExpiredOffers expiredOffers={[]} />);
    const noOffersMessage = screen.getByText('Currently, there are no expired offers');
    expect(noOffersMessage).toHaveClass(
      'text-center',
      'text-gray-600',
      'text-lg',
      'font-semibold',
      'py-12'
    );
  });

  it('handles single expired offer correctly', () => {
    const singleOffer = [mockExpiredOffers[0]];
    render(<ExpiredOffers expiredOffers={singleOffer} />);
    const expiredOffersCards = screen.getAllByTestId('expired-offers-card');
    expect(expiredOffersCards).toHaveLength(1);
    expect(screen.getByText('Summer Sale')).toBeInTheDocument();
  });

  it('handles large number of expired offers', () => {
    const manyOffers = Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      title: `Offer ${index + 1}`,
      regionalFlag: `R${index + 1}`,
      description: `Description ${index + 1}`,
      expiryDate: '2024-12-31',
    }));
    render(<ExpiredOffers expiredOffers={manyOffers} />);
    const expiredOffersCards = screen.getAllByTestId('expired-offers-card');
    expect(expiredOffersCards).toHaveLength(10);
  });

  it('renders without crashing when expiredOffers contains items without regionalFlag', () => {
    const offersWithoutRegionalFlag = [
      {
        id: 1,
        title: 'Test Offer',
        description: 'Test description',
      },
    ];
    expect(() => {
      render(<ExpiredOffers expiredOffers={offersWithoutRegionalFlag} />);
    }).not.toThrow();
    const expiredOffersCards = screen.getAllByTestId('expired-offers-card');
    expect(expiredOffersCards).toHaveLength(1);
  });

 

  it('renders expired offer with empty title/regionalFlag', () => {
    const offers = [{ id: 1, title: '', regionalFlag: '', description: 'desc' }];
    render(<ExpiredOffers expiredOffers={offers} />);
    expect(screen.getByTestId('expired-offers-card')).toBeInTheDocument();
  });

  it('renders offer without description or expiryDate', () => {
    const offers = [{ id: 1, title: 'No Desc', regionalFlag: 'US' }];
    render(<ExpiredOffers expiredOffers={offers} />);
    expect(screen.getByText('No Desc')).toBeInTheDocument();
    expect(screen.getByText('US')).toBeInTheDocument();
  });

  it('renders with unusual regionalFlag for branch coverage', () => {
    const offers = [{ id: 1, title: 'Edge Case', regionalFlag: 'ZZ' }];
    render(<ExpiredOffers expiredOffers={offers} />);
    expect(screen.getByText('Edge Case')).toBeInTheDocument();
    expect(screen.getByText('ZZ')).toBeInTheDocument();
  });
});
