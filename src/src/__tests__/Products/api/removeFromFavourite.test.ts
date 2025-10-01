import { POST } from '@/app/api/productsManagement/removeFromFavourite/route';
import { removeFromFavouriteSchema } from '@/helpers/manageListValidation';

// Mock dependencies
jest.mock('@/helpers/manageListValidation', () => ({
  removeFromFavouriteSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/controller/favourite/favouriteController', () => ({
  removeFromFavourite: jest.fn(),
}));

jest.mock('@/database/models', () => ({
  item: {},
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => data),
}));

jest.mock('next/server', () => ({
    NextResponse: {
      json: jest.fn((data) => ({ json: () => Promise.resolve(data), status: 200 })),
    },
}));

describe('POST /api/productsManagement/removeFromFavourite', () => {
  const mockRequest = (body: any) => ({
    json: jest.fn().mockResolvedValue(body),
    headers: new Headers({ 'Content-Type': 'application/json' }),
  }) as any;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns 400 for invalid request', async () => {
    (removeFromFavouriteSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Invalid data' }] },
    });

    const req = mockRequest({});
    const res: any = await POST(req);
    const data = await res.json();

    expect(data.status).toBe(400);
    expect(data.error).toBe('Invalid request data');
  });

  it('returns 200 when removeFromFavourite succeeds', async () => {
    const mockData = { success: true, removedItems: [1, 2] };
    const { removeFromFavourite } = require('@/controller/favourite/favouriteController');
    (removeFromFavouriteSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { item_ids: '1,2', user_id: '123' },
    });
    (removeFromFavourite as jest.Mock).mockResolvedValue({
      data: mockData,
      statusCode: 200,
      error: null,
    });

    const req = mockRequest({ item_ids: '1,2', user_id: '123' });
    const res: any = await POST(req);
    const data = await res.json();

    expect(data).toEqual(mockData);
  });

  it('returns error when removeFromFavourite fails', async () => {
    const { removeFromFavourite } = require('@/controller/favourite/favouriteController');
    (removeFromFavouriteSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { item_ids: '1,2', user_id: '123' },
    });
    (removeFromFavourite as jest.Mock).mockResolvedValue({
      data: null,
      statusCode: 500,
      error: 'Something went wrong',
    });

    const req = mockRequest({ item_ids: '1,2', user_id: '123' });
    const res: any = await POST(req);
    const data = await res.json();

    expect(data.error).toBe('Something went wrong');
  });

  it('handles unexpected exceptions', async () => {
    (removeFromFavouriteSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Unexpected');
    });

    const req = mockRequest({ item_ids: '1,2', user_id: '123' });
    const res: any = await POST(req);
    const data = await res.json();

    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});
