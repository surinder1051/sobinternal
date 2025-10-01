import Wrapper from "@/templates/gigya/ChangePassword";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Change Password - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Master Change Password - ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc. with our expert-backed overview. Gain clarity, practical guidance, and useful tips to deepen your understanding.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/change-password`,
  },
};

export default function ChangePassword() {
  return <Wrapper />;
}
