import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LatestCatchUpTiles from '@/templates/home/_components/Content/LatestCatchupTilesDynamic/LatestCatchupTiles';
import { useAppSelector } from '@/utils/hooks/reactUseCustomHooks';
import '@testing-library/jest-dom';

// Mock the hooks and utilities
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
  useEffect: jest.fn(),
}));

jest.mock('@/helpers/dataLayer', () => ({
  addDataLayer: jest.fn(),
}));

jest.mock('@/helpers/cdnSdk', () => ({
  sendSalesforceInteraction: jest.fn(),
}));

jest.mock('@/helpers/getUTMParameters', () => ({
  getUTMParameter: jest.fn().mockReturnValue('mock-utm-value'),
}));

jest.mock('@/helpers/gpt', () => ({
  __esModule: true,
  default: ({ Fallback }: { Fallback: React.ReactNode }) => Fallback,
}));

jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

// Mock components
jest.mock('@dxp-feed/ui/Box', () => {
  return ({ children, ...props }: { children: React.ReactNode; [key: string]: any }) => (
    <div {...props}>{children}</div>
  );
});

jest.mock('@dxp-feed/ui/Text', () => {
  return ({ children, ...props }: { children: React.ReactNode; [key: string]: any }) => (
    <div {...props}>{children}</div>
  );
});

jest.mock('@dxp-feed/ui/Button', () => {
  return ({ children, ...props }: { children: React.ReactNode; [key: string]: any }) => (
    <button {...props}>{children}</button>
  );
});

jest.mock('@/components/ImageWrapper', () => {
  return ({ src, alt, ...props }: { src: string; alt: string; [key: string]: any }) => (
    <img src={src} alt={alt} {...props} />
  );
});

jest.mock('@/components/Container', () => {
  return ({ children, ...props }: { children: React.ReactNode; [key: string]: any }) => (
    <div {...props}>{children}</div>
  );
});

describe('LatestCatchUpTiles', () => {
  const mockUid = 'test-uid';
  const mockPath = 'test-path';

  const mockColumnControl = {
    ':items': {
      'column1': {
        ':items': {
          'scenetile': {
            sceneheading: '<h1>Test Scene</h1>',
            sceneDes: 'Test description',
            linkTitle: 'Test Link',
            link: '/test-link',
            target: '_blank',
            sceneLogo: '/test-logo.png',
            scenedotimg: '/test-dots.png',
            sceneBucketImg: '/test-bucket.png',
          },
          'teaser': {
            fileReference: '/test-teaser.png',
            imageResource: { alt: 'Test Teaser' },
            linkURL: '/test-teaser-link',
          },
          'columncontrol': {
            ':items': {
              'nested1': {
                ':items': {
                  'teaser_587734492': {
                    fileReference: '/test-nested-teaser.png',
                    imageResource: { alt: 'Test Nested Teaser' },
                    linkURL: '/test-nested-link',
                  },
                },
                ':itemsOrder': ['teaser_587734492'],
              },
            },
            ':itemsOrder': ['nested1'],
          },
        },
        ':itemsOrder': ['scenetile', 'teaser', 'columncontrol'],
        columnClassNames: {
          'scenetile': 'test-scene-class',
          'teaser': 'test-teaser-class',
        },
      },
    },
    ':itemsOrder': ['column1'],
  };

  beforeEach(() => {
    (useAppSelector as jest.Mock).mockImplementation((selector) => {
      if (selector.toString().includes('adsSclice')) {
        return { page: mockPath };
      }
      if (selector.toString().includes('gigyaslice')) {
        return { uid: mockUid };
      }
      return {};
    });

    // Mock IntersectionObserver
    global.IntersectionObserver = jest.fn().mockImplementation((callback) => ({
      observe: jest.fn((element) => {
        callback([{ isIntersecting: true, target: element }], { unobserve: jest.fn() });
      }),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render null when columnControl is not provided', () => {
    const { container } = render(<LatestCatchUpTiles columnControl={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render null when columnControl has no items or itemsOrder', () => {
    const { container } = render(
      <LatestCatchUpTiles columnControl={{ ':items': null, ':itemsOrder': null }} />
    );
    expect(container.firstChild).toBeNull();
  });
});