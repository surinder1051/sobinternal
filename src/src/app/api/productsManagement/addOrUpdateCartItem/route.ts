import { NextRequest, NextResponse } from 'next/server';
import { 
  addOrUpdateCartItem
} from '../../../../controller/cart/cartController';
import { safeJsonResponse } from '@/utils/apiResponse';
import { withGigyaAuthToken } from '@/services/products/authMiddlewareHelper';
import { addOrUpdateCartItemSchema } from '@/helpers/manageListValidation';

export const POST = withGigyaAuthToken(async (req: NextRequest) => {

  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = addOrUpdateCartItemSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    let { user_id ,...payload} = body
    const { data, statusCode, error } = await addOrUpdateCartItem(payload);
    if (statusCode !== 201) {
      const details = 
      [{ message:error}];
      return NextResponse.json(
        safeJsonResponse(
        { details, status: statusCode },
        true)
      ); 
    }
    return NextResponse.json(safeJsonResponse(data, true));
  } catch (error) {
    const details = 
    [{ message: "Internal server error", error}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 500 },
      true)
    );
  }
});
