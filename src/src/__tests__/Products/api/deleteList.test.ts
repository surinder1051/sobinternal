jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler, // Just pass through
}));
import { POST } from '@/app/api/productsManagement/deleteList/route';
import { deleteListSchema } from '@/helpers/manageListValidation';
import db from '@/database/models';
import { NextResponse } from 'next/server';

// Mocks
jest.mock('@/helpers/manageListValidation', () => ({
  deleteListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/database/models', () => ({
  category: {
    findOne: jest.fn(),
    destroy: jest.fn(),
    update: jest.fn(),
    count: jest.fn(),
  },
  item: {
    destroy: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn((data) => data),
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

describe('POST /api/productsManagement/deleteList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 for invalid request data', async () => {
  (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
    success: false,
    error: { errors: [{ message: 'Invalid id' }] },
  });

  const { NextRequest } = require('next/server');

  const mockRequest = new NextRequest('http://localhost/api/productsManagement/deleteList', {
    method: 'POST',
    body: JSON.stringify({ invalid: 'data' }),
  });

  // 🛠️ This manually ensures `searchParams.get()` is available, no matter what
  (mockRequest as any).nextUrl = {
    searchParams: {
      get: jest.fn().mockReturnValue(undefined),
    },
  };

  const response = await POST(mockRequest as any);
  const data = await response.json();

  expect(data.status).toBe(400);
  expect(data).toEqual({
    error: 'Invalid request data',
    details: [{ message: 'Invalid id' }],
    status: 400,
  });
  });


  it('should successfully delete a category and update is_active', async () => {
    const categoryMock = { id: 1, user_id: 'user123' };
    const latestListMock = { id: 2 };

    (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { id: 1 },
    });

    (db.category.findOne as jest.Mock)
      .mockResolvedValueOnce(categoryMock) // for checkCategory
      .mockResolvedValueOnce(latestListMock); // for latestList

    (db.category.destroy as jest.Mock).mockResolvedValue(1);
    (db.item.destroy as jest.Mock).mockResolvedValue(1);
    (db.category.count as jest.Mock).mockResolvedValue(0);

    
    const req = new (require('next/server').NextRequest)(
      'http://localhost/api/productsManagement/deleteList',
      {
        method: 'POST',
        body: JSON.stringify({ id: 1 }),
      }
    );

    const response = await POST(req);
    const data = await response.json();

    expect(data).toEqual({
      message: 'Category deleted.',
      id: 1,
    });
    expect(data.status).toBeUndefined(); // Because success response doesn't set status explicitly
  });

  // it('should return 400 when no matching item is found', async () => {
  //   (deleteListSchema.safeParse as jest.Mock).mockReturnValue({
  //     success: true,
  //     data: { id: 1 },
  //   });
  
  //   // (db.item.findOne as jest.Mock).mockResolvedValue(null); // this is the actual call
  
  //   const req = new (require('next/server').NextRequest)(
  //     'http://localhost/api/productsManagement/deleteList',
  //     {
  //       method: 'POST',
  //       body: JSON.stringify({ id: 1 }),
  //     }
  //   );
  
  //   const response = await POST(req);
  //   const data = await response.json();
  
  //   expect(response.status).toBe(400);
  //   expect(data.details).toEqual([{ message: 'Invalid data.', id: 1 }]); //match the actual API response
  // });

  it('should return 400 on unexpected error', async () => {
    (deleteListSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Unexpected');
    });

    const req = new (require('next/server').NextRequest)(
      'http://localhost/api/productsManagement/deleteList',
      {
        method: 'POST',
        body: JSON.stringify({ id: 1 }),
      }
    );

    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});
