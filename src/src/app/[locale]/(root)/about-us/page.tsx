import type { Metadata } from "next";
import NotFound from "@/app/not-found";

export const metadata: Metadata = {
  title: `Page not found | Sobeys Inc.`,
  description: "Sorry, the page you’re looking for doesn’t exist.",
};
export default function Page() {
  return NotFound();
}
