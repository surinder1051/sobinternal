import React from 'react';
import { render, screen } from '@testing-library/react';
import MaintenancePage, { metadata } from '@/app/[locale]/(root)/maintenance/page';


// Mock the Maintenance component
jest.mock('@/templates/maintenance', () => () => (
  <div data-testid="maintenance-page">Maintenance Page</div>
));

describe('MaintenancePage Component', () => {
  it('should render the Maintenance component', () => {
    render(<MaintenancePage />);
    expect(screen.getByTestId('maintenance-page')).toBeInTheDocument();
  });

  it('should export correct metadata', () => {
    expect(metadata).toEqual({
      title: 'Maintainance | Sobeys Inc.',
      description: 'Our site is currently under maintenance.',
      alternates: {
        canonical: expect.stringContaining('/maintenance'),
      },
    });
  });
});
