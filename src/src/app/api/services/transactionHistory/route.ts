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

    const { startDate, endDate, enrollmentStatus } = await JSON.parse(
      decrypt(body.data)
    );
    const gigyaUID = checkFocus?.uid;
    // Link Account Operation
    const data = await fetch(
      `${process.env.MULESOFT_BASE_URL}${process.env.MULESOFT_MEMBER_TRANSACTION_HISTORY}`,
      {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${hasValidToken}`,
        },
        body: JSON.stringify({
          gigyaUID,
          startDate,
          endDate,
        }),
      }
    );

    const json = await data.json();
    logMulesoft({"UID": gigyaUID, "cardNumber": checkFocus?.cardNumber});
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
    } else {
      if (enrollmentStatus === "LP02") {
        json.pointsHistory = [];
      }
      // Return a successful JSON response
      return NextResponse.json({ status: true, data: json }, { status: 200 });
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
