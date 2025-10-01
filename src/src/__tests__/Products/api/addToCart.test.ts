import { POST } from '@/app/api/productsManagement/addToCart/route';
import { addToCartSchema } from '@/helpers/manageListValidation';
import db from '@/database/models';
import sequelize from '@/database/connection';
import { NextRequest } from 'next/server';
import { Op } from 'sequelize';

// Mock all dependencies
jest.mock('@/helpers/manageListValidation', () => ({
  addToCartSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/database/models', () => ({
  item: {
    findOne: jest.fn(),
    create: jest.fn(),
    destroy: jest.fn(),
    count: jest.fn(),
    update: jest.fn(),
  },
  category: {
    findOne: jest.fn(),
    create: jest.fn(),
    destroy: jest.fn(),
  },
}));

jest.mock('@/database/connection', () => ({
  query: jest.fn(),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: (handler: any) => handler,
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

jest.mock('next/server', () => {
  class MockNextRequest {
    url: string;
    method: string;
    body: any;
    nextUrl: { searchParams: { get: jest.Mock } };

    constructor(url: string, init: { method: string; body?: string }) {
      this.url = url;
      this.method = init.method;
      this.body = init.body;
      this.nextUrl = { searchParams: { get: jest.fn().mockReturnValue(undefined) } };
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

// Mock environment variable
process.env.NEXT_PUBLIC_BANNER = 'test_banner';

describe('POST /api/productsManagement/addToCart', () => {
  const mockRequest = (body: any): NextRequest => ({
    json: jest.fn().mockResolvedValue(body),
    headers: new Headers({ 'Content-Type': 'application/json' }),
  } as unknown as NextRequest);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 for invalid request data', async () => {
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Validation failed' }] },
    });

    const req = mockRequest({});
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.error).toBe('Invalid request data');
  });

  it('should add new product to existing list', async () => {
    // 1. Mock successful validation
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        itemId: 'product_123',
        listType: 'Product',
        quantity: 1,
        user_id: 1,
        categoryId: 1
      },
    });
  
    // 2. Mock database responses
    const mockCategory = {
      id: 1,
      dataValues: { id: 1, name: 'Shopping List', user_id: 1 }
    };
    const mockItem = {
      id: 1,
      category_id: 1,
      item_id: 'product_123'
    };
  
    (db.category.findOne as jest.Mock).mockResolvedValue(mockCategory);
    (db.item.findOne as jest.Mock).mockResolvedValue(null);
    (db.item.create as jest.Mock).mockResolvedValue(mockItem);
    (db.item.count as jest.Mock).mockResolvedValue(5);
    // (sequelize.query as jest.Mock).mockResolvedValue([[], {}]);
  
    // 3. Mock NextResponse to return status properly
    const mockResponse = {
      json: () => Promise.resolve({
        message: 'items added successfully.',
        getItemData: null,
        resultData: mockItem,
        listName: 'Shopping List',
        category_id: 1,
        listInfo: mockCategory
      }),
      status: 200
    };
    // (NextResponse.json as jest.Mock).mockReturnValue(mockResponse);
  
    // 4. Create the request
    const req = mockRequest({
      itemId: 'product_123',
      listType: 'Product',
      quantity: 1,
      user_id: 1,
      categoryId: 1
    });
  
    // 5. Call the API
    const response = await POST(req);
    
    // 6. Verify the response
    expect(response.status).toBe(200); // Check HTTP status code
    const data = await response.json();
    expect(data.message).toBe('items added successfully.');
    expect(db.item.create).toHaveBeenCalledWith({
      category_id: 1,
      item_id: 'product_123',
      type: 'Product',
      quantity: 1,
      is_favourite: 0,
      meta: undefined,
      is_shopped: undefined
    });
  });

  it('should update existing product quantity', async () => {
    // 1. Mock successful validation
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        itemId: 'product_123',
        listType: 'Product',
        quantity: 2,
        user_id: 1,
        categoryId: 1
      },
    });
  
    // 2. Mock database responses
    const mockCategory = {
      id: 1,
      dataValues: { id: 1, name: 'Shopping List', user_id: 1 }
    };
    const mockItem = {
      id: 1,
      dataValues: { id: 1, quantity: 1 }
    };
  
    (db.category.findOne as jest.Mock).mockResolvedValue(mockCategory);
    (db.item.findOne as jest.Mock).mockResolvedValue(mockItem);
    (db.item.update as jest.Mock).mockResolvedValue([1]);
    // (sequelize.query as jest.Mock).mockResolvedValue([[], {}]);
  
    const req = mockRequest({
      itemId: 'product_123',
      listType: 'Product',
      quantity: 2,
      user_id: 1,
      categoryId: 1
    });
  
    // 5. Call the API
    const response = await POST(req);
    
    // 6. Verify the response
    expect(response.status).toBe(200); // Check HTTP status code
    const data = await response.json();
    expect(data.message).toBe('items added successfully.');
    expect(db.item.update).toHaveBeenCalledWith(
      { quantity: 2, meta: undefined },
      { where: { id: 1 } }
    );
  });

  it('should remove item when quantity is 0', async () => {
    // 1. Mock successful validation
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        itemId: 'product_123',
        listType: 'Product',
        quantity: 0,
        user_id: 1,
        categoryId: 1
      },
    });
  
    // 2. Mock database responses
    const mockCategory = {
      id: 1,
      dataValues: { id: 1, name: 'Shopping List', user_id: 1 }
    };
    const mockItem = {
      id: 1,
      dataValues: { id: 1, quantity: 1 }
    };
  
    (db.category.findOne as jest.Mock).mockResolvedValue(mockCategory);
    (db.item.findOne as jest.Mock).mockResolvedValue(mockItem);
    (db.item.destroy as jest.Mock).mockResolvedValue(1);
    (sequelize.query as jest.Mock).mockResolvedValue([[], {}]);
  
    // 3. Mock NextResponse to return status properly
    const mockResponse = {
      json: () => Promise.resolve({
        message: 'items removed from cart successfully.',
        getItemData: null,
        resultData: null,
        deletedId: 1,
        listName: 'Shopping List',
        category_id: 1,
        listInfo: mockCategory
      }),
      status: 200
    };
    // (NextResponse.json as jest.Mock).mockReturnValue(mockResponse);
  
    // 4. Create the request
    const req = mockRequest({
      itemId: 'product_123',
      listType: 'Product',
      quantity: 0,
      user_id: 1,
      categoryId: 1
    });
  
    // 5. Call the API
    const response = await POST(req);
    
    // 6. Verify the response
    expect(response.status).toBe(200); // Check HTTP status code
    const data = await response.json();
    expect(data.message).toBe('items removed from cart successfully.');
    expect(db.item.destroy).toHaveBeenCalledWith({
      where: { id: 1 }
    });
  });

  it('should enforce 100 product limit per list', async () => {
    // Mock validation
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        itemId: 'product_123',
        listType: 'Product',
        quantity: 1,
        user_id: 1,
        categoryId: 1
      },
    });

    // Mock database responses
    (db.category.findOne as jest.Mock).mockResolvedValue({
      id: 1,
      dataValues: { id: 1, name: 'Shopping List', user_id: 1 }
    });
    (db.item.count as jest.Mock).mockResolvedValue(100);

    const req = mockRequest({
      itemId: 'product_123',
      listType: 'Product',
      quantity: 1,
      user_id: 1,
      categoryId: 1
    });

    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('Maximum limit is 100 for a list.');
  });

  it('should enforce 20 custom items limit per list', async () => {
    // Mock validation
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        itemId: 'custom_123',
        listType: 'Custom',
        quantity: 1,
        user_id: 1,
        categoryId: 1,
        meta: JSON.stringify({ name: 'Custom Item' })
      },
    });

    // Mock database responses
    (db.category.findOne as jest.Mock).mockResolvedValue({
      id: 1,
      dataValues: { id: 1, name: 'Custom List', user_id: 1 }
    });
    (db.item.count as jest.Mock).mockResolvedValue(20);

    const req = mockRequest({
      itemId: 'custom_123',
      listType: 'Custom',
      quantity: 1,
      user_id: 1,
      categoryId: 1,
      meta: JSON.stringify({ name: 'Custom Item' })
    });

    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('Maximum limit is 20 for custom list.');
  });

  it('should prevent duplicate custom item names', async () => {
    // 1. Mock successful validation
    (addToCartSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: {
        itemId: 'custom_123',
        listType: 'Custom',
        quantity: 1,
        user_id: 1,
        categoryId: 1,
        meta: JSON.stringify({ name: 'Duplicate Item' })
      },
    });
  
    // 2. Mock database responses to simulate duplicate name
    (db.category.findOne as jest.Mock).mockResolvedValue({
      id: 1,
      dataValues: { id: 1, name: 'Custom List', user_id: 1 }
    });
    
    // Mock count to return below limit (so we test name conflict specifically)
    (db.item.count as jest.Mock).mockResolvedValue(5);
    
    // Mock findOne to return existing item with same name
    (db.item.findOne as jest.Mock).mockResolvedValue({
      id: 1,
      dataValues: { 
        id: 1, 
        meta: JSON.stringify({ name: 'Duplicate Item' }) 
      }
    });
  
    // 3. Create the request
    const req = mockRequest({
      itemId: 'custom_123',
      listType: 'Custom',
      quantity: 1,
      user_id: 1,
      categoryId: 1,
      meta: JSON.stringify({ name: 'Duplicate Item' })
    });
  
    // 4. Call the API
    const response = await POST(req);
    const data = await response.json();
  
    // 5. Verify the response
    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('Item name already exist.');
  });

  it('should handle unexpected errors', async () => {
    // Mock validation to throw error
    (addToCartSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Database error');
    });

    const req = mockRequest({
      itemId: 'product_123',
      listType: 'Product',
      quantity: 1,
      user_id: 1,
      categoryId: 1
    });

    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});