import Wrapper from "@/templates/gigya/MyProfile";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `My Profile - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Everything you need to know about My Profile - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc., explained simply. Get expert insights, practical examples, and useful applications.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/my-profile`,
  },
};

export default function MyProfile() {
  return <Wrapper />;
}
