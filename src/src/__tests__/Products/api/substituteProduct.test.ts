import { POST } from '@/app/api/productsManagement/substituteProduct/route';
import db from '@/database/models';
import { substituteListSchema } from '@/helpers/manageListValidation';
import { safeJsonResponse } from '@/utils/apiResponse';

jest.mock('@/database/models', () => ({
  category: {
    findOne: jest.fn(),
  },
  item: {
    findOne: jest.fn(),
    update: jest.fn(),
  },
}));

jest.mock("@/helpers/manageListValidation", () => ({
  substituteListSchema: {
    safeParse: jest.fn(),
  },
}));

jest.mock('@/utils/apiResponse', () => ({
  safeJsonResponse: jest.fn().mockImplementation((data) => ({
    ...data,
    json: () => Promise.resolve(data),
  })),
}));

jest.mock('@/services/products/authMiddlewareHelper', () => ({
  withGigyaAuthToken: jest.fn((handler) => handler),
}));

jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, init) => ({
      ...data,
      status: init?.status || 200,
      json: () => Promise.resolve(data),
    })),
  },
}));

describe('POST /api/replaceProduct', () => {
  const mockReq = {
    json: jest.fn(),
  } as any;

  const mockBody = {
    categoryId: 1,
    user_id: "user-1",
    substituteListData: [
      {
        currentProductID: "abc_123_xyz",
        substituteProductID: "xyz_456_def",
      },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_BANNER = "test-banner";

    (substituteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: mockBody,
    });

    mockReq.json.mockResolvedValue(mockBody);
    (db.category.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (db.item.findOne as jest.Mock).mockResolvedValue({ item_id: "abc_123" });
    (db.item.update as jest.Mock).mockResolvedValue([1]);

    // Reset safeJsonResponse mock implementation
    (safeJsonResponse as jest.Mock).mockImplementation((data) => ({
      ...data,
      json: () => Promise.resolve(data),
    }));
  });

  it("should replace product successfully", async () => {
    const response = await POST(mockReq);

    expect(db.category.findOne).toHaveBeenCalledWith({
      where: {
        id: 1,
        user_id: "user-1",
        banner: "A",
      },
    });

    expect(db.item.findOne).toHaveBeenCalledWith({
      where: {
        category_id: 1,
        item_id: "abc_123",
        type: "Product",
      },
    });

    expect(db.item.update).toHaveBeenCalledWith(
      {
        item_id: "xyz_456",
        meta: "",
      },
      {
        where: {
          category_id: 1,
          item_id: "abc_123",
          type: "Product",
        },
      }
    );

    expect(response.status).toBe(200);
    expect(safeJsonResponse).toHaveBeenCalledWith(
      { message: 'Products replaced successfully.',updatedProducts:mockBody.substituteListData, },
      true
    );
  });

  it('should handle product replacement with array of substitutes', async () => {
    const mockArrayBody = {
      categoryId: 1,
      user_id: "user-1",
      substituteListData: [
        {
          currentProductID: 'abc_123_xyz',
          substituteProductID: ['xyz_456_def', 'def_789_ghi'],
        },
      ],
    };

    mockReq.json.mockResolvedValue(mockArrayBody);
    (substituteListSchema.safeParse as jest.Mock).mockReturnValue({
      success: true,
      data: mockArrayBody,
    });

    const response = await POST(mockReq);

    expect(response.status).toBe(200);
  });

  it('should return 404 if category not found', async () => {
    (db.category.findOne as jest.Mock).mockResolvedValue(null);

    const response = await POST(mockReq);
    const json = await response.json();

    expect(response.status).toBe(404);
    expect(json.message).toBe('Category not found or is inactive.');
  });

  it('should return 500 on unexpected error', async () => {
    // Mock the request to throw an error
    mockReq.json.mockRejectedValue(new Error('Unexpected error'));
  
    // Ensure safeJsonResponse is properly mocked for error cases
    (safeJsonResponse as jest.Mock).mockImplementation((data) => ({
      ...data,
      status: data.status || 500,
      json: () => Promise.resolve(data),
    }));
  
    const response = await POST(mockReq);
    const json = await response.json();
  
    expect(json.details[0].message).toContain('An unexpected error occurred.');
    expect(safeJsonResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 500,
        details: expect.arrayContaining([
          expect.objectContaining({
            message: expect.any(String),
          }),
        ]),
      }),
      true
    );
  });
});