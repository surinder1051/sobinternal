import { ZodSchema, ZodError } from "zod";
import { NextResponse, NextRequest } from "next/server";

/**
 * Usage Guide:
 *
 * This middleware function `withServerApiValidation` ensures that the request body
 * is validated against a specified Zod schema before processing the API request.
 *
 * Implementation Steps:
 * 1. Define your API route inside `src/api/<path>/route.ts`.
 * 2. Wrap your `POST` route handler with `withServerApiValidation(schema, handler)`.
 * 3. The function will automatically validate `req.body` against the provided schema.
 * 4. If validation passes, execution proceeds with the validated data.
 * 5. If validation fails, the middleware returns a 400 response with error details.
 *
 * Example Usage:
 * ```typescript
 * import { withServerApiValidation } from "@/lib/validation";
 * import { userSchema } from "@/lib/validation/schemas";
 * import { NextResponse } from "next/server";
 *
 * export const POST = withServerApiValidation(userSchema, async (req) => {
 *   // `req.body` is already validated and parsed
 *   const user = await req.json();
 *   return NextResponse.json({ user });
 * });
 * ```
 */
export const withServerApiValidation =
  (schema: ZodSchema, handler: (req: NextRequest) => Promise<NextResponse>) =>
  async (req: NextRequest) => {
    try {
      if (req.method === "POST") {
        const body = await req.json();
        await schema.parse(body); // Validate with Zod
      }
      return handler(req);
    } catch (error) {
      if (error instanceof ZodError) {
        return NextResponse.json({ error: error.errors }, { status: 400 });
      }
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  };

  export const serverApiValidation =
  (schema: ZodSchema, handler: (body: any) => Promise<NextResponse>) =>
  async (body: any) => {
    try {
      const validateData = body.data || body;
      await schema.parseAsync(validateData);
      return handler(validateData);
    } catch (error) {
      if (error instanceof ZodError) {
        return NextResponse.json({ error: error.errors }, { status: 400 });
      }
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  };