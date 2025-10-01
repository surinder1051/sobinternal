import React from 'react';
import { act, render, screen, waitFor } from '@testing-library/react';
import { fetchAemContent } from '@/services/aem';
import ProductsList from '@/templates/products/ProductListingPage';
import { AEM_LAYOUT_PATH } from '@/utils/constant';

// Mock the ProductListingMain component
jest.mock('@/templates/products/ProductsListingMain', () => {
  return jest.fn(({ disclaimerData }) => (
    <div data-testid="product-listing-main">
      {disclaimerData?.disclaimer || 'No disclaimer data'}
    </div>
  ));
});

// Mock the AEM service
jest.mock('@/services/aem', () => ({
  fetchAemContent: jest.fn(),
}));

// Create a test wrapper component that handles the async behavior
const TestWrapper = async () => {
  const MockComponent = await ProductsList();
  return MockComponent;
};

describe('ProductsList Server Component', () => {
  const mockDisclaimerData = {
    disclaimer: 'Test disclaimer content',
    legalText: 'Test legal text'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockDisclaimerData);
  });

  it('should fetch AEM content and render ProductListingMain with data', async () => {
    // Render the component through the test wrapper
    render(await TestWrapper());

    // Verify AEM content was fetched with correct path
    expect(fetchAemContent).toHaveBeenCalledTimes(1);
    expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.PRODUCT_LISTING);

    // Verify the main component is rendered with data
    expect(await screen.findByText(mockDisclaimerData.disclaimer)).toBeInTheDocument();
    expect(screen.getByTestId('product-listing-main')).toBeInTheDocument();
  });

  it('should handle empty AEM data', async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(null);
    render(await TestWrapper());

    // Verify component handles null data
    expect(await screen.findByText('No disclaimer data')).toBeInTheDocument();
  });
});