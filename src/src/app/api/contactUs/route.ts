import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const rURL = url.searchParams.get("url");

    // Check if the 'url' query parameter exists
    if (!rURL) {
      return NextResponse.json({
        success: false,
        error: "",
      });
    }

    const data = await makeRequest(rURL, "GET");
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(error);
  }
}

async function makeRequest(url: string, method: string) {
  try {
    const res = await fetch(`${url}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    });
    return {
      success: res.status === 200,
      error: "",
    };
  } catch (error) {
    return {
      success: false,
      error: error,
    };
  }
}
