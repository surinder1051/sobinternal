import { POST } from '@/app/api/productsManagement/renameList/route'; // Adjust the path as needed
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';

jest.mock('@/database/models', () => ({
  category: {
    count: jest.fn(),
    update: jest.fn(),
    findOne: jest.fn(),
  },
}));

jest.mock('@/helpers/manageListValidation', () => ({
  updateListNameSchema: {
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

describe('POST /api/updateListName', () => {
  let req: any;

  beforeEach(() => {
    req = { json: jest.fn() };
    jest.clearAllMocks();
  });

  it('should return 400 when name is "Favourites"', async () => {
    req.json.mockResolvedValue({ id: 1, name: 'Favourites', user_id: 'user123' });

    require('@/helpers/manageListValidation').updateListNameSchema.safeParse.mockReturnValue({
      success: true,
      data: { id: 1, name: 'Favourites', user_id: 'user123' },
    });

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'Something went wrong. Please try again.' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { details: [{ message: 'Something went wrong. Please try again.' }], status: 400 },
      true
    );
  });

  // it('should return 400 when category name already exists', async () => {
  //   req.json.mockResolvedValue({ id: 1, name: 'Panache', user_id: 'user123' });
  
  //   require('@/helpers/manageListValidation').updateListNameSchema.safeParse.mockReturnValue({
  //     success: true,
  //     data: { id: 1, name: 'Panache', user_id: 'user123' },
  //   });
  
  //   db.category.count.mockResolvedValue(1); //Simulate name already exists
  //   db.category.update.mockResolvedValue([0]);
  
  //   safeJsonResponse.mockReturnValue({
  //     details: [{ message: 'List with this name already exists.' }],
  //     status: 400,
  //   });
  
  //   const response = await POST(req);
  
  //   expect(db.category.count).toHaveBeenCalledWith({
  //     where: {
  //       user_id: 'user123',
  //       name: 'Panache',
  //       banner: 'A',
  //     },
  //   });
  
  //   expect(response.status).toBe(400);
  //   expect(safeJsonResponse).toHaveBeenCalledWith(
  //     { details: [{ message: 'List with this name already exists.' }], status: 400 },
  //     true
  //   );
  // });
  

  it('should update the category successfully', async () => {
    req.json.mockResolvedValue({ id: 1, name: 'NewList', user_id: 'user123' });

    require('@/helpers/manageListValidation').updateListNameSchema.safeParse.mockReturnValue({
      success: true,
      data: { id: 1, name: 'NewList', user_id: 'user123' },
    });

    db.category.count.mockResolvedValue(0);
    db.category.update.mockResolvedValue([1]);

    safeJsonResponse.mockReturnValue({
      message: 'List renamed successfully.',
      id: 1,
      name: 'NewList',
      status: 200,
    });

    const response = await POST(req);

    expect(db.category.update).toHaveBeenCalledWith(
      { name: 'NewList' },
      { where: { id: 1 } }
    );
    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        message: 'List renamed successfully.',
        id: 1,
        name: 'NewList',
        status: 200,
      },
      true
    );
  });

  it('should return 400 if update has no effect', async () => {
    req.json.mockResolvedValue({ id: 1, name: 'List', user_id: 'user123' });

    require('@/helpers/manageListValidation').updateListNameSchema.safeParse.mockReturnValue({
      success: true,
      data: { id: 1, name: 'List', user_id: 'user123' },
    });

    db.category.count.mockResolvedValue(0);
    db.category.update.mockResolvedValue([0]); // No rows updated

    safeJsonResponse.mockReturnValue({
      details: [{ message: 'Category not found or no changes made.' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { details: [{ message: 'Category not found or no changes made.' }], status: 400 },
      true
    );
  });

  it('should return 400 on validation error', async () => {
    req.json.mockResolvedValue({});

    require('@/helpers/manageListValidation').updateListNameSchema.safeParse.mockReturnValue({
      success: false,
      error: {
        errors: [{ message: 'Invalid input' }],
      },
    });

    safeJsonResponse.mockReturnValue({
      error: 'Invalid request data',
      details: [{ message: 'Invalid input' }],
      status: 400,
    });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { error: 'Invalid request data', details: [{ message: 'Invalid input' }], status: 400 },
      true
    );
  });

  // it('should return 400 on unexpected exception', async () => {
  //   req.json.mockRejectedValue(new Error('Something went wrong'));

  //   safeJsonResponse.mockReturnValue({
  //     details: [{ message: 'An unexpected error occurred.' }],
  //     status: 400,
  //   });

  //   const response = await POST(req);

  //   expect(response.status).toBe(400);
  //   expect(safeJsonResponse).toHaveBeenCalledWith(
  //     {
  //       details: [{ message: 'An unexpected error occurred.' }],
  //       status: 400,
  //     },
  //     true
  //   );
  // });
});
