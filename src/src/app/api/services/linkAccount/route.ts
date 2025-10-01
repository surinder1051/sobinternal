import { NextRequest, NextResponse } from "next/server";
import CreateToken from "../createToken";
import { verifyFocus } from "@/helpers/apimVerification";
import { CARD_STATUS_MAPPING } from "@/utils/constant";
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

    const cardNumber = checkFocus.cardNumber;
    const memberUniqueId = checkFocus?.uid;
    // Link Account Operation
    const data = await fetch(
      `${process.env.MULESOFT_BASE_URL}${process.env.MULESOFT_LINK_ACCOUNT}`,
      {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${hasValidToken}`,
        },
        body: JSON.stringify({
          cardNumber,
          memberUniqueId,
        }),
      }
    );

    const json = await data.json();
    console.log("Verify Response:", json);

    logMulesoft({"UID": memberUniqueId, "cardNumber": cardNumber});
    if (json?.error?.details[0]?.code) {
      logMulesoftError(json);
      return NextResponse.json(
        {
          status: false,
          message: json?.error?.details[0]?.message,
          code: json?.error?.details[0]?.code,
        },
        { status: 200 }
      );
    } else if (json?.message) {
      // Return a successful JSON response
      return NextResponse.json(
        { status: true, message: json?.message },
        { status: 200 }
      );
    } else if (json?.enrollmentStatusCode) {
      return NextResponse.json(
        {
          status: false,
          message: "Please check your Scene+ card number.",
          responseCode:
            CARD_STATUS_MAPPING[
              json?.enrollmentStatusCode as keyof typeof CARD_STATUS_MAPPING
            ],
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { status: false, "message ": "Error Occurred for memberInquire data" },
        { status: 200 }
      );
    }
  } catch (error) {
    // Log the error for debugging
    console.error("Error occurred during the request:", error);

    // Return an error response with a 500 status code
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 200 }
    );
  }
}
