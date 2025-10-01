import { fetchAemContent } from "@/services/aem";
import { toSlug } from "@/templates/readyForYou/CommonFunctions";
import ReadyForYouSingle from "@/templates/readyForYou/ReadyForYouSingle";
import { AEM_LAYOUT_PATH, AEM_DATA_PATH, webBaseUrl } from "@/utils/constant";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await fetchAemContent(AEM_DATA_PATH.READY_FOR_YOU);
  const Recipe = data?.data?.readyForYouModelList?.items;
  const { slug } = await params;
  const selecteRecipe = Array?.isArray(Recipe)
    ? Recipe.find((item: any) => toSlug(item?.title) == slug)
    : {};
  return {
    title: selecteRecipe?.metaTitle ?? "Ready for you",
    description: selecteRecipe?.metaDescription ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/ready-for-you/${slug}`,
    },
  };
}
const ReadyForYouSinglePage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const slug = (await params)?.slug;
  const data = await fetchAemContent(AEM_LAYOUT_PATH.READY_FOR_YOU_SINGLE);
  return <ReadyForYouSingle slug={slug ?? ""} data={data} />;
};

export default ReadyForYouSinglePage;
