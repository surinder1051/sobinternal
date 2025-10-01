jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
}));

import { POST } from '@/app/api/productsManagement/duplicateList/route';
import db from '@/database/models';
import { duplicateListSchema } from '@/helpers/manageListValidation';

jest.mock('@/helpers/manageListValidation', () => ({
  duplicateListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/database/models', () => ({
  category: {
    count: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  },
  item: {
    bulkCreate: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => ({
    json: () => Promise.resolve(data),
    status: data.status || 200,
  })),
}));

jest.mock('next/server', () => {
  class MockNextRequest {
    url: string;
    method: string;
    body: string;
    nextUrl: {
      searchParams: {
        get: jest.Mock;
      };
    };

    constructor(url: string, init: { method: string; body?: string }) {
      this.url = url;
      this.method = init.method;
      this.body = init.body || '{}';
      this.nextUrl = {
        searchParams: {
          get: jest.fn().mockReturnValue(undefined),
        },
      };
    }

    json() {
      return Promise.resolve(JSON.parse(this.body));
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
  safeJsonResponse: jest.fn((data) => data), // Just return the plain object
}));

describe('POST /api/productsManagement/duplicateList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 for invalid request data', async () => {
    (duplicateListSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: {
        errors: [{ message: 'Invalid user_id' }],
      },
    });

    const { NextRequest } = require('next/server');
    const mockRequest = new NextRequest('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ invalid: 'data' }),
    });

    const response = await POST(mockRequest);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data).toEqual({
      error: 'Invalid request data',
      details: [{ message: 'Invalid user_id' }],
      status: 400,
    });
  });

  it('should return 400 when category name already exists', async () => {
    (duplicateListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { name: 'Test List', id: 1, user_id: 'user123' },
    });
    (db.category.count as jest.Mock).mockResolvedValueOnce(1); // category exists

    const { NextRequest } = require('next/server');
    const mockRequest = new NextRequest('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test List', id: 1, user_id: 'user123' }),
    });

    const response = await POST(mockRequest);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('Category with this name already exists.');
  });

  it('should handle unexpected errors', async () => {
    (duplicateListSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Unexpected');
    });

    const { NextRequest } = require('next/server');
    const mockRequest = new NextRequest('http://localhost', {
      method: 'POST',
      body: JSON.stringify({}),
    });

    const response = await POST(mockRequest);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});
