import { POST } from '@/app/api/productsManagement/addRecipesItems/route';
import { addAllRecipeItemsSchema } from '@/helpers/manageListValidation';
import db from '@/database/models';
import { NextRequest } from 'next/server';

// Mock dependencies
jest.mock('@/helpers/manageListValidation', () => ({
  addAllRecipeItemsSchema: {
    safeParse: jest.fn(),
  },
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

// Mock environment variable
process.env.NEXT_PUBLIC_BANNER = 'test_banner';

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

describe('POST /api/productsManagement/addAllRecipeItems', () => {
  const mockRequest = (body: any): NextRequest => ({
    json: jest.fn().mockResolvedValue(body),
    headers: new Headers({ 'Content-Type': 'application/json' }),
  } as unknown as NextRequest);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 for invalid request data', async () => {
    (addAllRecipeItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: false,
      error: { errors: [{ message: 'Validation failed' }] },
    });

    const req = mockRequest({});
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.error).toBe('Invalid request data');
  });

  it('should add items to existing category', async () => {
    const mockItems = [
      { item_id: 'prod_1', listType: 'Product', quantity: 2 },
      { item_id: 'prod_2', listType: 'Product', quantity: 1 }
    ];
  
    // 1. Mock successful validation
    (addAllRecipeItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { listArray: [{ category_id: 1, items: mockItems }] },
    });
  
    // 2. Mock database responses
    (db.category.count as jest.Mock).mockResolvedValue(1);
    (db.item.bulkCreate as jest.Mock).mockResolvedValue(mockItems);
  
    // 3. Mock NextResponse to properly handle status codes
    const mockResponse = {
      json: () => Promise.resolve({
        message: 'Items added successfully.',
        data: mockItems
      }),
      status: 200
    };
    // (NextResponse.json as jest.Mock).mockReturnValue(mockResponse);
  
    // 4. Create the request
    const req = mockRequest({
      listArray: [{
        category_id: 1,
        items: mockItems
      }]
    });
  
    // 5. Call the API
    const response = await POST(req);
    
    // 6. Verify the response
   
    const data = await response.json();
    // expect(data.status).toBe(200); // Check HTTP status code
    expect(data.message).toBe('Items added successfully.');
    expect(db.item.bulkCreate).toHaveBeenCalled();
  });

  it('should return 400 when category not found', async () => {
    (addAllRecipeItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { listArray: [{ category_id: 999, items: [] }] },
    });

    (db.category.count as jest.Mock).mockResolvedValue(0);

    const req = mockRequest({
      listArray: [{
        category_id: 999,
        items: []
      }]
    });

    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(400);
    expect(data.details[0].message).toBe('No record found.');
  });

  it('should create new category when none exists', async () => {
    const mockItems = [
      { item_id: 'prod_1', listType: 'Product', quantity: 2 }
    ];

    (addAllRecipeItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { 
        listArray: [{
          name: 'New List',
          user_id: 1,
          items: mockItems
        }] 
      },
    });

    (db.category.count as jest.Mock)
      .mockResolvedValueOnce(0) // For name check
      .mockResolvedValueOnce(0); // For active list check

    (db.category.create as jest.Mock).mockResolvedValue({ id: 2 });
    (db.item.bulkCreate as jest.Mock).mockResolvedValue(mockItems);

    const req = mockRequest({
      listArray: [{
        name: 'New List',
        user_id: 1,
        items: mockItems
      }]
    });

    const response = await POST(req);
    const data = await response.json();

    // expect(data.status).toBe(200);
    expect(data.message).toBe('Items added successfully.');
    expect(db.category.create).toHaveBeenCalled();
  });


  it('should handle empty listArray', async () => {
    (addAllRecipeItemsSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: { listArray: null },
    });

    const req = mockRequest({ listArray: null });
    const response = await POST(req);
    const data = await response.json();

    // expect(data.status).toBe(200);
    expect(data.message).toBe('No record found.');
  });

  it('should handle unexpected errors', async () => {
    (addAllRecipeItemsSchema.safeParse as jest.Mock).mockImplementation(() => {
      throw new Error('Database error');
    });

    const req = mockRequest({});
    const response = await POST(req);
    const data = await response.json();

    expect(data.status).toBe(500);
    expect(data.details[0].message).toBe('An unexpected error occurred.');
  });
});