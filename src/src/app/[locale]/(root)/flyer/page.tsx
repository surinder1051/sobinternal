import FlyerMain from "@/templates/flyer";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, FLYER_CONSTANTS } from "@/utils/constant";

// export async function generateMetadata(): Promise<Metadata> {
//   const data = await fetchAemContent(AEM_LAYOUT_PATH.FLYERS_PAGE, FLYER_CONSTANTS?.tag);
//   return {
//     title: data?.brandSlug ? data?.brandSlug : FLYER_CONSTANTS?.metaData?.title,
//     description: data?.description ? data?.description : FLYER_CONSTANTS?.metaData?.description,
//     alternates: {
//       canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${FLYER_CONSTANTS?.tag}`,
//     },
  
//   };
// }

export const metadata: Metadata = {
  title: `Find Flyer Offers & Weekly Deals | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Our online flyers are our way of giving you the deals you want each week while giving back to our environment, too. Save by beating the paper trail.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/flyer`,
  },
};

export default async function Flyer() {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FLYERS_PAGE, FLYER_CONSTANTS?.tag);

  return <FlyerMain aemData={data} />;
}
