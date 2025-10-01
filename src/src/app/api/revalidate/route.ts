import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(request: Request) {
  try {
    const contentLength = request.headers.get("content-length");
    if (!contentLength || parseInt(contentLength) === 0) {
      return NextResponse.json(
        { error: "Missing revalidate tag" },
        { status: 400 }
      );
    }

    const requestBody = await request.json();
    const { tag, path, nestedRoute } = requestBody;

    if (tag) {
      revalidateTag(tag);
      return NextResponse.json(
        { message: "Cache cleared & tag revalidated!" },
        { status: 200 }
      );
    } else if (path) {
      revalidatePath(
        path,
        nestedRoute && nestedRoute === "true" ? "layout" : "page"
      );
      return NextResponse.json(
        { message: "Cache cleared & path revalidated!" },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: "Missing revalidate attributes" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Failed to revalidate:", error);
    return NextResponse.json(
      { error: "Failed to revalidate: " + error },
      { status: 500 }
    );
  }
}
