import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import RedeemedOffers from '@/templates/offers/PastOffers/RedeemedOffers';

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

// Mock RedeemedOffersCard
jest.mock('@/templates/offers/_components/PastOffersCards/RedeemedOffersCard', () => {
  return function MockRedeemedOffersCard({ RedeemedOffers }: any) {
    return (
      <div data-testid="redeemed-offers-card">
        <span>{RedeemedOffers?.title || 'Mock Redeemed Offer'}</span>
        <span>{RedeemedOffers?.regionalFlag}</span>
      </div>
    );
  };
});

describe('RedeemedOffers Component', () => {
  const mockRedeemedOffers = [
    {
      id: 1,
      title: 'Loyalty Bonus',
      regionalFlag: 'US',
      description: 'Earned through loyalty points',
      redeemedDate: '2024-08-01',
    },
    {
      id: 2,
      title: 'Festive Cashback',
      regionalFlag: 'CA',
      description: 'Holiday reward',
      redeemedDate: '2024-07-15',
    },
  ];

  it('renders header and description', () => {
    render(<RedeemedOffers redeemedOffers={mockRedeemedOffers} />);

    expect(screen.getByText('Redeemed Digital Offers')).toBeInTheDocument();
    expect(screen.getByText('Your Rewards, Already Claimed.')).toBeInTheDocument();
  });

  it('renders redeemed offer cards when data exists', () => {
    render(<RedeemedOffers redeemedOffers={mockRedeemedOffers} />);
    const cards = screen.getAllByTestId('redeemed-offers-card');
    expect(cards).toHaveLength(2);
    expect(screen.getByText('Loyalty Bonus')).toBeInTheDocument();
    expect(screen.getByText('Festive Cashback')).toBeInTheDocument();
  });

  it('renders correct regional flags', () => {
    render(<RedeemedOffers redeemedOffers={mockRedeemedOffers} />);
    expect(screen.getByText('US')).toBeInTheDocument();
    expect(screen.getByText('CA')).toBeInTheDocument();
  });

  it('renders "no redeemed offers" message when list is empty', () => {
    render(<RedeemedOffers redeemedOffers={[]} />);
    expect(screen.getByText('Currently, there are no redeemed offers.')).toBeInTheDocument();
    expect(screen.queryByTestId('redeemed-offers-card')).not.toBeInTheDocument();
  });

  it('applies correct class to main container', () => {
    const { container } = render(<RedeemedOffers redeemedOffers={mockRedeemedOffers} />);
    expect(container.firstChild).toHaveClass('p-0');
  });

  it('applies correct grid class when offers exist', () => {
    const { container } = render(<RedeemedOffers redeemedOffers={mockRedeemedOffers} />);
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass(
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

  it('applies correct class to individual offer cards', () => {
    const { container } = render(<RedeemedOffers redeemedOffers={mockRedeemedOffers} />);
    const cards = container.querySelectorAll('.offersinner');
    expect(cards).toHaveLength(2);
    cards.forEach((card) => {
      expect(card).toHaveClass(
        'px-[0px]',
        'offersinner',
        'mb-[0px]',
        'w-full',
        'rounded-[12px]',
        'bg-brandWhite'
      );
    });
  });

  it('handles offers with missing optional props gracefully', () => {
    const brokenOffers = [{ id: 3, title: 'Test', description: 'No region' }];
    render(<RedeemedOffers redeemedOffers={brokenOffers} />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('renders large number of offers without crashing', () => {
    const largeSet = Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      title: `Offer ${i + 1}`,
      regionalFlag: `Region${i + 1}`,
      description: `Desc ${i + 1}`,
    }));
    render(<RedeemedOffers redeemedOffers={largeSet} />);
    const cards = screen.getAllByTestId('redeemed-offers-card');
    expect(cards).toHaveLength(15);
  });
});
