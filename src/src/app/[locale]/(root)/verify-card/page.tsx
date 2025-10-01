import Wrapper from "@/templates/gigya/Sceneplus/verifyCardPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Verify Card | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Understand Verify Card with clear guidance and essential insights. Ideal for learners seeking practical tips and simplified learning.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/verify-card`,
  },
};

export default async function Page() {
  return <Wrapper />;
}
