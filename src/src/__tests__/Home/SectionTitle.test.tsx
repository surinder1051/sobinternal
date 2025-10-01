import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useRouter } from 'next/navigation';
import SectionTitle from '../../templates/home/_components/Content/SectionTitle';

// Mock the external dependencies
jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children, className, ...props }: any) => (
    <div data-testid="site-container" className={className} {...props}>
      {children}
    </div>
  ),
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, as: Component = 'div', className, id, ...props }: any) => 
    React.createElement(Component, { 
      'data-testid': 'text-component', 
      className, 
      id, 
      ...props 
    }, children),
}));

jest.mock('@/components/Link', () => {
  return function Link({ children, href, ...props }: any) {
    return (
      <a href={href} data-testid="link-component" {...props}>
        {children}
      </a>
    );
  };
});

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('@dxp-feed/ui', () => ({
  Button: ({ children, onClick, variant, className, 'aria-label': ariaLabel, ...props }: any) => (
    <button
      data-testid="button-component"
      onClick={onClick}
      data-variant={variant}
      className={className}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  ),
}));

// Mock router instance
const mockPush = jest.fn();
const mockRouter = {
  push: mockPush,
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  replace: jest.fn(),
  prefetch: jest.fn(),
};

describe('SectionTitle Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
  });

  describe('Basic Rendering', () => {
    it('should render with minimal required props', () => {
      render(<SectionTitle title="Test Title" />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.getByTestId('text-component')).toBeInTheDocument();
      expect(screen.getByTestId('text-component')).toHaveTextContent('Test Title');
    });

    // it('should render with all props provided', () => {
    //   render(
    //     <SectionTitle
    //       title="Complete Title"
    //       ctaText="View All"
    //       ctaLink="/view-all"
    //       ctatarget="_blank"
    //       ctalabel="View all items"
    //       as="h1"
    //       titleClassname="custom-class"
    //     />
    //   );

    //   expect(screen.getByTestId('text-component')).toHaveTextContent('Complete Title');
    //   expect(screen.getByTestId('button-component')).toHaveTextContent('View All');
    //   expect(screen.getByTestId('button-component')).toHaveAttribute('aria-label', 'View all items');
    // });

    // it('should apply correct CSS classes to SiteContainer', () => {
    //   render(<SectionTitle title="Test Title" />);
      
    //   const siteContainer = screen.getByTestId('site-container');
    //   expect(siteContainer).toHaveClass('min-h-[80px]');
    // });

    it('should apply correct CSS classes to Text component', () => {
      render(<SectionTitle title="Test Title" titleClassname="extra-class" />);
      
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toHaveClass(
        'min-h-[20px]',
        'text-brandBlack',
        'text-md',
        'md:text-3xl',
        'xs:text-2xl',
        'font-bold',
        'leading-normal',
        'common-sec-title',
        'xs:max-w-full',
        'font-sans',
        'extra-class'
      );
    });
  });

  describe('Heading Levels (as prop)', () => {
    const headingLevels: Array<"h1" | "h2" | "h3" | "h4" | "h5" | "h6"> = [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6'
    ];

    headingLevels.forEach((level) => {
      it(`should render as ${level} when as="${level}" is provided`, () => {
        render(<SectionTitle title={`${level.toUpperCase()} Title`} as={level} />);
        
        const heading = screen.getByRole('heading', { level: parseInt(level.charAt(1)) });
        expect(heading).toBeInTheDocument();
        expect(heading).toHaveTextContent(`${level.toUpperCase()} Title`);
      });
    });

    it('should default to h2 when as prop is not provided', () => {
      render(<SectionTitle title="Default Heading" />);
      
      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent('Default Heading');
    });
  });

  describe('Title Prop Handling', () => {
    it('should handle string title', () => {
      render(<SectionTitle title="String Title" />);
      expect(screen.getByTestId('text-component')).toHaveTextContent('String Title');
    });

    it('should handle number title', () => {
      render(<SectionTitle title={12345} />);
      expect(screen.getByTestId('text-component')).toHaveTextContent('12345');
    });

    it('should handle JSX title', () => {
      const jsxTitle = <span>JSX Title</span>;
      render(<SectionTitle title={jsxTitle} />);
      expect(screen.getByTestId('text-component')).toContainHTML('<span>JSX Title</span>');
    });

    it('should handle empty string title', () => {
      render(<SectionTitle title="" />);
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toBeEmptyDOMElement();
    });

    it('should handle null title', () => {
      render(<SectionTitle title={null} />);
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toBeEmptyDOMElement();
    });

    it('should handle undefined title', () => {
      render(<SectionTitle title={undefined} />);
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toBeEmptyDOMElement();
    });
  });

  describe('CTA Button Rendering', () => {
    // it('should render CTA button when ctaLink is provided', () => {
    //   render(
    //     <SectionTitle
    //       title="Test Title"
    //       ctaText="Click Me"
    //       ctaLink="/test-link"
    //     />
    //   );

    //   const button = screen.getByTestId('button-component');
    //   expect(button).toBeInTheDocument();
    //   expect(button).toHaveTextContent('Click Me');
    //   expect(button).toHaveAttribute('data-variant', 'icon');
    // });

    it('should not render CTA button when ctaLink is not provided', () => {
      render(<SectionTitle title="Test Title" ctaText="Click Me" />);
      expect(screen.queryByTestId('button-component')).not.toBeInTheDocument();
    });

    it('should not render CTA button when ctaLink is empty string', () => {
      render(
        <SectionTitle
          title="Test Title"
          ctaText="Click Me"
          ctaLink=""
        />
      );
      expect(screen.queryByTestId('button-component')).not.toBeInTheDocument();
    });

    it('should not render CTA button when ctaLink is null', () => {
      render(
        <SectionTitle
          title="Test Title"
          ctaText="Click Me"
          ctaLink={null}
        />
      );
      expect(screen.queryByTestId('button-component')).not.toBeInTheDocument();
    });
  });

  // describe('CTA Button Click Behavior', () => {
  //   it('should call router.push with ctaLink when button is clicked', () => {
  //     render(
  //       <SectionTitle
  //         title="Test Title"
  //         ctaText="Click Me"
  //         ctaLink="/test-destination"
  //       />
  //     );

  //     const button = screen.getByTestId('button-component');
  //     fireEvent.click(button);

  //     expect(mockPush).toHaveBeenCalledTimes(1);
  //     expect(mockPush).toHaveBeenCalledWith('/test-destination');
  //   });

  //   it('should call router.push with # as fallback when ctaLink is falsy but button exists', () => {
  //     // This tests the fallback behavior in the onClick handler
  //     render(
  //       <SectionTitle
  //         title="Test Title"
  //         ctaText="Click Me"
  //         ctaLink="/valid-link"
  //       />
  //     );

  //     const button = screen.getByTestId('button-component');
      
  //     // Simulate the case where ctaLink becomes falsy during click
  //     // We'll test this by checking the onClick handler logic
  //     fireEvent.click(button);
      
  //     expect(mockPush).toHaveBeenCalledWith('/valid-link');
  //   });

  //   it('should handle multiple clicks correctly', () => {
  //     render(
  //       <SectionTitle
  //         title="Test Title"
  //         ctaText="Click Me"
  //         ctaLink="/multi-click"
  //       />
  //     );

  //     const button = screen.getByTestId('button-component');
  //     fireEvent.click(button);
  //     fireEvent.click(button);
  //     fireEvent.click(button);

  //     expect(mockPush).toHaveBeenCalledTimes(3);
  //     expect(mockPush).toHaveBeenCalledWith('/multi-click');
  //   });
  // });

  describe('Accessibility', () => {
    // it('should use custom aria-label when provided', () => {
    //   render(
    //     <SectionTitle
    //       title="Test Title"
    //       ctaText="Click Me"
    //       ctaLink="/test-link"
    //       ctalabel="Custom aria label"
    //     />
    //   );

    //   const button = screen.getByTestId('button-component');
    //   expect(button).toHaveAttribute('aria-label', 'Custom aria label');
    // });

    // it('should use default aria-label when not provided', () => {
    //   render(
    //     <SectionTitle
    //       title="Test Title"
    //       ctaText="Click Me"
    //       ctaLink="/test-link"
    //     />
    //   );

    //   const button = screen.getByTestId('button-component');
    //   expect(button).toHaveAttribute('aria-label', 'View All');
    // });

    it('should set id attribute on Text component using title', () => {
      render(<SectionTitle title="Test Title" />);
      
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toHaveAttribute('id', 'Test Title');
    });

    it('should handle complex title for id attribute', () => {
      const complexTitle = "Complex Title with Spaces & Symbols!";
      render(<SectionTitle title={complexTitle} />);
      
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toHaveAttribute('id', complexTitle);
    });
  });

  describe('Layout Structure', () => {
    it('should maintain correct DOM structure', () => {
      render(
        <SectionTitle
          title="Structure Test"
          ctaText="CTA"
          ctaLink="/link"
        />
      );

      const siteContainer = screen.getByTestId('site-container');
      const maxWDiv = siteContainer.firstChild as HTMLElement;
      const flexDiv = maxWDiv?.firstChild as HTMLElement;

      expect(maxWDiv).toHaveClass('max-w-full', 'mx-auto', 'min-h-[70px]');
      expect(flexDiv).toHaveClass(
        'flex',
        'flex-row',
        'justify-between',
        'items-center',
        'md:gap-[24px]',
        'gap-2',
        'py-6',
        'pb-3',
        'md:pb-8',
        'lg:pt-12',
        'min-h-[50px]'
      );
    });

    // it('should contain Text and Button components in flex container', () => {
    //   render(
    //     <SectionTitle
    //       title="Layout Test"
    //       ctaText="Button Text"
    //       ctaLink="/button-link"
    //     />
    //   );

    //   const flexContainer = document.querySelector('.flex.flex-row.justify-between');
    //   expect(flexContainer).toBeInTheDocument();
      
    //   const textComponent = screen.getByTestId('text-component');
    //   const buttonComponent = screen.getByTestId('button-component');
      
    //   expect(flexContainer).toContainElement(textComponent);
    //   expect(flexContainer).toContainElement(buttonComponent);
    // });
  });

  describe('Props Interface Compliance', () => {
    it('should accept all valid heading levels in as prop', () => {
      const validHeadings: Array<"h1" | "h2" | "h3" | "h4" | "h5" | "h6"> = [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6'
      ];

      validHeadings.forEach(heading => {
        const { unmount } = render(<SectionTitle title="Test" as={heading} />);
        expect(screen.getByRole('heading')).toBeInTheDocument();
        unmount();
      });
    });

    it('should handle titleClassname prop correctly', () => {
      render(<SectionTitle title="Test" titleClassname="custom-title-class" />);
      
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toHaveClass('custom-title-class');
    });

    // it('should handle all CTA-related props together', () => {
    //   render(
    //     <SectionTitle
    //       title="Full CTA Test"
    //       ctaText="Full CTA"
    //       ctaLink="/full-cta"
    //       ctatarget="_blank"
    //       ctalabel="Full CTA Label"
    //     />
    //   );

    //   const button = screen.getByTestId('button-component');
    //   expect(button).toHaveTextContent('Full CTA');
    //   expect(button).toHaveAttribute('aria-label', 'Full CTA Label');
      
    //   fireEvent.click(button);
    //   expect(mockPush).toHaveBeenCalledWith('/full-cta');
    // });
  });

  describe('Edge Cases and Error Handling', () => {

    it('should handle very long titles', () => {
      const longTitle = 'A'.repeat(1000);
      render(<SectionTitle title={longTitle} />);
      
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toHaveTextContent(longTitle);
      expect(textComponent).toHaveAttribute('id', longTitle);
    });

    it('should handle special characters in title', () => {
      const specialTitle = "Title with 'quotes' and \"double quotes\" & symbols!@#$%";
      render(<SectionTitle title={specialTitle} />);
      
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toHaveTextContent(specialTitle);
    });
  });

  describe('Component Re-rendering', () => {
    it('should update when title prop changes', () => {
      const { rerender } = render(<SectionTitle title="Initial Title" />);
      expect(screen.getByTestId('text-component')).toHaveTextContent('Initial Title');

      rerender(<SectionTitle title="Updated Title" />);
      expect(screen.getByTestId('text-component')).toHaveTextContent('Updated Title');
    });

    // it('should update CTA when ctaLink changes from null to valid', () => {
    //   const { rerender } = render(
    //     <SectionTitle title="Test" ctaText="CTA" ctaLink={null} />
    //   );
    //   expect(screen.queryByTestId('button-component')).not.toBeInTheDocument();

    //   rerender(
    //     <SectionTitle title="Test" ctaText="CTA" ctaLink="/new-link" />
    //   );
    //   expect(screen.getByTestId('button-component')).toBeInTheDocument();
    // });

    // it('should remove CTA when ctaLink changes from valid to null', () => {
    //   const { rerender } = render(
    //     <SectionTitle title="Test" ctaText="CTA" ctaLink="/link" />
    //   );
    //   expect(screen.getByTestId('button-component')).toBeInTheDocument();

    //   rerender(
    //     <SectionTitle title="Test" ctaText="CTA" ctaLink={null} />
    //   );
    //   expect(screen.queryByTestId('button-component')).not.toBeInTheDocument();
    // });
  });
});

// Type definitions for better TypeScript support
interface MockButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: string;
  className?: string;
  'aria-label'?: string;
  [key: string]: any;
}

interface MockTextProps {
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  id?: string;
  [key: string]: any;
}

interface MockSiteContainerProps {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}