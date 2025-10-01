import { verifyFocus, verifyGigyaToken } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { safeJsonResponse } from "@/utils/apiResponse";
import { NextRequest, NextResponse } from "next/server";

type Handler<T = any> = (
    req: NextRequest,
    ...args: any[]
  ) => Promise<NextResponse<T>> | NextResponse<T>;

export const withGigyaAuthToken =  (
  handler: any
) => async (req: NextRequest) => {

  try {
   
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401 ) {
      return NextResponse.json({
        message: "Unauthorized, Missing or invalid Authorization token.",
        status: 401,
      });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({
        message: "Your session has expired. Please log in again to continue.",
        status: 439
      });
    }
   let encryptedData =  await req.json().catch(() => ({}));
   let body = decryptObject(encryptedData) ;


  const modifiedReq = new NextRequest(req, {
        body: JSON.stringify({
          ...body,
          user_id: isVerified.uid
           
        }),
        headers: req.headers  // Preserve headers
      });

    return handler(modifiedReq)
  
  } catch (error: any) {
        const details = 
        [{ message: "An unexpected error occurred.", error}];
        return NextResponse.json(
        safeJsonResponse(
        { details, status: 400 },
        true)
        )
    }
};