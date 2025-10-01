import React from 'react';
import { render, screen } from '@testing-library/react';
import PromotionFaq from '@/templates/promotions/_components/PromotionFaq';

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

// Mock components used inside PromotionFaq
jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>,
}));

describe('PromotionFaq Component', () => {
  const mockData = {
    faqtitle: 'FAQ',
    faqlist: [
      {
        label: "Why can't I just continue to use my AIR MILES card?",
        description:
          "<p>We're excited to offer the Scene+ program - a whole new way to reward our loyal customers, like you.</p>",
      },
      {
        label: "Are physical cards available or do I need to download the Scene+ app?",
        description:
          "<p>Yes, customers can pick up a physical card in one of our participating stores.</p>",
      },
    ],
  };

  it('renders the FAQ title', () => {
    render(<PromotionFaq props={mockData} />);
    expect(screen.getByText('FAQ')).toBeInTheDocument();
  });

  it('renders all FAQ items correctly', () => {
    render(<PromotionFaq props={mockData} />);

    // Check if all accordion headers (FAQ questions) are rendered
    mockData.faqlist.forEach((item) => {
      expect(screen.getByText(item.label)).toBeInTheDocument();
    });

    // Check if FAQ answers (accordion panels) are rendered
    mockData.faqlist.forEach((item) => {
      expect(screen.getByText(item.description.replace(/<\/?[^>]+(>|$)/g, ''))).toBeInTheDocument();
    });
  });

  it('renders the SiteContainer correctly', () => {
    render(<PromotionFaq props={mockData} />);
    expect(screen.getByTestId('site-container')).toBeInTheDocument();
  });

  it('renders nothing when faqlist is empty', () => {
    const emptyData = { faqtitle: 'FAQ', faqlist: [] };
    render(<PromotionFaq props={emptyData} />);

    expect(screen.getByText('FAQ')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument(); // Accordion headers are buttons
  });

  it('handles missing props gracefully', () => {
    render(<PromotionFaq props={undefined} />);

    // Should not throw errors and should render empty state gracefully
    expect(screen.getByTestId('site-container')).toBeInTheDocument();
  });
});
