import { verifyFocus } from "@/helpers/apimVerification";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  // Check if the header exists and if it follows the 'Bearer <token>' format
  const checkFocus = await verifyFocus(req);
  if (checkFocus?.status !== true) {
    return NextResponse.json(checkFocus, { status: checkFocus?.code });
  }

  const secret = process.env.NEXT_ONE_TRUST_JWT?.replace(/\\n/g, '\n');
  if (!secret) {
    return NextResponse.json(
      { error: "JWT secret is missing" },
      {
        status: 500,
      }
    );
  }

  try {
    const token = jwt.sign(
      { name: checkFocus?.name, sub: checkFocus?.uid || "" },
      secret,
      {
        algorithm: "ES512",
      }
    );
    return NextResponse.json(
      { token },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.log(error, 'this is eror');
    return NextResponse.json(
      { error: "Failed to generate token" },
      {
        status: 500,
      }
    );
  }
}
