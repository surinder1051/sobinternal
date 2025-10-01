import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Video from '@/templates/slugSolution/_components/Videos';

// Mock the dependencies
jest.mock('@/components/Container', () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>{children}</div>
  )
}));

jest.mock('@dxp-feed/ui', () => ({
  Box: ({ children, className, as = 'div', onClick, ...props }: any) => 
    React.createElement(as, { 
      className, 
      onClick, 
      'data-testid': as === 'div' ? 'box' : undefined,
      ...props 
    }, children),
  Button: ({ children, className, onClick, ...props }: any) => (
    <button className={className} onClick={onClick} {...props}>
      {children}
    </button>
  ),
  Text: ({ children, className, as = 'div', ...props }: any) => 
    React.createElement(as, { className, ...props }, children)
}));

jest.mock('@/components/ImageWrapper', () => {
  return function ImageWrapper({ src, width, height, className, alt, ...props }: any) {
    return (
      <img 
        src={src} 
        width={width} 
        height={height} 
        className={className} 
        alt={alt}
        data-testid="image-wrapper"
        {...props} 
      />
    );
  };
});

jest.mock('@/utils/constant', () => ({
  AemHost: 'https://example-aem-host.com'
}));

// Helper function to render component with proper typing
const renderVideo = (props: any) => {
  const VideoComponent = Video as any;
  return render(<VideoComponent props={props} />);
};

