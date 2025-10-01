import { fetchAemContent } from "@/services/aem";
import ManageListDetails from "@/templates/manageList/ManageListDetails";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
// import { Metadata } from "next";
// export const metadata: Metadata = {
//     title: "Shopping List",
//     description: "View & Edit Your Grocery Shopping List | Sobeys",
// };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<any> {
  const slug = (await params)?.slug;
  const slugToTitle = (slug: string): string => {
    return decodeURIComponent(slug)
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };
  // const title = slugToTitle(slug?.split("_")[0]);

  return {
    title: `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
    description: `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/shoppping-list/`,
    },
  };
}
export default async function ManageListPage() {
 const shoppingAemData = await fetchAemContent(AEM_LAYOUT_PATH.SHOPPING_DETAIL);
 const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.SHOPPING_LIST);
  return (
    <div>
      <ManageListDetails shoppingAemData={shoppingAemData} disclaimerData={disclaimerData} />
    </div>
  );
}
