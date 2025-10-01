import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { shoppedListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {

  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = shoppedListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { itemId } = parsedBody.data;
    let getListData = await db.item.findOne({
        where: {
          id: itemId,
        },
      });
      if (getListData) {
        const resultData = await db.item.update(
          { is_shopped: getListData.is_shopped === 1 ? 0 : 1 },
          {
            where: {
              id: itemId,
            },
          }
        );

        getListData= await db.item.findOne({
          where: {
            id: itemId,
          },
        });

        return NextResponse.json(safeJsonResponse({
          message: "items updated successfully.",
          getListData,
          resultData,
        }, true));
      } else {
        const details = [{ message: "No list updated."}];
        return NextResponse.json(
          safeJsonResponse(
          { details, status: 400 },
          true)
        );
      }  
  } catch (error) {
    const details = 
    [{ message: "An unexpected error occurred."}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    );
  }
})