describe('Video Component', () => {
  const defaultProps = {
    heading: 'Test Video Heading',
    videourl: 'https://example.com/video.mp4',
    videoThumbnail: '/path/to/thumbnail.jpg',
    imagealt: 'Video thumbnail alt text'
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Component Rendering', () => {
    test('renders video component with all elements', () => {
      renderVideo(defaultProps);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
      expect(screen.getByTestId('image-wrapper')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'click to play video' })).toBeInTheDocument();
    });

    test('renders heading when provided', () => {
      renderVideo(defaultProps);
      
      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent('Test Video Heading');
    });

    test('does not render heading when not provided', () => {
      const propsWithoutHeading = { ...defaultProps, heading: undefined };
      renderVideo(propsWithoutHeading);
      
      expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    });

    test('renders with correct CSS classes', () => {
      renderVideo(defaultProps);
      
      const container = screen.getByTestId('site-container');
      expect(container).toHaveClass('w-full', 'flex', 'flex-col');
    });
  });

  describe('Video Thumbnail', () => {
    test('renders thumbnail image when videoThumbnail is provided', () => {
      renderVideo(defaultProps);
      
      const thumbnail = screen.getByTestId('image-wrapper');
      expect(thumbnail).toBeInTheDocument();
      expect(thumbnail).toHaveAttribute('src', 'https://example-aem-host.com/path/to/thumbnail.jpg');
      expect(thumbnail).toHaveAttribute('alt', 'Video thumbnail alt text');
      expect(thumbnail).toHaveAttribute('width', '550');
      expect(thumbnail).toHaveAttribute('height', '380');
    });

    test('does not render thumbnail when videoThumbnail is not provided', () => {
      const propsWithoutThumbnail = { ...defaultProps, videoThumbnail: undefined };
      renderVideo(propsWithoutThumbnail);
      
      expect(screen.queryByTestId('image-wrapper')).not.toBeInTheDocument();
    });

    test('uses empty alt text when imagealt is not provided', () => {
      const propsWithoutAlt = { ...defaultProps, imagealt: undefined };
      renderVideo(propsWithoutAlt);
      
      const thumbnail = screen.getByTestId('image-wrapper');
      expect(thumbnail).toHaveAttribute('alt', '');
    });

    test('constructs correct image URL with AemHost', () => {
      renderVideo(defaultProps);
      
      const thumbnail = screen.getByTestId('image-wrapper');
      expect(thumbnail).toHaveAttribute('src', 'https://example-aem-host.com/path/to/thumbnail.jpg');
    });
  });

  describe('Play Button', () => {
    test('renders play button with correct attributes', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      expect(playButton).toBeInTheDocument();
      expect(playButton).toHaveAttribute('aria-label', 'click to play video');
    });

    test('play button has correct CSS classes', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      expect(playButton).toHaveClass(
        'h-12',
        'w-12',
        'rounded-full',
        'bg-brandWhite',
        'flex',
        'items-center',
        'justify-center',
        'shadow-lg'
      );
    });

    test('play button contains play icon', () => {
      renderVideo(defaultProps);
      
      const playIcon = screen.getByText('', { 
        selector: '.demo-icon.icon-play' 
      });
      expect(playIcon).toBeInTheDocument();
      expect(playIcon).toHaveClass(
        'demo-icon',
        'icon-play',
        'text-brandSecondary',
        'text-[14px]'
      );
    });
  });

  describe('Video Player Interaction', () => {
    test('initially shows thumbnail and play button, not iframe', () => {
      renderVideo(defaultProps);
      
      expect(screen.getByTestId('image-wrapper')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'click to play video' })).toBeInTheDocument();
      expect(screen.queryByTitle('Video Player')).not.toBeInTheDocument();
    });

    test('clicking play button shows iframe and hides thumbnail', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      fireEvent.click(playButton);
      
      expect(screen.getByTitle('Video Player')).toBeInTheDocument();
      expect(screen.queryByTestId('image-wrapper')).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'click to play video' })).not.toBeInTheDocument();
    });

    test('clicking overlay div also triggers video play', () => {
      renderVideo(defaultProps);
      
      const overlay = screen.getByRole('button', { name: 'click to play video' }).parentElement;
      fireEvent.click(overlay!);
      
      expect(screen.getByTitle('Video Player')).toBeInTheDocument();
    });
  });

  describe('Video iframe', () => {
    test('iframe has correct attributes when video is playing', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      fireEvent.click(playButton);
      
      const iframe = screen.getByTitle('Video Player');
      expect(iframe).toHaveAttribute('src', 'https://example.com/video.mp4');
      expect(iframe).toHaveAttribute('title', 'Video Player');
      expect(iframe).toHaveAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      expect(iframe).toHaveAttribute('allowFullScreen');
    });

    test('iframe has correct CSS classes', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      fireEvent.click(playButton);
      
      const iframe = screen.getByTitle('Video Player');
      expect(iframe).toHaveClass('w-full', 'h-full', 'rounded-lg');
    });
  });

  describe('State Management', () => {
    test('initial state shows thumbnail', () => {
      renderVideo(defaultProps);
      
      expect(screen.getByTestId('image-wrapper')).toBeInTheDocument();
      expect(screen.queryByTitle('Video Player')).not.toBeInTheDocument();
    });

    test('state changes correctly when play button is clicked', () => {
      renderVideo(defaultProps);
      
      // Initially showing thumbnail
      expect(screen.getByTestId('image-wrapper')).toBeInTheDocument();
      
      // Click play button
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      fireEvent.click(playButton);
      
      // Now showing iframe
      expect(screen.getByTitle('Video Player')).toBeInTheDocument();
      expect(screen.queryByTestId('image-wrapper')).not.toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    test('handles empty props object', () => {
      renderVideo({});
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
      expect(screen.queryByRole('heading')).not.toBeInTheDocument();
      expect(screen.queryByTestId('image-wrapper')).not.toBeInTheDocument();
    });

    test('handles null props', () => {
      renderVideo(null);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });

    test('handles undefined props', () => {
      renderVideo(undefined);
      
      expect(screen.getByTestId('site-container')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    test('has proper heading structure', () => {
      renderVideo(defaultProps);
      
      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveClass('font-sans', 'text-2xl', 'sm:text-3xl');
    });

    test('play button has proper aria-label', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      expect(playButton).toHaveAttribute('aria-label', 'click to play video');
    });

    test('image has proper alt text', () => {
      renderVideo(defaultProps);
      
      const image = screen.getByTestId('image-wrapper');
      expect(image).toHaveAttribute('alt', 'Video thumbnail alt text');
    });

    test('iframe is accessible when playing', () => {
      renderVideo(defaultProps);
      
      const playButton = screen.getByRole('button', { name: 'click to play video' });
      fireEvent.click(playButton);
      
      const iframe = screen.getByTitle('Video Player');
      expect(iframe).toHaveAttribute('title', 'Video Player');
    });

    test('overlay has cursor pointer for better UX', () => {
      renderVideo(defaultProps);
      
      const overlay = screen.getByRole('button', { name: 'click to play video' }).parentElement;
      expect(overlay).toHaveClass('cursor-pointer');
    });
  });

  describe('Responsive Design', () => {
    test('heading has responsive text classes', () => {
      renderVideo(defaultProps);
      
      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveClass('text-2xl', 'sm:text-3xl', 'text-left', 'md:text-center');
    });

    test('container has responsive margins', () => {
      renderVideo(defaultProps);
      
      const headingContainer = screen.getByRole('heading', { level: 3 }).closest('div');
      expect(headingContainer).toHaveClass('mb-6', 'lgs:mb-8');
    });
  });

  describe('Component Structure', () => {
    test('maintains proper component hierarchy', () => {
      renderVideo(defaultProps);
      
      const siteContainer = screen.getByTestId('site-container');
      const videoContainer = siteContainer.querySelector('.max-w-\\[550px\\]');
      
      expect(videoContainer).toBeInTheDocument();
      expect(videoContainer).toHaveClass(
        'w-full',
        'max-w-[550px]',
        'bg-brandBlack',
        'border',
        'border-brandWhite',
        'rounded-lg',
        'max-h-[380px]',
        'm-auto',
        'overflow-hidden'
      );
    });

    test('video wrapper has correct dimensions', () => {
      renderVideo(defaultProps);
      
      const videoWrapper = screen.getByTestId('image-wrapper').closest('.w-full.h-\\[380px\\]');
      expect(videoWrapper).toHaveClass('w-full', 'h-[380px]', 'relative', 'rounded-lg');
    });
  });
});