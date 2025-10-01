import { fetchAemContent } from "@/services/aem";
import ReadyForYou from "@/templates/readyForYou";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { Metadata } from "next";

// export async function generateMetadata(): Promise<Metadata> {
//   const data = await fetchAemContent(AEM_LAYOUT_PATH.READY_FOR_YOU);
//   return {
//     title: data?.brandSlug ?? "Ready for you",
//     description: data?.description ?? "description",
//     alternates: {
//       canonical: `${webBaseUrl}/ready-for-you`,
//     },
//   };
// }

export const metadata: Metadata = {
  title: `Ready for You Freshly Prepared | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Learn about our ready for you prepared foods, as well as their specific cooking instructions so you can enjoy guilt-free convenience when you’re short on time.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/ready-for-you`,
  },
};


export default function Stores() {
  return <ReadyForYou />;
}
