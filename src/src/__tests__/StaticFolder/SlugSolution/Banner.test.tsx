import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Banner from '@/templates/slugSolution/_components/Banner';
import { convertColor } from '@/helpers/ServerFuncytions';

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('log')) return;
   });
});

// Mock the dependencies
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: ({ children, className, as = 'div', ...props }: any) => 
    React.createElement(as, { className, ...props }, children)
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: ({ children, className, as = 'div', style, dangerouslySetInnerHTML, ...props }: any) => 
    React.createElement(as, { 
      className, 
      style, 
      dangerouslySetInnerHTML,
      ...props 
    }, dangerouslySetInnerHTML ? undefined : children)
}));

jest.mock('@dxp-feed/ui/InnerBannerBox', () => ({
  InnerBannerBox: ({ children, imageUrl, altText, className, contentClassName, imgClassName }: any) => (
    <div data-testid="inner-banner-box" className={className}>
      <img src={imageUrl} alt={altText} className={imgClassName} />
      <div className={contentClassName}>{children}</div>
    </div>
  )
}));

jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>{children}</div>
  )
}));

jest.mock('@/components/Common/ResponsiveImage', () => ({
  ResponsiveImage: jest.fn(({ src, imagePath }) => src || imagePath || 'default-image.jpg')
}));

jest.mock('next/link', () => {
  return ({ children, href, target, ...props }: any) => (
    <a href={href} target={target} {...props}>{children}</a>
  );
});

jest.mock("@/helpers/ServerFuncytions", () => ({
  convertColor: jest.fn((color) => `converted-${color}`),
  RenderHTML: jest.fn((html) => <div dangerouslySetInnerHTML={{ __html: html }} />),
}));


jest.mock('@/templates/slugSolution/_components/FullWeidthBanner', () => {
  return function FullWeidthBanner({ props }: any) {
    return <div data-testid="full-width-banner">Full Width Banner</div>;
  };
});

jest.mock('@/templates/common/ToastMessage', () => {
  return function ToastMessage() {
    return <div data-testid="toast-message">Toast Message</div>;
  };
});

const mockConvertColor = convertColor as jest.MockedFunction<typeof convertColor>;

