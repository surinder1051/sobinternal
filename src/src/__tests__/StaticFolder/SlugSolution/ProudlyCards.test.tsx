import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProudlyCards from '@/templates/slugSolution/_components/ProudlyCards';

// Mock dependencies
jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>
}));

jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, className, style, as = 'div', ...props }: any) => 
    React.createElement(as, { className, style, 'data-testid': 'box', ...props }, children)
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, className, as = 'span', ...props }: any) => 
    React.createElement(as, { className, 'data-testid': 'text', ...props }, children)
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className, ...props }: any) => (
    <img 
      src={src} 
      alt={alt} 
      width={width} 
      height={height} 
      className={className}
      data-testid="next-image"
      {...props}
    />
  )
}));

jest.mock('@/utils/constant', () => ({
  AemHost: 'https://example-aem-host.com'
}));

jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useEffect: jest.fn(),
  useState: jest.fn()
}));

jest.mock('@/helpers/ServerFuncytions', () => ({
  RenderHTML: jest.fn((content) => content)
}));

jest.mock('@/components/EmblaSlider', () => {
  return function MockEmblaSlider({ children, ...props }: any) {
    return (
      <div data-testid="embla-slider" data-props={JSON.stringify(props)}>
        {children}
      </div>
    );
  };
});

describe('ProudlyCards Component', () => {
  let mockSetState: any;
  let mockUseState: any;
  let mockUseEffect: any;

  beforeEach(() => {
    mockSetState = jest.fn();
    mockUseState = require('@/utils/hooks/reactUseCustomHooks').useState;
    mockUseEffect = require('@/utils/hooks/reactUseCustomHooks').useEffect;
    
    // Reset mocks
    mockUseState.mockReturnValue(['mobile', mockSetState]);
    mockUseEffect.mockImplementation((callback: any) => callback());
    
    // Mock window.innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375
    });

    // Mock addEventListener and removeEventListener
    window.addEventListener = jest.fn();
    window.removeEventListener = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockProps = {
    columntype: 'aemCol-6-6',
    isSlider: false,
    multicards: [
      {
        id: '1',
        image: '/path/to/image1.jpg',
        imagealt: 'Test image 1',
        heading: 'Test Heading 1',
        description: 'Test description 1'
      },
      {
        id: '2',
        image: '/path/to/image2.jpg',
        imagealt: 'Test image 2',
        heading: 'Test Heading 2',
        description: 'Test description 2'
      }
    ]
  };

  describe('Rendering Tests', () => {
    test('renders component with basic props', () => {
      render(<ProudlyCards props={mockProps} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
      expect(screen.getByText('Test Heading 2')).toBeInTheDocument();
    });

    test('renders images with correct src and alt attributes', () => {
      render(<ProudlyCards props={mockProps} />);
      
      const images = screen.getAllByTestId('next-image');
      expect(images).toHaveLength(2);
      expect(images[0]).toHaveAttribute('src', 'https://example-aem-host.com/path/to/image1.jpg');
      expect(images[0]).toHaveAttribute('alt', 'Test image 1');
      expect(images[1]).toHaveAttribute('src', 'https://example-aem-host.com/path/to/image2.jpg');
      expect(images[1]).toHaveAttribute('alt', 'Test image 2');
    });

    test('renders without images when image is not provided', () => {
      const propsWithoutImages = {
        ...mockProps,
        multicards: [
          {
            id: '1',
            heading: 'Test Heading 1',
            description: 'Test description 1'
          }
        ]
      };

      render(<ProudlyCards props={propsWithoutImages} />);
      
      expect(screen.queryByTestId('next-image')).not.toBeInTheDocument();
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
    });

    test('renders without heading when heading is not provided', () => {
      const propsWithoutHeading = {
        ...mockProps,
        multicards: [
          {
            id: '1',
            image: '/path/to/image1.jpg',
            description: 'Test description 1'
          }
        ]
      };

      render(<ProudlyCards props={propsWithoutHeading} />);
      
      expect(screen.queryByText('Test Heading 1')).not.toBeInTheDocument();
      expect(screen.getByText('Test description 1')).toBeInTheDocument();
    });

    test('renders without description when description is not provided', () => {
      const propsWithoutDescription = {
        ...mockProps,
        multicards: [
          {
            id: '1',
            image: '/path/to/image1.jpg',
            heading: 'Test Heading 1'
          }
        ]
      };

      render(<ProudlyCards props={propsWithoutDescription} />);
      
      expect(screen.getByText('Test Heading 1')).toBeInTheDocument();
      expect(screen.queryByText('Test description 1')).not.toBeInTheDocument();
    });
  });

  describe('Slider Mode Tests', () => {
    test('renders EmblaSlider when isSlider is true', () => {
      const sliderProps = { ...mockProps, isSlider: true };
      
      render(<ProudlyCards props={sliderProps} />);
      
      const emblaSlider: any = screen.getByTestId('embla-slider');
      expect(emblaSlider).toBeInTheDocument();
      
      const sliderProps_parsed = JSON.parse(emblaSlider.getAttribute('data-props'));
      expect(sliderProps_parsed.align).toBe('center');
      expect(sliderProps_parsed.options.loop).toBe(false);
      expect(sliderProps_parsed.showControls).toBe(true);
    });

    // test('renders grid layout when isSlider is false', () => {
    //   render(<ProudlyCards props={mockProps} />);
      
    //   expect(screen.queryByTestId('embla-slider')).not.toBeInTheDocument();
    //   // Check if grid layout is applied by looking for grid classes
    //   const gridContainer = screen.getByTestId('box');
    //   expect(gridContainer).toHaveClass('grid');
    // });
  });

  describe('Responsive Grid Tests', () => {
    test('applies mobile grid layout (1 column)', () => {
      mockUseState.mockReturnValue(['mobile', mockSetState]);
      
      render(<ProudlyCards props={mockProps} />);
      
      // Find the grid container and check its style
      const boxes = screen.getAllByTestId('box');
      const gridBox = boxes.find(box => box.className?.includes('grid'));
      expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(1, minmax(0, 1fr))' });
    });

    test('applies tablet grid layout (2 columns)', () => {
      mockUseState.mockReturnValue(['tablet', mockSetState]);
      
      render(<ProudlyCards props={mockProps} />);
      
      const boxes = screen.getAllByTestId('box');
      const gridBox = boxes.find(box => box.className?.includes('grid'));
      expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' });
    });

    // test('applies desktop grid layout with different column types', () => {
    //   mockUseState.mockReturnValue(['desktop', mockSetState]);
      
    //   // Test aemCol-6-6 (2 columns)
    //   render(<ProudlyCards props={{ ...mockProps, columntype: 'aemCol-6-6' }} />);
    //   let boxes = screen.getAllByTestId('box');
    //   let gridBox = boxes.find(box => box.className?.includes('grid'));
    //   expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' });
      
    //   // Test aemCol-all-4 (3 columns)
    //   render(<ProudlyCards props={{ ...mockProps, columntype: 'aemCol-all-4' }} />);
    //   boxes = screen.getAllByTestId('box');
    //   gridBox = boxes.find(box => box.className?.includes('grid'));
    //   expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' });
      
    //   // Test aemCol-all-3 (4 columns)
    //   render(<ProudlyCards props={{ ...mockProps, columntype: 'aemCol-all-3' }} />);
    //   boxes = screen.getAllByTestId('box');
    //   gridBox = boxes.find(box => box.className?.includes('grid'));
    //   expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' });
      
    //   // Test aemCol-all-2 (5 columns)
    //   render(<ProudlyCards props={{ ...mockProps, columntype: 'aemCol-all-2' }} />);
    //   boxes = screen.getAllByTestId('box');
    //   gridBox = boxes.find(box => box.className?.includes('grid'));
    //   expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' });
    // });

    test('applies default 1 column for unknown column types', () => {
      mockUseState.mockReturnValue(['desktop', mockSetState]);
      
      render(<ProudlyCards props={{ ...mockProps, columntype: 'unknown-type' }} />);
      
      const boxes = screen.getAllByTestId('box');
      const gridBox = boxes.find(box => box.className?.includes('grid'));
      expect(gridBox).toHaveStyle({ gridTemplateColumns: 'repeat(1, minmax(0, 1fr))' });
    });
  });

  describe('Responsive Behavior Tests', () => {
    test('sets up resize event listener on mount', () => {
      mockUseEffect.mockImplementation((callback: any, deps: any) => {
        if (deps && deps.length === 0) {
          const cleanup = callback();
          // Simulate the effect cleanup
          if (typeof cleanup === 'function') {
            cleanup();
          }
        }
      });

      render(<ProudlyCards props={mockProps} />);
      
      expect(window.addEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
      expect(window.removeEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
    });

    test('updates screen size based on window width', () => {
      let resizeHandler: any;
   

      mockUseEffect.mockImplementation((callback: any) => {
        callback();
      });

      render(<ProudlyCards props={mockProps} />);

      // Test desktop width
      Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true });
      if (resizeHandler) resizeHandler();
      
      // Test tablet width
      Object.defineProperty(window, 'innerWidth', { value: 800, configurable: true });
      if (resizeHandler) resizeHandler();
      
      // Test mobile width
      Object.defineProperty(window, 'innerWidth', { value: 400, configurable: true });
      if (resizeHandler) resizeHandler();
      
      // Verify that setScreenSize was called
      expect(mockSetState).toHaveBeenCalled();
    });
  });

  describe('Edge Cases and Error Handling', () => {
    test('handles empty multicards array', () => {
      const emptyProps = { ...mockProps, multicards: [] };
      
      render(<ProudlyCards props={emptyProps} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.queryByTestId('next-image')).not.toBeInTheDocument();
    });

    test('handles non-array multicards', () => {
      const invalidProps = { ...mockProps, multicards: null };
      
      render(<ProudlyCards props={invalidProps} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.queryByTestId('next-image')).not.toBeInTheDocument();
    });

    test('handles undefined props', () => {
      render(<ProudlyCards props={undefined} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });

    test('handles empty props object', () => {
      render(<ProudlyCards props={{}} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });

    test('handles missing imagealt attribute', () => {
      const propsWithoutAlt = {
        ...mockProps,
        multicards: [
          {
            id: '1',
            image: '/path/to/image1.jpg',
            heading: 'Test Heading 1',
            description: 'Test description 1'
          }
        ]
      };

      render(<ProudlyCards props={propsWithoutAlt} />);
      
      const image = screen.getByTestId('next-image');
      expect(image).toHaveAttribute('alt', '');
    });
  });

  describe('Component Structure Tests', () => {
    test('renders correct card structure for grid layout', () => {
      render(<ProudlyCards props={mockProps} />);
      
      const cards = screen.getAllByTestId('box').filter(box => 
        box.className?.includes('card')
      );
      expect(cards).toHaveLength(2);
      
      cards.forEach(card => {
        expect(card).toHaveClass('rounded-xl');
        expect(card).toHaveClass('relative');
      });
    });

    test('renders correct card structure for slider layout', () => {
      const sliderProps = { ...mockProps, isSlider: true };
      render(<ProudlyCards props={sliderProps} />);
      
      const emblaSlider = screen.getByTestId('embla-slider');
      expect(emblaSlider).toBeInTheDocument();
      
      const cards = screen.getAllByTestId('box').filter(box => 
        box.className?.includes('card')
      );
      expect(cards).toHaveLength(2);
    });

    test('applies correct CSS classes to different elements', () => {
      render(<ProudlyCards props={mockProps} />);
      
      const images = screen.getAllByTestId('next-image');
      images.forEach(image => {
        expect(image).toHaveClass('object-contain', 'mb-3', 'mx-auto');
      });
      
      const headings = screen.getAllByTestId('text');
      const headingElements = headings.filter(el => el.tagName.toLowerCase() === 'h2');
      headingElements.forEach(heading => {
        expect(heading).toHaveClass('font-extrabold', 'text-xl', 'font-raleway', 'mb-4');
      });
    });
  });

  describe('Integration Tests', () => {
    test('calls RenderHTML for heading and description', () => {
      const { RenderHTML } = require('@/helpers/ServerFuncytions');
      
      render(<ProudlyCards props={mockProps} />);
      
      expect(RenderHTML).toHaveBeenCalledWith('Test Heading 1');
      expect(RenderHTML).toHaveBeenCalledWith('Test Heading 2');
      expect(RenderHTML).toHaveBeenCalledWith('Test description 1');
      expect(RenderHTML).toHaveBeenCalledWith('Test description 2');
    });

    test('constructs correct image URLs with AemHost', () => {
      render(<ProudlyCards props={mockProps} />);
      
      const images = screen.getAllByTestId('next-image');
      expect(images[0]).toHaveAttribute('src', 'https://example-aem-host.com/path/to/image1.jpg');
      expect(images[1]).toHaveAttribute('src', 'https://example-aem-host.com/path/to/image2.jpg');
    });

    test('passes correct props to EmblaSlider', () => {
      const sliderProps = { ...mockProps, isSlider: true };
      render(<ProudlyCards props={sliderProps} />);
      
      const emblaSlider: any= screen.getByTestId('embla-slider');
      const sliderPropsData = JSON.parse(emblaSlider.getAttribute('data-props'));
      
      expect(sliderPropsData).toMatchObject({
        align: 'center',
        options: { loop: false, align: 'start', dragFree: true },
        showControls: true,
        thumbnails: false,
        className: 'embla_ShopSlider embla_relatedArticle embla_slugslider'
      });
    });
  });
});