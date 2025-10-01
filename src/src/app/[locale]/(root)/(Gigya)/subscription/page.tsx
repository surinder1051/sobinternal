import Wrapper from "@/templates/gigya/Subscription";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Subscription - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Subscribe to ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} for exclusive deals`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/subscription`,
  },
};

export default function Subscription() {
  return <Wrapper />;
}
