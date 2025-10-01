import Wrapper from "@/templates/gigya/PreferencesCentre";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Preference Center - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Get started with Preference Center - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc. and unlock helpful tips, actionable advice, and best practices to enhance your expertise quickly.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/preferences-centre`,
  },
};

export default function PreferencesCentre() {
  return <Wrapper />;
}
