import { POST } from '@/app/api/productsManagement/favouriteList/route';
import db from '@/database/models';
import { getFavouriteItemsSchema } from '@/helpers/manageListValidation';
import { getFavouriteItems } from '@/controller/favourite/favouriteController';
import { NextRequest } from 'next/server';

// Mock dependencies
jest.mock('@/database/models', () => ({
  category: {
    findAll: jest.fn(),
  },
  item: {
    // Mock ItemModel if needed
  },
}));

jest.mock('@/helpers/manageListValidation', () => ({
  getFavouriteItemsSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => data),
}));

jest.mock('@/controller/favourite/favouriteController', () => ({
  getFavouriteItems: jest.fn(),
}));

jest.mock('next/server', () => {
    class MockNextRequest {
      url: string;
      method: string;
      body: any;
      nextUrl: {
        searchParams: {
          get: jest.Mock;
        };
      };

      constructor(url: string, init: { method: string; body?: string }) {
        this.url = url;
        this.method = init.method;
        this.body = init.body;

        this.nextUrl = {
          searchParams: {
            get: jest.fn().mockReturnValue(undefined),
          },
        };
      }

      json() {
        return Promise.resolve(JSON.parse(this.body || '{}'));
      }
    }

    return {
      NextRequest: MockNextRequest,
      NextResponse: {
        json: jest.fn((data, init) => ({
          json: () => Promise.resolve(data),
          status: init?.status || 200,
        })),
      },
    };
});

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
}));

describe('POST /api/productsManagement/favorites', () => {
  const mockRequest = (body: any): NextRequest => ({
    json: jest.fn().mockResolvedValue(body),
    headers: new Headers({ 'Content-Type': 'application/json' }),
  } as unknown as NextRequest);

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_BANNER = 'test_banner';
  });

  it('should return favorites list for valid user', async () => {
    // Mock data
    const mockFavorites = [
      {
        id: 1,
        user_id: 'user123',
        name: 'Favourites',
        items: [
          {
            id: 1,
            item_id: 'prod_123',
            category_id: 1,
            type: 'Product',
            quantity: 1
          }
        ]
      }
    ];

    // Mock validation - using getFavouriteItemsSchema instead of manageListSchema
    (getFavouriteItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        userToken: 'valid_token_123'
      },
    });

    // Mock controller response
    (getFavouriteItems as jest.Mock).mockResolvedValue({
      data: mockFavorites,
      statusCode: 200,
      error: null
    });

    const req = mockRequest({
      userToken: 'valid_token_123'
    });

    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.data).toEqual(mockFavorites);
    expect(getFavouriteItems).toHaveBeenCalledWith({
      userToken: 'valid_token_123'
    });
  });

  it('should return 400 for invalid request data', async () => {
    // Mock validation failure
    (getFavouriteItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Validation failed' }] },
    });

    const req = mockRequest({});
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.error).toBe('Invalid request data');
  });

  it('should handle controller errors', async () => {
    // Mock validation success
    (getFavouriteItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { userToken: 'valid_token_123' },
    });

    // Mock controller error
    (getFavouriteItems as jest.Mock).mockResolvedValue({
      data: null,
      statusCode: 500,
      error: 'Internal server error'
    });

    const req = mockRequest({ userToken: 'valid_token_123' });
    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Internal server error');
  });

  it('should handle unexpected errors', async () => {
    // Mock validation success
    (getFavouriteItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { userToken: 'valid_token_123' },
    });

    // Mock controller throwing an error
    (getFavouriteItems as jest.Mock).mockRejectedValue(new Error('Database error'));

    const req = mockRequest({ userToken: 'valid_token_123' });
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});