"use client";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import ProductList from "./_component/ProductList";
import { AddFULLAEMURL } from "../CommonFunctions";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface ArticleDetailProps {
  data: any;
}

const ProductListingArticle: React.FC<ArticleDetailProps> = ({ data }) => {
  return (
    <>{(data?.productList || data?.initialText) && <Box
      as="div"
      className="article-detail mx-auto max-w-[1920px] lg:mb-12 mb-6"
    >
      <SiteContainer>
        <Box as="div" className="max-w-[1196px] mx-auto">
          <Box as="div" className={`flex flex-col md:gap-8 gap-6 ${!data?.initialText ? "md:mb-4" : ""}`}>
            {data?.initialText && <Box as="div" className="flex flex-col xl:mt-12 mt-6 gap-4">
              <Text
                as="div"
                className="font-normal text-base [&>p:last-child]:pb-0 [&>p]:pb-3 [&>ul>li>a]:text-brandSecondary [&>ul>li>a]:underline [&>ul>li>a:hover]:no-underline [&>h2]:font-sans [&>h2]:text-2xl [&>h2]:my-3 [&>h2]:font-extrabold empty:[&>p]:hidden [&>p>a]:text-brandSecondary [&>p>a]:underline [&>p>a:hover]:no-underline [&>p>b>a]:text-brandSecondary [&>p>b>a]:underline [&>p>b>a]:mt-3 [&>p>b>a]:inline-block [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline [&>table>tbody>tr>td>a]:text-brandSecondary [&>p>b]:inline-block [&>p>b]:mb-2 [&>table]:border [&>table]:border-grey350 first:[&>table>tbody>tr>td]:font-medium first:[&>table>tbody>tr]:bg-[--grey100] [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-dashed [&>table>tbody>tr]:border-grey350 first:[&>table>tbody>tr]:border-0 [&>table>tbody>tr>td]:p-4  [&>h3]:font-sans [&>h3]:text-xl [&>h3]:my-3 [&>h3]:font-extrabold [&>ul]:mb-3 [&>ul>li]:mb-3  [&>ul>li]:list-outside  [&>ul>li]:ml-3  [&>ul>li]:list-disc  [&>p>a>b]:!text-xl [&>p>b>a]:!text-xl [&>p>b>a:hover]:no-underline  [&>p>a>b:hover]:no-underline [&>p>b>a]:font-sans [&>p>a>b]:font-sans" 
              >{RenderHTML(AddFULLAEMURL(data?.initialText))}</Text>
            </Box>}
            
          </Box>
        </Box>
      </SiteContainer>
      {/* <Box
        as="div"
        className="productsPnel mx-auto px-6 2xl:max-w-[1196px] xl:max-w-[1180px]  max-w-[1110px] !pl-6 !pr-0  2md:!px-[48px]  2lg:!px-[0]"
      >
        <FeaturedProducts/>
      </Box> */}
      {Array.isArray(data?.productList) && data?.productList.length > 0 && (
        <ProductList data={data?.productList} />
      )}
    </Box>}</>
  );
};

export default ProductListingArticle;
