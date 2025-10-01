import { POST } from '@/app/api/productsManagement/moveItems/route'; // adjust the path
import { NextRequest, NextResponse } from 'next/server';
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';
import { Op } from 'sequelize';

jest.mock('@/database/models', () => ({
  category: {
    findOne: jest.fn(),
  },
  item: {
    findAll: jest.fn(),
    bulkCreate: jest.fn(),
  },
}));

jest.mock('@/helpers/manageListValidation', () => ({
  moveItemstoListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: jest.fn((handler) => handler),
}));

jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((res) => ({ ...res, status: res.status || 200 })),
  },
  NextRequest: jest.fn(),
}));

describe('POST /api/moveItemsToList', () => {
  let req: any;

  beforeEach(() => {
    req = { json: jest.fn() };
    jest.clearAllMocks();
  });

  it('should move items successfully if not already existing', async () => {
    const mockItems = [
      { item_id: 1, quantity: 2, type: 'Product', meta: 'meta1' },
      { item_id: 2, quantity: 1, type: 'Product', meta: 'meta2' },
    ];

    req.json.mockResolvedValue({ categoryId: 'cat1', user_id: 'user123', items: mockItems });

    require('@/helpers/manageListValidation').moveItemstoListSchema.safeParse.mockReturnValue({
      success: true,
      data: { categoryId: 'cat1', user_id: 'user123', items: mockItems },
    });

    db.category.findOne.mockResolvedValue({ id: 'cat1', user_id: 'user123' });
    db.item.findAll.mockResolvedValue([]); // No existing items
    db.item.bulkCreate.mockResolvedValue([{ id: 100 }, { id: 101 }]);

    safeJsonResponse.mockReturnValue({ message: 'Items moved successfully.' });

    const response = await POST(req);

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith({ message: 'Items moved successfully.' }, true);
  });

  it('should return message if items already exist', async () => {
    const mockItems = [{ item_id: 1, quantity: 2, type: 'Product', meta: 'meta1' }];

    req.json.mockResolvedValue({ categoryId: 'cat1', user_id: 'user123', items: mockItems });

    require('@/helpers/manageListValidation').moveItemstoListSchema.safeParse.mockReturnValue({
      success: true,
      data: { categoryId: 'cat1', user_id: 'user123', items: mockItems },
    });

    db.category.findOne.mockResolvedValue({ id: 'cat1' });
    db.item.findAll.mockResolvedValue([{ item_id: 1, meta: 'meta1' }]); // Already exists

    safeJsonResponse.mockReturnValue({ message: 'Items aleady exist.' });

    const response = await POST(req);

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith({ message: 'Items aleady exist.' }, true);
  });

  it('should return message if list not found', async () => {
    req.json.mockResolvedValue({ categoryId: 'invalid', user_id: 'user123', items: [] });

    require('@/helpers/manageListValidation').moveItemstoListSchema.safeParse.mockReturnValue({
      success: true,
      data: { categoryId: 'invalid', user_id: 'user123', items: [] },
    });

    db.category.findOne.mockResolvedValue(null);

    safeJsonResponse.mockReturnValue({ message: 'No record found.' });

    const response = await POST(req);

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith({ message: 'No record found.' }, true);
  });

  it('should return 400 when validation fails', async () => {
    req.json.mockResolvedValue({});

    require('@/helpers/manageListValidation').moveItemstoListSchema.safeParse.mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Validation error' }] },
    });

    safeJsonResponse.mockReturnValue({
      error: 'Invalid request data',
      details: [{ message: 'Validation error' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { error: 'Invalid request data', details: [{ message: 'Validation error' }], status: 400 },
      true
    );
  });

  it('should handle unexpected errors', async () => {
    req.json.mockRejectedValue(new Error('Something went wrong'));

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'An unexpected error occurred.', error: new Error('Something went wrong') }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        details: [{ message: 'An unexpected error occurred.', error: expect.any(Error) }],
        status: 400,
      },
      true
    );
  });
});
