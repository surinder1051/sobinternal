import React from "react";
import Favourite from "@/templates/favourites";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: `Top Grocery Picks This Week | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `View your personalized ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} favourites. Shop featured items, discover weekly specials, and make grocery planning easier than ever.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/favourites`,
  },
};

const Favourites = async () => {
  return <Favourite />;
};

export default Favourites;
