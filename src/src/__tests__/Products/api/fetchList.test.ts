import { POST } from '@/app/api/productsManagement/fetchList/route'; // Adjust the import path
import { NextRequest, NextResponse } from 'next/server';
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';
import { withGigyaAuthToken } from '@/services/products/authMiddlewareHelper';

// Mocking dependencies
jest.mock('@/database/models', () => ({
  category: {
    findAll: jest.fn(),
    findOne: jest.fn(),
  },
  Sequelize: {
    literal: jest.fn(),
  },
}));

jest.mock('@/helpers/manageListValidation', () => ({
  manageListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: jest.fn((handler) => handler), // Mock withGigyaAuthToken to just return the handler
}));

const mockJsonResponse = { status: 200 };
(NextResponse.json as jest.Mock).mockReturnValue(mockJsonResponse);

// Mocking NextRequest and NextResponse
// Mocking NextResponse for error responses
jest.mock('next/server', () => ({
    NextRequest: jest.fn().mockImplementation(() => ({
      json: jest.fn(),
    })),
    NextResponse: {
      json: jest.fn((response) => ({ ...response, status: response.status || 200 })),
    },
  }));

describe('POST /api/fetchList', () => {
  let req;

  beforeEach(() => {
    req = {
      json: jest.fn(),
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return a success response with data when valid input is provided', async () => {

    (NextResponse.json as jest.Mock).mockReturnValue({ status: 200 }); 
    // Mock the valid input data and validation schema
    req.json.mockResolvedValue({
      user_id: 'test-user-id',
      isActive: true,
      isFavourite: false,
    });

    // Mock the manageListSchema safeParse to return success
    require('@/helpers/manageListValidation').manageListSchema.safeParse.mockReturnValue({
      success: true,
      data: {
        user_id: 'test-user-id',
        isActive: true,
        isFavourite: false,
      },
    });

    // Mock DB responses
    db.category.findAll.mockResolvedValue([{ id: 1, name: 'Category 1' }]);
    db.category.findOne.mockResolvedValue({ id: 1, name: 'Cart List' });

    // Mock safeJsonResponse
    safeJsonResponse.mockReturnValue({ data: 'mock data' });

    // Call the POST function
    const response = await POST(req);

    // Check if safeJsonResponse was called with correct parameters
    expect(safeJsonResponse).toHaveBeenCalledWith(
      {
        getListData: expect.any(Array),
        allList: expect.any(Array),
        cartListData: expect.any(Object),
      },
      true
    );

    // Verify the returned response from the API
    expect(response.status).toBe(200); // Expect 200 OK
    expect(NextResponse.json).toHaveBeenCalledWith({ data: 'mock data' });
  });

  it('should return error response when validation fails', async () => {
    req.json.mockResolvedValue({
      user_id: 'test-user-id',
      isActive: 'not-a-boolean',
      isFavourite: false,
    });
  
    require('@/helpers/manageListValidation').manageListSchema.safeParse.mockReturnValue({
      success: false,
      error: {
        errors: [{ message: 'Invalid data' }],
      },
    });
  
    // Correctly mock what safeJsonResponse returns
    const mockErrorResponse = {
      error: 'Invalid request data',
      details: [{ message: 'Invalid data' }],
      status: 400,
    };
    safeJsonResponse.mockReturnValue(mockErrorResponse);
    (NextResponse.json as jest.Mock).mockReturnValue(mockErrorResponse);
  
    const response = await POST(req);
  
    expect(safeJsonResponse).toHaveBeenCalledWith(mockErrorResponse, true);
    expect(response.status).toBe(400);
    expect(NextResponse.json).toHaveBeenCalledWith(mockErrorResponse);
  });
  
  it('should return an error response when an exception occurs', async () => {
    req.json.mockRejectedValue(new Error('Unexpected error'));
  
    const mockExceptionResponse = {
      details: [{ message: 'An unexpected error occurred.', error: new Error('Unexpected error') }],
      status: 400,
    };
    safeJsonResponse.mockReturnValue(mockExceptionResponse);
    (NextResponse.json as jest.Mock).mockReturnValue(mockExceptionResponse);
  
    const response = await POST(req);
  
    expect(safeJsonResponse).toHaveBeenCalledWith(mockExceptionResponse, true);
    expect(response.status).toBe(400);
    expect(NextResponse.json).toHaveBeenCalledWith(mockExceptionResponse);
  });
  
});
