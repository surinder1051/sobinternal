import { POST } from '@/app/api/productsManagement/shoppedItem/route';
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';

jest.mock('@/database/models', () => ({
  item: {
    findOne: jest.fn(),
    update: jest.fn(),
  },
}));

jest.mock('@/helpers/manageListValidation', () => ({
  shoppedListSchema: {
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
}));

describe('POST /api/shoppedList', () => {
  let req: any;

  beforeEach(() => {
    req = { json: jest.fn() };
    jest.clearAllMocks();
  });

  it('should return updated item data on valid request', async () => {
    req.json.mockResolvedValue({ itemId: 101 });

    require('@/helpers/manageListValidation').shoppedListSchema.safeParse.mockReturnValue({
      success: true,
      data: { itemId: 101 },
    });

    db.item.findOne
      .mockResolvedValueOnce({ id: 101, is_shopped: 0 }) // first lookup
      .mockResolvedValueOnce({ id: 101, is_shopped: 1 }); // after update

    db.item.update.mockResolvedValue([1]);

    safeJsonResponse.mockReturnValue({
      message: 'items updated successfully.',
      getListData: { id: 101, is_shopped: 1 },
      resultData: [1],
    });

    const response = await POST(req);

    expect(db.item.update).toHaveBeenCalledWith(
      { is_shopped: 1 },
      { where: { id: 101 } }
    );

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        message: 'items updated successfully.',
        getListData: { id: 101, is_shopped: 1 },
        resultData: [1],
      },
      true
    );
  });

  it('should return 400 if item is not found', async () => {
    req.json.mockResolvedValue({ itemId: 999 });

    require('@/helpers/manageListValidation').shoppedListSchema.safeParse.mockReturnValue({
      success: true,
      data: { itemId: 999 },
    });

    db.item.findOne.mockResolvedValue(null);

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'No list updated.' }],
      status: 400,
    });

    const response = await POST(req);

    expect(db.item.update).not.toHaveBeenCalled();
    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        details: [{ message: 'No list updated.' }],
        status: 400,
      },
      true
    );
  });

  it('should return 400 on validation failure', async () => {
    req.json.mockResolvedValue({});

    require('@/helpers/manageListValidation').shoppedListSchema.safeParse.mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Invalid input' }] },
    });

    safeJsonResponse.mockReturnValue({
      error: 'Invalid request data',
      details: [{ message: 'Invalid input' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        error: 'Invalid request data',
        details: [{ message: 'Invalid input' }],
        status: 400,
      },
      true
    );
  });

  it('should return 400 on unexpected error', async () => {
    req.json.mockRejectedValue(new Error('Unexpected failure'));

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'An unexpected error occurred.' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        details: [{ message: 'An unexpected error occurred.' }],
        status: 400,
      },
      true
    );
  });
});
