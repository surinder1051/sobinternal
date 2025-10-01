import { POST } from '@/app/api/productsManagement/getListItem/route'; // adjust path as needed
import { NextRequest, NextResponse } from 'next/server';
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';

// Mocks
jest.mock('@/database/models', () => ({
  category: {
    findOne: jest.fn(),
  },
  item: {}, // used in include
}));

jest.mock('@/helpers/manageListValidation', () => ({
  listDetailSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: jest.fn((handler) => handler),
}));

// Mock NextResponse
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((response) => ({ ...response, status: response.status || 200 })),
  },
  NextRequest: jest.fn(),
}));

describe('POST /api/productsManagement/getListItem', () => {
  let req: NextRequest;

  beforeEach(() => {
    req = {
      json: jest.fn(),
    };
    jest.clearAllMocks();
  });

  it('should return list data if categoryId is valid', async () => {
    req.json.mockResolvedValue({ user_id: 'user123', categoryId: 'cat456' });

    require('@/helpers/manageListValidation').listDetailSchema.safeParse.mockReturnValue({
      success: true,
      data: { user_id: 'user123', categoryId: 'cat456' },
    });

    const mockData = { id: 'cat456', user_id: 'user123', items: [] };
    db.category.findOne.mockResolvedValue(mockData);

    safeJsonResponse.mockReturnValue({ data: mockData });
    const response = await POST(req);

    expect(db.category.findOne).toHaveBeenCalledWith({
      where: {
        user_id: 'user123',
        id: 'cat456',
        banner: process.env.NEXT_PUBLIC_BANNER,
      },
      include: {
        model: db.item,
        as: 'items',
      },
    });

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith({ data: mockData }, true);
  });

  it('should return 400 if validation fails', async () => {
    req.json.mockResolvedValue({});

    require('@/helpers/manageListValidation').listDetailSchema.safeParse.mockReturnValue({
      success: false,
      error: {
        errors: [{ message: 'Invalid data' }],
      },
    });

    safeJsonResponse.mockReturnValue({
      error: 'Invalid request data',
      details: [{ message: 'Invalid data' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { error: 'Invalid request data', details: [{ message: 'Invalid data' }], status: 400 },
      true
    );
  });

  it('should return 400 if categoryId is missing', async () => {
    req.json.mockResolvedValue({ user_id: 'user123' });

    require('@/helpers/manageListValidation').listDetailSchema.safeParse.mockReturnValue({
      success: true,
      data: { user_id: 'user123' }, // no categoryId
    });

    safeJsonResponse.mockReturnValue({
      message: 'Error',
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { message: 'Error', status: 400 },
      true
    );
  });

  // it('should handle unexpected exceptions', async () => {
  //   req.json.mockRejectedValue(new Error('Unexpected failure'));

  //   safeJsonResponse.mockReturnValue({
  //     details: [{ message: 'An unexpected error occurred.' }],
  //     status: 400,
  //   });

  //   const response = await POST(req);

  //   expect(response.status).toBe(400);
  //   expect(safeJsonResponse).toHaveBeenCalledWith(
  //     { details: [{ message: 'An unexpected error occurred.' }], status: 400 },
  //     true
  //   );
  // });
});
