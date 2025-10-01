import React from 'react';
import { render, screen } from '@testing-library/react';
import SupplierDiversity from '@/templates/localSupplier/_components/SupplierDiversity';


jest.mock('@/components/ImageWrapper', () => (props: any) => (
  <img src={props.src} alt={props.alt} data-testid="mock-image" />
));

jest.mock('@/components/Link', () => (props: any) => (
  <a href={props.href} aria-label={props['aria-label']} target={props.target} data-testid="mock-link">
    {props.children}
  </a>
));

const mockProps = {
  columntype: 'aemCol-6-6',
  ":items": {
    "column-1": {
      ":items": {
        "image": {
          src: "/sample-image.png"
        }
      }
    },
    "column-2": {
      ":items": {
        text: {
          text: `<h3>Supplier Diversity</h3><p>Our goal is to support diverse-owned businesses.</p>`
        },
        logoimages: {
          logoimages: [
            {
              image: "/logo1.png",
              imagealt: "Logo 1",
              link: "https://example.com/1",
              target: "_blank"
            },
            {
              image: "/logo2.png",
              imagealt: "Logo 2",
              link: "https://example.com/2",
              target: "_blank"
            }
          ]
        },
        text_724113642: {
          text: `<p>Contact us at <a href="mailto:supplierdiversity@sobeys.com">supplierdiversity@sobeys.com</a></p>`
        }
      }
    }
  }
};

describe('SupplierDiversity Component', () => {
    it('renders the main image correctly', () => {
        render(<SupplierDiversity props={mockProps} />);
      
        const mainImage = screen.getByAltText('video banner');
      
        expect(mainImage).toHaveAttribute('src', expect.stringContaining(mockProps[":items"]["column-1"][":items"]["image"].src));
      });
      

  it('renders the header and description text correctly', () => {
    render(<SupplierDiversity props={mockProps} />);

    expect(screen.getByText('Supplier Diversity')).toBeInTheDocument();
    expect(screen.getByText('Our goal is to support diverse-owned businesses.')).toBeInTheDocument();
  });

  it('renders all logo images and links correctly', () => {
    render(<SupplierDiversity props={mockProps} />);

    const logos = screen.getAllByTestId('mock-image');
    expect(logos.length).toBeGreaterThan(1);

    const links = screen.getAllByTestId('mock-link');
    expect(links[0]).toHaveAttribute('href', 'https://example.com/1');
    expect(links[0]).toHaveAttribute('target', '_blank');
    expect(links[1]).toHaveAttribute('href', 'https://example.com/2');
    expect(links[1]).toHaveAttribute('target', '_blank');
  });

  it('renders the contact email correctly', () => {
    render(<SupplierDiversity props={mockProps} />);

    const emailLink = screen.getByRole('link', { name: 'supplierdiversity@sobeys.com' });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', 'mailto:supplierdiversity@sobeys.com');
  });
});
