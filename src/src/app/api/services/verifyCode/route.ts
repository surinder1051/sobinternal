import { NextRequest, NextResponse } from "next/server";
import CreateToken from "../createToken";
import { decrypt } from "@/utils/encrypt";
import { verifyFocus } from "@/helpers/apimVerification";
import { createMulesoftLogger } from "@/utils/newRelicMulesoft";

export async function POST(req: NextRequest) {
  const body = await req.json();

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

    const { accountVerificationCode } = await JSON.parse(decrypt(body.data));
    const memberUniqueId = checkFocus?.uid;
    // Link Account Operation
    const data = await fetch(
      `${process.env.MULESOFT_BASE_URL}${process.env.MULESOFT_VERIFICATION_CODE}`,
      {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${hasValidToken}`,
        },
        body: JSON.stringify({
          accountVerificationCode,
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
          message: json?.error?.details[0]?.message,
          code: json?.error?.details[0]?.code,
        },
        { status: 200 }
      );
    } else if (json) {
      // Return a successful JSON response
      return NextResponse.json(
        {
          status: true,
          message: "You have successfully verified your account!",
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { status: false, message: "Error Occurred for memberVerifyCode data" },
        { status: 200 }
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
