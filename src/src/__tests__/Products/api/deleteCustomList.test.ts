// __tests__/api/deleteItem.test.ts

import { POST } from '@/app/api/productsManagement/deleteCustomList/route';
import { deleteListSchema } from '@/helpers/manageListValidation';
import { safeJsonResponse } from '@/utils/apiResponse';
import db from '@/database/models';
import sequelize from '@/database/connection';
import { NextRequest } from 'next/server';

jest.mock('@/helpers/manageListValidation', () => ({
  deleteListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => data),
}));

jest.mock('@/database/models', () => ({
  item: {
    findOne: jest.fn(),
    destroy: jest.fn(),
    count: jest.fn(),
  },
  category: {
    destroy: jest.fn(),
  },
}));

jest.mock('@/database/connection', () => ({
  query: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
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

describe('POST /api/productsManagement/deleteItem', () => {
  const mockItem = {
    id: 1,
    category_id: 10,
  };

  const mockRequest = (body: any): any => {
    return {
      json: jest.fn().mockResolvedValue(body),
    };
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 for invalid request data', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Invalid id' }] },
    });

    const req = mockRequest({});
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details).toEqual([{ message: 'Invalid id' }]);
  });

  it('should return 400 if item not found', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { id: 1 },
    });

    (db.item.findOne as jest.Mock).mockResolvedValue(null);

    const req = mockRequest({ id: 1 });
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.message).toBe('Invalid data.');
  });

  it('should delete item and return 200', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { id: 1 },
    });

    (db.item.findOne as jest.Mock).mockResolvedValue(mockItem);
    (db.item.destroy as jest.Mock).mockResolvedValue(1);
    (db.item.count as jest.Mock).mockResolvedValue(2);

    const req = mockRequest({ id: 1 });
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(200);
    expect(data.message).toBe('Item deleted.');
  });

  it('should delete item and category if item count is 0', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { id: 1 },
    });

    (db.item.findOne as jest.Mock).mockResolvedValue(mockItem);
    (db.item.destroy as jest.Mock).mockResolvedValue(1);
    (db.item.count as jest.Mock).mockResolvedValue(0);
    (db.category.destroy as jest.Mock).mockResolvedValue(1);

    const req = mockRequest({ id: 1 });
    const response = await POST(req);
    const data = await response.json();

    expect(db.category.destroy).toHaveBeenCalled();
    expect(data.status).toBe(200);
    expect(data.message).toBe('Item deleted.');
    expect(data.deletedList).toBeDefined();
  });

  it('should return 400 if item deletion fails', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { id: 1 },
    });

    (db.item.findOne as jest.Mock).mockResolvedValue(mockItem);
    (db.item.destroy as jest.Mock).mockResolvedValue(0);

    const req = mockRequest({ id: 1 });
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.message).toBe('Invalid data.');
  });

  it('should return 400 on unexpected error', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Unexpected');
    });

    const req = mockRequest({ id: 1 });
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});
