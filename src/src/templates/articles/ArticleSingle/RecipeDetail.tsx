import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import ArticleDetailCard from "../_components/ArticleDetailCard";
import { AddFULLAEMURL } from "../CommonFunctions";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface ArticleDetailProps {
  data?: any;
}

const RecipeListingArticle: React.FC<ArticleDetailProps> = ({ data }) => {
  return (
    <>
      {(data?.initialText || data?.recipeList) && (
        <Box
          as="div"
          className="article-detail mx-auto max-w-[1920px] lg:mb-12 mb-6"
        >
          <SiteContainer>
            <Box as="div" className="max-w-[1196px] mx-auto">
              <Box as="div" className={`flex flex-col lg:my-12 my-6 ${data?.initialText ? "lg:mb-6 mb-6" :""} `}>
                <Box
                  as="div"
                  className="text-base space-y-4 [&>ul>li>a]:text-brandSecondary [&>ul>li>a]:underline hover:[&>ul>li>a]:no-underline [&>h2]:text-2xl [&>h2]:font-sans [&>h2]:font-bold [&>h3]:font-bold [&>h3]:text-2xl [&>h3]:font-sans [&>p>a]:underline hover:[&>p>a]:no-underline [&>p>a]:text-brandSecondary [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline [&>table>tbody>tr>td>a]:text-brandSecondary [&>ul]:list-disc [&>ul]:ms-5 [&>ul]:space-y-1 [&>ul>li]:space-y-4 [&>ol]:list-decimal [&>ol]:ms-5 [&>ol]:space-y-4 [&>ol>li>h4]:mb-2 [&>ol>li>h4]:text-xl [&>ol>li>h4]:font-semibold [&>table]:border [&>table]:border-grey350 first:[&>table>tbody>tr>td]:font-medium first:[&>table>tbody>tr]:bg-grey100 [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-dashed [&>table>tbody>tr]:border-grey350 first:[&>table>tbody>tr]:border-0 [&>table>tbody>tr>td]:p-4  empty:[&>p]:hidden  [&>div>div>table>tbody>tr>td>a]:underline hover:[&>div>div>table>tbody>tr>td>a]:no-underline [&>div>div>table>tbody>tr>td>a]:text-brandSecondary  first:[&>div>div>table>tbody>tr>td]:font-medium first:[&>div>div>table>tbody>tr]:bg-grey100 [&>div>div>table>tbody>tr]:border-b [&>div>div>table>tbody>tr]:border-dashed [&>div>div>table>tbody>tr]:border-grey350 first:[&>div>div>table>tbody>tr]:border-0 [&>div>div>table>tbody>tr>td]:p-4"
                >{RenderHTML(AddFULLAEMURL(data?.initialText))}</Box>
              </Box>
              <Box as="div">
                {Array?.isArray(data?.recipeList) &&
                  data?.recipeList.length > 0 && (
                    <ArticleDetailCard data={data?.recipeList} />
                  )}
              </Box>
            </Box>
          </SiteContainer>
        </Box>
      )}
    </>
  );
};

export default RecipeListingArticle;
