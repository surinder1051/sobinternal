// __tests__/api/addAllList.test.ts

import { POST } from '@/app/api/productsManagement/bulkInsertionCustomList/route';
import { addAllListSchema } from '@/helpers/manageListValidation';
import db from '@/database/models';
import { safeJsonResponse } from '@/utils/apiResponse';

jest.mock('@/helpers/manageListValidation', () => ({
  addAllListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => data),
}));

jest.mock('@/database/models', () => ({
  category: {
    count: jest.fn(),
    create: jest.fn(),
    findOne: jest.fn(),
  },
  item: {
    bulkCreate: jest.fn(),
  },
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

  jest.mock('@/utils/apiResponse', () => ({
    safeJsonResponse: jest.fn((data) => data),
  }));
  

describe('POST /api/productsManagement/addAllList', () => {
  const mockRequest = {
    json: jest.fn(),
  } as unknown as Request;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return validation error for invalid request', async () => {
    const error = {
      success: false,
      error: { errors: [{ message: 'Invalid listArray' }] },
    };
    (addAllListSchema.safeParse as jest.Mock).mockReturnValue(error);

    mockRequest.json = jest.fn().mockResolvedValue({});

    const response = await POST(mockRequest);
    const data = await response.json();
    expect(data.status).toBe(400);

    expect(safeJsonResponse).toHaveBeenCalledWith({
      error: 'Invalid request data',
      details: error.error.errors,
      status: 400,
    }, true);
    expect(data).toEqual({
      error: 'Invalid request data',
      details: error.error.errors,
      status: 400,
    });
  });

  it('should return limit exceeded error if 20+ lists exist', async () => {
    const validBody = {
      listArray: [{ name: 'Test List', items: [] }],
      user_id: 123,
    };
    (addAllListSchema.safeParse as jest.Mock).mockReturnValue({ success: true, data: validBody });
    (db.category.count as jest.Mock).mockResolvedValueOnce(20);

    mockRequest.json = jest.fn().mockResolvedValue(validBody);

    const response = await POST(mockRequest);

    const data = await response.json();
    

    expect(data).toEqual({
      details: [{ message: 'Maximum limit is 20 for a list.' }],
      status: 400,
    });
  });

  it('should handle unexpected errors gracefully', async () => {
    mockRequest.json = jest.fn().mockRejectedValue(new Error('Unexpected'));

    const response = await POST(mockRequest);
    const data = await response.json();


    expect(data).toEqual({
      details: [{ message: 'An unexpected error occurred.' }],
      status: 400,
    });
  });
});
