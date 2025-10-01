import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import MyRecipeLists from "@/templates/recipes/MyRecipeLists";
import { WEB_META_TITLE, webBaseUrl } from "@/utils/constant";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: `Save and Organize Your Favourite Sobeys Recipes | ${WEB_META_TITLE}`,
  description: "Create and manage your personalized Sobeys recipe lists. Save your favourite meals, plan ahead, and access curated dishes anytime with ease.",
  alternates: {
    canonical: `${webBaseUrl}/recipes/my-recipe-lists`,
  },
};
const MyRecipeListPage = async () => {
  const aemServerData = await getMessage();
  return <MyRecipeLists aemServerData={aemServerData} />;
};

export default MyRecipeListPage;
