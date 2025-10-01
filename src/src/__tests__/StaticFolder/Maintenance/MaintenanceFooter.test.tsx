import React from 'react';
import { render, screen } from '@testing-library/react';
import MaintenanceFooter from '@/templates/maintenance/_components/maintenanceFooter';

// Mock the SiteContainer component to simplify testing
jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>
}));

// Mock the Link component to render as a basic anchor tag
jest.mock('@/components/Link', () => (props: any) => <a {...props}>{props.children}</a>);

describe('MaintenanceFooter Component', () => {
  const mockLinks = [
    'https://facebook.com',
    'https://twitter.com',
    'https://instagram.com',
    'https://pinterest.com',
    'https://youtube.com',
  ];

  beforeAll(() => {
    process.env.NEXT_PUBLIC_SOCIAL_MEDIA_LINKS = mockLinks.join(',');
  });

  afterAll(() => {
    delete process.env.NEXT_PUBLIC_SOCIAL_MEDIA_LINKS;
  });

  it('renders all social media icons with correct links', () => {
    render(<MaintenanceFooter />);

    expect(screen.getByText(/Connect with us/i)).toBeInTheDocument();

    const socialLinks = screen.getAllByRole('link');
    expect(socialLinks).toHaveLength(5);

    socialLinks.forEach((link, index) => {
      expect(link).toHaveAttribute('href', mockLinks[index]);
      expect(link).toHaveAttribute('target', '_blank');
    });

    expect(screen.getByTestId('site-container')).toBeInTheDocument();
  });

  it('renders fallback link "#" when no environment variable is provided', () => {
    delete process.env.NEXT_PUBLIC_SOCIAL_MEDIA_LINKS;

    render(<MaintenanceFooter />);

    const socialLinks = screen.getAllByRole('link');
    socialLinks.forEach(link => {
      expect(link).toHaveAttribute('href', '#');
    });
  });
});
