import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import ArticleFaq from "./_component/ArticleFaq";
import HeroTiles from "./_component/HeroTiles";
import { AddFULLAEMURL } from "../CommonFunctions";
import { removeEmptyElements } from "@/utils/cleanHTML";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface HowToDetailProps {
  data: string | any;
}

const HowToDetail: React.FC<HowToDetailProps> = ({ data }) => {
  const htmlContent = AddFULLAEMURL(data?.initialText || "");
  const cleanedHTML = removeEmptyElements(htmlContent);
  return (
    <Box as="div" className="how-to-panel mx-auto max-w-[1920px] lg:mb-12 mb-6">
      <SiteContainer>
        <Box
          as="div"
          className="max-w-[1196px] mx-auto lg:overflow-x-auto overflow-x-hidden"
        >
          <Box as="div" className="flex flex-col">
            {cleanedHTML && (
              <Box
                as="div"
                className={`space-y-4 text-base [&>h6]:font-bold [&>ul>li>a]:text-brandSecondary [&>ul>li>a]:underline hover:[&>ul>li>a]:no-underline [&>ul>li>ul]:space-y-2 [&>ul>li>ul>li>a]:text-brandSecondary [&>ul>li>ul>li>a]:underline hover:[&>ul>li>ul>li>a]:no-underline [&>h2]:text-2xl [&>h2]:font-sans [&>h2]:font-bold [&>h3]:font-bold [&>h3]:text-xl [&>h3]:font-sans [&>p>a]:underline hover:[&>p>a]:no-underline [&>p>a]:text-brandSecondary [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline [&>table>tbody>tr>td>a]:text-brandSecondary [&>ul]:list-disc [&>ul]:ms-5 [&>ul]:space-y-1 [&>ul>li]:space-y-4 [&>ol]:list-decimal [&>ol]:ms-5 [&>ol]:space-y-4 [&>ol>li>h4]:mb-2 [&>ol>li>h4]:text-xl [&>ol>li>h4]:font-semibold [&>table]:border [&>table]:border-grey350 first:[&>table>tbody>tr>td]:font-medium first:[&>table>tbody>tr]:bg-[--grey100] [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-dashed [&>table>tbody>tr]:border-grey350 first:[&>table>tbody>tr]:border-0 [&>table>tbody>tr>td]:p-4  empty:[&>p]:hidden [&>table]:flex [&>table]:overflow-scroll [&>p>a]:wrap-break-word [&>p>a]:break-words$ [&>ul>li>table>tbody>tr]:mb-2  [&>ul>li>table>tbody>tr]:flex   [&>ul>li>table>tbody>tr]:gap-3  [&>ul>li>table]:my-6   [&>ul>li>table>tbody>tr>td]:w-1/2   [&>ul>li>table>tbody>tr>td]:min-w-60 [&>h4]:font-sans [&>h4]:font-bold [&>ol>li]:marker:font-sans [&>ul>li>table]:bg-gray [&>ul>li>table]:flex [&>ul>li>table]:p-4 [&>ul>li>table]:overflow-y-scroll [&>ol>li>a]:!text-brandSecondary [&>ol>li>a]:underline [&>ol>li>a:hover]:no-underline   ${data?.initialText ? "mt-6 lg:mt-12" : "mt-4"}`}
              >{RenderHTML(cleanedHTML)}</Box>
            )}
            {Array.isArray(data?.heroTiles) &&
              data?.heroTilesArticle?.length > 0 && (
                <Box
                  as="div"
                  className={`${
                    !data?.bottomDescription &&
                    !data?.description &&
                    !data?.articleInitialText
                      ? "mt-4"
                      : ""
                  }`}
                >
                  <HeroTiles tiles={data.heroTiles} />
                </Box>
              )}

            <ArticleFaq></ArticleFaq>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default HowToDetail;
