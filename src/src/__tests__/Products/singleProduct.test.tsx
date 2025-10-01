import { render, screen } from '@testing-library/react';
import Page from '@/app/[locale]/(root)/products/[slug]/page';
import { fetchAemContent } from '@/services/aem';
import { getStoreFromCookies } from '@/helpers/addServerFunctions';
import { searchBySingleIndex } from '@/services/algolia/server';
import ProductDetailPage from "@/templates/products/ProductDetailPage";

// Mock external dependencies
jest.mock('@/services/aem');
jest.mock('@/helpers/addServerFunctions');
jest.mock('@/services/algolia/server');
jest.mock('@/templates/products/ProductDetailPage', () => jest.fn(() => <div>Product Detail Page</div>));

describe('Product Detail Page', () => {
  const mockProduct = {
    name: 'Test Product',
    description: `Shop Test Product online at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Canada`,
    articleNumber: '12345',
    brand: 'Test Brand',
    price: 19.99,
    inStock: true,
    images: ['/test-image.jpg'],
    itemCondition: 'NewCondition'
  };

  const mockStore = {
    storeId: '123',
    storeRegion: 'ON'
  };

  const mockDisclaimerData = {
    disclaimer: 'Test disclaimer content'
  };

  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();

    // Mock implementations
    (fetchAemContent as jest.Mock).mockResolvedValue(mockDisclaimerData);
    (getStoreFromCookies as jest.Mock).mockResolvedValue(mockStore);
    (searchBySingleIndex as jest.Mock).mockResolvedValue({
      hits: [mockProduct]
    });
  });


  describe('generateMetadata', () => {

    it('should return correct metadata when product exists', async () => {
      const { generateMetadata } = await import('@/app/[locale]/(root)/products/[slug]/page');
      const params = Promise.resolve({ slug: mockProduct.name });
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual(
        {
          title: `Buy ${mockProduct?.name} | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Canada`,
          description:
            mockProduct?.description,
          alternates: {
            canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/products/${mockProduct.name}`,
          },
          openGraph: {
            title: `Buy ${mockProduct?.name} | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
            description:
              mockProduct?.description ||
              `Shop ${mockProduct.name} online at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/products/${mockProduct.name}`,
            type: 'website',
            images: []
          },
        })
    });
  });

  describe('Page Component', () => {
    it('should render with product data and schema markup', async () => {
      const params = { params: Promise.resolve({ slug: mockProduct.name }) };
      const jsx = await Page(params);
      render(jsx);

      expect(screen.getByText('Product Detail Page')).toBeInTheDocument();
      // Verify schema markup
      const scriptElement = document.querySelector('script[type="application/ld+json"]');
      expect(scriptElement).toBeInTheDocument();
      
      const schemaData = JSON.parse(scriptElement?.textContent || '{}');
      expect(schemaData.name).toBe(mockProduct.name);
      expect(schemaData.description).toBe(mockProduct.description);
    });

    it('should handle missing product data gracefully', async () => {
      (searchBySingleIndex as jest.Mock).mockResolvedValue({ hits: [] });
      
      const params = { params: Promise.resolve({ slug: 'non-existent-product' }) };
      const jsx = await Page(params);
      render(jsx);

      const scriptElement = document.querySelector('script[type="application/ld+json"]');
      const schemaData = JSON.parse(scriptElement?.textContent || '{}');
      
      expect(schemaData.name).toBeUndefined();
      expect(screen.getByText('Product Detail Page')).toBeInTheDocument();
    });
  });
});