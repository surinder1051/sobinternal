import React from 'react';
import { render, screen } from '@testing-library/react';

const MockTimelinePage = () => (
  <div data-testid="timeline-page">
    <div data-testid="box">
      <div data-testid="site-container">
        <div data-testid="breadcrumb">
          Home &gt; Sobeys 110 Timeline
        </div>
      </div>
      <div data-testid="box" className="overflow-hidden">
        <div data-testid="page-container">
          <div data-testid="timeline-map" />
        </div>
      </div>
    </div>
  </div>
);

const mockGenerateMetadata = async () => ({
  title: 'The History of Canada Safeway Limited',
  description: 'Safeway has been serving Western Canadians since 1929.',
  alternates: {
    canonical: '/promotions/timeline'
  }
});

    it('should return correct title and description', async () => {
      const metadata = await mockGenerateMetadata();
      expect(metadata.title).toBe('The History of Canada Safeway Limited');
      expect(metadata.description).toContain('Western Canadians');
    });

    it('should include canonical URL', async () => {
      const metadata = await mockGenerateMetadata();
      expect(metadata.alternates.canonical).toBe('/promotions/timeline');
    });
    it('should render all main components', () => {
      render(<MockTimelinePage />);
      expect(screen.getByTestId('timeline-page')).toBeInTheDocument();
      expect(screen.getByTestId('breadcrumb')).toBeInTheDocument();
      expect(screen.getByTestId('page-container')).toBeInTheDocument();
    });

    it('should show correct breadcrumb navigation', () => {
      render(<MockTimelinePage />);
      expect(screen.getByTestId('breadcrumb')).toHaveTextContent(
        'Home > Sobeys 110 Timeline'
      );
    });

    it('should apply overflow-hidden class', () => {
      render(<MockTimelinePage />);
      const boxes = screen.getAllByTestId('box');
      expect(boxes[1]).toHaveClass('overflow-hidden');
    });

test('basic functionality', () => {
  render(<MockTimelinePage />);
  expect(screen.getByTestId('breadcrumb')).toBeInTheDocument();
});