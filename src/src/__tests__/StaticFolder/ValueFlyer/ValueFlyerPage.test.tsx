import React from "react";
import { render, screen } from "@testing-library/react";

import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { webBaseUrl } from "@/utils/constant";
import ValueFlyer, { generateMetadata } from "@/app/[locale]/(root)/value-flyer/page";

// Mock fetchAemContent
jest.mock('@/services/aem', () => ({
  fetchAemContent: jest.fn(),
}));

// Mock DestructureAEMLayout
jest.mock('@/helpers/ServerFuncytions', () => ({
  DestructureAEMLayout: jest.fn(),
}));

// Mock PageContainer to inspect props
jest.mock('@/components/Common/PageContainer', () => (props: any) => (
  <div data-testid="page-container">{JSON.stringify(props)}</div>
));

// Mock Breadcrumb
jest.mock('@/components/AEMBreadcrumb', () => (props: any) => (
  <div data-testid="breadcrumb">{JSON.stringify(props)}</div>
));

describe('ValueFlyer Page', () => {

  const mockData = {
    brandSlug: "Value Flyer Page",
    description: "This is the Value Flyer description",
    ":itemsOrder": ["item-1", "item-2"],
    ":items": { "item-1": {}, "item-2": {} }
  };

  const mockDestructuredData = {
    ItemsOrder: ["item1", "item2"],
    Items: { "item1": {}, "item2": {} }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders breadcrumb and page container correctly', async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredData);

    render(await ValueFlyer());

    expect(screen.getByTestId('breadcrumb')).toBeInTheDocument();
    expect(screen.getByTestId('page-container')).toBeInTheDocument();
  });

  describe('Metadata Generation', () => {
    it('should generate correct metadata from AEM data', async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(mockData);

      const metadata = await generateMetadata(); // Next.js metadata function expects an argument

      expect(metadata).toEqual({
        title: 'Value Flyer Page',
        description: 'This is the Value Flyer description',
        alternates: {
          canonical: `${webBaseUrl}/value-flyer`,
        },
      });
    });

    it('uses fallback metadata if fetch result is empty', async () => {
      (fetchAemContent as jest.Mock).mockResolvedValueOnce(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: 'Value Flyer',
        description: 'descriptoin',
        alternates: {
          canonical: `${webBaseUrl}/value-flyer`,
        },
      });
    });
  });
});
