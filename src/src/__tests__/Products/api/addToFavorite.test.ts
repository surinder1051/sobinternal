import { POST } from "@/app/api/productsManagement/addToFavourite/route"; // adjust path as per your project
import { addToFavourite } from "@/controller/favourite/favouriteController";
import { addToFavouriteSchema } from "@/helpers/manageListValidation";
import { NextRequest } from 'next/server';

// Mock dependencies
jest.mock('@/helpers/manageListValidation', () => ({
  addToFavouriteSchema: { safeParse: jest.fn() },
}));

jest.mock('@/controller/favourite/favouriteController', () => ({
  addToFavourite: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => data),
}));

// Mock Next.js server request/response
jest.mock('next/server', () => {
  class MockNextRequest {
    url: string;
    method: string;
    body: any;
    nextUrl: { searchParams: { get: jest.Mock } };

    constructor(url: string, init: { method: string; body?: string }) {
      this.url = url;
      this.method = init.method;
      this.body = init.body;
      this.nextUrl = { searchParams: { get: jest.fn().mockReturnValue(undefined) } };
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

describe('POST /api/favourite/add', () => {
  const mockRequest = (body: any): NextRequest =>
    ({
      json: jest.fn().mockResolvedValue(body),
      headers: new Headers({ 'Content-Type': 'application/json' }),
    } as unknown as NextRequest);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 for invalid request data', async () => {
    (addToFavouriteSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Validation failed' }] },
    });

    const req = mockRequest({});
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.error).toBe('Invalid request data');
    expect(data.details[0].message).toBe('Validation failed');
  });

  it('should add to favourites successfully', async () => {
    (addToFavouriteSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { itemId: 'fav_123' },
    });
    (addToFavourite as jest.Mock).mockResolvedValue({
      data: { id: 1, itemId: 'fav_123' },
      statusCode: 201,
      error: null,
    });

    const req = mockRequest({ itemId: 'fav_123' });
    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual({ id: 1, itemId: 'fav_123' });
  });

  it('should handle addToFavourite failure (non-201 status)', async () => {
    (addToFavouriteSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { itemId: 'fav_123' },
    });
    (addToFavourite as jest.Mock).mockResolvedValue({
      data: null,
      statusCode: 500,
      error: 'Database error',
    });

    const req = mockRequest({ itemId: 'fav_123' });
    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Database error');
  });

  it('should handle unexpected errors', async () => {
    (addToFavouriteSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Unexpected failure');
    });

    const req = mockRequest({ itemId: 'fav_123' });
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});