describe('Banner Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockConvertColor.mockReturnValue('#000000');
  });

  const defaultProps = {
    title: 'Test Banner Title',
    description: 'Test banner description',
    image: 'test-image.jpg',
    mobileimage: 'mobile-image.jpg',
    tabletimage: 'tablet-image.jpg',
    imagealt: 'Test image alt text',
    linktitle: 'Read More',
    link: '/test-link',
    linktarget: '_blank',
    linkAreaLabel: 'Test link aria label',
    layout: 'leftimage',
    bannerwidth: 'standard',
    themeBgColor: 'primary',
    textColor: 'white'
  };

  describe('Standard Banner Rendering', () => {
    test('renders standard banner with all props', () => {
      render(<Banner props={defaultProps} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.getByTestId('toast-message')).toBeInTheDocument();
      expect(screen.getByTestId('inner-banner-box')).toBeInTheDocument();
    });

    test('renders banner title correctly', () => {
      render(<Banner props={defaultProps} />);
      
      const titleElement = screen.getByRole('heading', { level: 2 });
      expect(titleElement).toBeInTheDocument();
      expect(titleElement).toHaveStyle({ color: '#000000' });
    });

    test('renders banner description when provided', () => {
      render(<Banner props={defaultProps} />);
      
      expect(screen.getByText('Test banner description')).toBeInTheDocument();
    });

    test('does not render description when not provided', () => {
      const propsWithoutDescription = { ...defaultProps, description: undefined };
      render(<Banner props={propsWithoutDescription} />);
      
      expect(screen.queryByText('Test banner description')).not.toBeInTheDocument();
    });

    test('renders link when linktitle is provided', () => {
      render(<Banner props={defaultProps} />);
      
      const linkElement = screen.getByRole('link');
      expect(linkElement).toBeInTheDocument();
      expect(linkElement).toHaveAttribute('href', '/test-link');
      expect(linkElement).toHaveAttribute('target', '_blank');
      expect(linkElement).toHaveAttribute('aria-label', 'Test link aria label');
    });

    test('does not render link when linktitle is not provided', () => {
      const propsWithoutLink = { ...defaultProps, linktitle: undefined };
      render(<Banner props={propsWithoutLink} />);
      
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
  });

  describe('Full Width Banner', () => {
    test('renders full width banner when bannerwidth is fullBanner', () => {
      const fullWidthProps = { ...defaultProps, bannerwidth: 'fullBanner' };
      render(<Banner props={fullWidthProps} />);
      
      expect(screen.getByTestId('full-width-banner')).toBeInTheDocument();
      expect(screen.queryByTestId('site-container')).not.toBeInTheDocument();
    });
  });

  describe('Layout Variations', () => {
    test('applies correct classes for left image layout', () => {
      const leftImageProps = { ...defaultProps, layout: 'leftimage' };
      render(<Banner props={leftImageProps} />);
      
      const boxElement = screen.getByTestId('inner-banner-box').parentElement;
      expect(boxElement).toHaveClass('flex-row');
    });

    test('applies correct classes for right image layout', () => {
      const rightImageProps = { ...defaultProps, layout: 'rightimage' };
      render(<Banner props={rightImageProps} />);
      
      const boxElement = screen.getByTestId('inner-banner-box').parentElement;
      expect(boxElement).toHaveClass('[&>div>div>div]:flex-row-reverse');
    });
  });

  describe('Color Theming', () => {
    test('applies theme background color when provided', () => {
      mockConvertColor.mockReturnValue('#ff0000');
      render(<Banner props={defaultProps} />);
      
      expect(mockConvertColor).toHaveBeenCalledWith('primary');
      const contentDiv = screen.getByTestId('inner-banner-box').querySelector('div');
      expect(contentDiv).toHaveClass('bg-[#ff0000]');
    });

    test('applies text color when provided', () => {
      mockConvertColor.mockReturnValueOnce('#ff0000').mockReturnValueOnce('#ffffff');
      render(<Banner props={defaultProps} />);
      
      expect(mockConvertColor).toHaveBeenCalledWith('white');
      const titleElement = screen.getByRole('heading', { level: 2 });
      expect(titleElement).toHaveStyle({ color: '#ffffff' });
    });

    test('handles undefined theme colors gracefully', () => {
      const propsWithoutColors = {
        ...defaultProps,
        themeBgColor: undefined,
        textColor: undefined
      };
      render(<Banner props={propsWithoutColors} />);
      
      expect(mockConvertColor).not.toHaveBeenCalled();
    });
  });

  describe('Image Handling', () => {
    test('passes correct image props to ResponsiveImage', () => {
      const ResponsiveImage = require('@/components/Common/ResponsiveImage').ResponsiveImage;
      render(<Banner props={defaultProps} />);
      
      expect(ResponsiveImage).toHaveBeenCalledWith({
        mobileImage: 'mobile-image.jpg',
        tabletImage: 'tablet-image.jpg',
        src: 'test-image.jpg',
        imagePath: 'test-image.jpg'
      });
    });

    test('renders image with correct alt text', () => {
      render(<Banner props={defaultProps} />);
      
      const imageElement = screen.getByAltText('Test image alt text');
      expect(imageElement).toBeInTheDocument();
    });
  });

  describe('Link Behavior', () => {
    test('renders link with default target when not specified', () => {
      const propsWithoutTarget = { ...defaultProps, linktarget: undefined };
      render(<Banner props={propsWithoutTarget} />);
      
      const linkElement = screen.getByRole('link');
      expect(linkElement).toHaveAttribute('target', '_blank');
    });

    test('renders link with default href when not specified', () => {
      const propsWithoutHref = { ...defaultProps, link: undefined };
      render(<Banner props={propsWithoutHref} />);
      
      const linkElement = screen.getByRole('link');
      expect(linkElement).toHaveAttribute('href', '#');
    });
  });

  describe('HTML Content Rendering', () => {
    test('renders HTML content in title safely', () => {
      const propsWithHtmlTitle = {
        ...defaultProps,
        title: '<strong>Bold Title</strong>'
      };
      render(<Banner props={propsWithHtmlTitle} />);
      
      const titleElement = screen.getByRole('heading', { level: 2 });
      expect(titleElement.innerHTML).toBe('<div><strong>Bold Title</strong></div>');
    });

    test('renders HTML content in description safely', () => {
      const propsWithHtmlDescription = {
        ...defaultProps,
        description: '<em>Italic description</em>'
      };
      render(<Banner props={propsWithHtmlDescription} />);
      
      const descriptionElement = screen.getByText('Italic description');
      expect(descriptionElement.tagName).toBe('EM');
    });

    test('renders HTML content in link title safely', () => {
      const propsWithHtmlLinkTitle = {
        ...defaultProps,
        linktitle: '<strong>Bold Link</strong>'
      };
      render(<Banner props={propsWithHtmlLinkTitle} />);
      
      const linkTitleElement = screen.getByText('Bold Link');
      expect(linkTitleElement.tagName).toBe('STRONG');
    });
  });

  describe('Edge Cases', () => {
    test('handles empty props object', () => {
      render(<Banner props={{}} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });

    test('handles null props', () => {
      render(<Banner props={null} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });

    test('handles undefined props', () => {
      render(<Banner props={undefined} />);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    test('has proper heading structure', () => {
      render(<Banner props={defaultProps} />);
      
      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toBeInTheDocument();
    });

    test('link has proper aria-label', () => {
      render(<Banner props={defaultProps} />);
      
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('aria-label', 'Test link aria label');
    });

    test('image has proper alt text', () => {
      render(<Banner props={defaultProps} />);
      
      const image = screen.getByAltText('Test image alt text');
      expect(image).toBeInTheDocument();
    });
  });
});