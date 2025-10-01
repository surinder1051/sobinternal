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
  const { logMulesoft } = createMulesoftLogger();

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
    // Link Account Operation
    const data = await fetch(
      `${process.env.MULESOFT_BASE_URL}${process.env.MULESOFT_MEMBER_HISTORY_LITE}`,
      {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${hasValidToken}`,
        },
        body: JSON.stringify({
          dollarFlag: true,
          memberUniqueId,
          storeName: "Global",
        }),
      }
    );

    const json = await data.json();
    console.log("Verify Response:", json);

    logMulesoft({"UID": memberUniqueId, "cardNumber": checkFocus?.cardNumber});
    return NextResponse.json(
      {
        data: json,
      },
      { status: 200 }
    );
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
