import { NextRequest, NextResponse } from "next/server";
import CreateToken from "../createToken";
import { verifyFocus } from "@/helpers/apimVerification";
import { createMulesoftLogger } from "@/utils/newRelicMulesoft";

export async function POST(req: NextRequest) {
  // Check if the header exists and if it follows the 'Bearer <token>' format
  const checkFocus = await verifyFocus(req);
  if (checkFocus?.status !== true) {
    return NextResponse.json(checkFocus, { status: checkFocus?.code });
  }
  const { logMulesoft, logMulesoftError } = createMulesoftLogger();

  try {
    /**
     * Create Token
     */
    const getToken = await CreateToken();

    if (getToken && !getToken.access_token) {
      return NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    }
    const hasValidToken = getToken?.access_token;

    const memberUniqueId = checkFocus?.uid;
    // Resend Code Operation
    const data = await fetch(
      `${process.env.MULESOFT_BASE_URL}${process.env.MULESOFT_RESEND_CODE}`,
      {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${hasValidToken}`,
        },
        body: JSON.stringify({
          memberUniqueId,
        }),
      }
    );

    const json = await data.json();
    logMulesoft({"UID": memberUniqueId, "cardNumber": checkFocus?.cardNumber});
    if (json?.error?.details[0].code) {
      logMulesoftError(json);
      return NextResponse.json(
        {
          status: false,
          message: json?.error?.details[0].message,
          code: json?.error?.details[0].code,
        },
        { status: 401 }
      );
    } else if (json?.message) {
      // Return a successful JSON response
      return NextResponse.json(
        { status: true, message: json?.message },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { status: false, message: "Error Occurred for memberResendCode data" },
        { status: 401 }
      );
    }
  } catch (error) {
    // Log the error for debugging
    console.error("Error occurred during the request:", error);

    // Return an error response with a 500 status code
    return NextResponse.json(
      { status: false, message: "Internal Server Error" },
      { status: 200 }
    );
  }
}
