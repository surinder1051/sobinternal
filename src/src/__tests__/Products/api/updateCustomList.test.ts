// __tests__/Products/api/customListUpdate.test.ts
import { POST } from '@/app/api/productsManagement/updateCustomList/route';
import { NextRequest, NextResponse } from 'next/server';
import db from '@/database/models';
import sequelize from '@/database/connection';
import { safeJsonResponse } from '@/utils/apiResponse';
import { withGigyaAuthToken } from '@/services/products/authMiddlewareHelper';

jest.mock('@/database/models', () => ({
  item: {
    findOne: jest.fn(),
    update: jest.fn(),
  },
}));

jest.mock('@/database/connection', () => ({
  query: jest.fn(),
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: jest.fn((handler) => handler),
}));

jest.mock("next/server", () => ({
    NextRequest: jest.fn(),
    NextResponse: {
      json: jest.fn((data) => data),
    },
  }));

describe('POST /api/customListUpdate', () => {
  let req;

  beforeEach(() => {
    req = {
        json: jest.fn(),
      } as unknown as NextRequest;

    jest.clearAllMocks();
  });

  it('should update item and return success message', async () => {
    req.json.mockResolvedValue({
      itemId: 1,
      quantity: 3,
      itemName: 'Apples',
      userToken: 'mock-token'
    });

    const itemMock = { id: 1, category_id: 10 };
    db.item.findOne.mockResolvedValue(itemMock);
    db.item.update.mockResolvedValue([1]);
    sequelize.query.mockResolvedValue([]);

    const mockResponse = { message: 'List updated successfully.', itemData: expect.any(Object), status: 200 };
    (safeJsonResponse as jest.Mock).mockReturnValue(mockResponse);

    const response = await POST(req);

    expect(safeJsonResponse).toHaveBeenCalledWith(mockResponse, true);
    expect(response).toEqual(mockResponse);
  });

  it('should return message if item is not found', async () => {
    req.json.mockResolvedValue({
      itemId: 999,
      quantity: 2,
      itemName: 'Sample',
      userToken: 'mock-token' 
    });
  
    db.item.findOne.mockResolvedValue(null); // simulate item not found
  
    const mockResponse = {
      message: 'No list updated.',
      status: 200
    };
  
    (safeJsonResponse as jest.Mock).mockReturnValue(mockResponse);
  
    const response = await POST(req);
  
    expect(safeJsonResponse).toHaveBeenCalledWith(mockResponse, true);
    expect(response).toEqual(mockResponse);
  });
  

  it('should return validation error if input is invalid', async () => {
    req.json.mockResolvedValue({ itemId: 'invalid', quantity: 'x' });
  
    const zodError = {
      errors: [
        {
          code: 'invalid_type',
          expected: 'number',
          received: 'string',
          path: ['itemId'],
          message: 'Expected number, received string',
        },
        {
          code: 'invalid_type',
          expected: 'number',
          received: 'string',
          path: ['quantity'],
          message: 'Expected number, received string',
        },
        {
          code: 'invalid_type',
          expected: 'string',
          received: 'undefined',
          path: ['itemName'],
          message: 'Required',
        },
        {
          code: 'invalid_type',
          expected: 'string',
          received: 'undefined',
          path: ['userToken'],
          message: 'Required',
        },
      ],
    };
  
    const mockParse = jest.fn().mockReturnValue({
      success: false,
      error: zodError,
    });
  
    jest.doMock('@/helpers/manageListValidation', () => ({
      customListUpdateSchema: { safeParse: mockParse },
    }));
  
    const errorResponse = {
      error: 'Invalid request data',
      status: 400,
      details: zodError.errors,
    };
  
    (safeJsonResponse as jest.Mock).mockReturnValue(errorResponse);
  
    const response = await POST(req);
  
    expect(safeJsonResponse).toHaveBeenCalledWith(errorResponse, true);
    expect(response).toEqual(errorResponse);
  });
  

  it('should handle unexpected error', async () => {
    req.json.mockRejectedValue(new Error('Unexpected error'));

    const errorResponse = { details: [{ message: 'An unexpected error occurred.' }], status: 400 };
    (safeJsonResponse as jest.Mock).mockReturnValue(errorResponse);

    const response = await POST(req);

    expect(safeJsonResponse).toHaveBeenCalledWith(errorResponse, true);
    expect(response).toEqual(errorResponse);
  });
});
