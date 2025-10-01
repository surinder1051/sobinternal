import Wrapper from "@/templates/scene/Wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Scene | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Master Scene with our expert-backed overview. Gain clarity, practical guidance, and useful tips to deepen your understanding.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/scene`,
  },
};

export default async function Scene() {
  return <Wrapper />;
}
