import { z } from "zod";

export const contestFormData = z.object({
  Email: z.string().min(1, "Email is required").email("Invalid email"),
  contest_id: z.string({ required_error: "Contest id is required" }),
});
