import { POST } from '@/app/api/productsManagement/sortList/route';
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';

jest.mock('@/database/models', () => ({
  category: {
    count: jest.fn(),
    update: jest.fn(),
  },
}));

jest.mock('@/helpers/manageListValidation', () => ({
  updateListSortingSchema: {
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

describe('POST /api/updateListSorting', () => {
  let req: any;

  beforeEach(() => {
    req = { json: jest.fn() };
    jest.clearAllMocks();
  });

  it('should successfully update sorting type', async () => {
    req.json.mockResolvedValue({ id: 1, sortingType: 'recent' });

    require('@/helpers/manageListValidation').updateListSortingSchema.safeParse.mockReturnValue({
      success: true,
      data: { id: 1, sortingType: 'recent' },
    });

    db.category.count.mockResolvedValue(1);
    db.category.update.mockResolvedValue([1]);

    safeJsonResponse.mockReturnValue({
      message: 'Category sorted successfully.',
      id: 1,
      sortingType: 'recent',
      status: 200,
    });

    const response = await POST(req);

    expect(db.category.count).toHaveBeenCalledWith({
      where: { id: 1, banner: process.env.NEXT_PUBLIC_BANNER },
    });

    expect(db.category.update).toHaveBeenCalledWith(
      { sorting: 'recent' },
      { where: { id: 1, banner: process.env.NEXT_PUBLIC_BANNER } }
    );

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { message: 'Category sorted successfully.', id: 1, sortingType: 'recent', status: 200 },
      true
    );
  });

  it('should return 400 if validation fails', async () => {
    req.json.mockResolvedValue({});

    require('@/helpers/manageListValidation').updateListSortingSchema.safeParse.mockReturnValue({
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

  it('should return 400 if category does not exist', async () => {
    req.json.mockResolvedValue({ id: 5, sortingType: 'alphabetical' });

    require('@/helpers/manageListValidation').updateListSortingSchema.safeParse.mockReturnValue({
      success: true,
      data: { id: 5, sortingType: 'alphabetical' },
    });

    db.category.count.mockResolvedValue(0);

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'No list found.' }],
      data: [],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        details: [{ message: 'No list found.' }],
        data: [],
        status: 400,
      },
      true
    );
  });

  it('should return 400 on unexpected error', async () => {
    req.json.mockRejectedValue(new Error('Unexpected error'));

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'An unexpected error occurred.', error: expect.any(Error) }],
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
