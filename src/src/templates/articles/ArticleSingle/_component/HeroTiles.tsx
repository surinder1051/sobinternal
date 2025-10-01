import React from "react";
import ImageWrapper from "@/components/ImageWrapper";
import { RecipeImage } from "@/utils/constant";
import { Box, Text } from "@dxp-feed/ui";
import { AddFULLAEMURL } from "../../CommonFunctions";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const HeroTiles = ({ tiles }: any) => {
  return (
    <>
      {tiles?.map((item: any, index: number) => (
        <React.Fragment key={index + "ww"}>
          {item?.heroHeading && (
            <Text as="h2" className="text-2xl font-sans mt-3">
              {item?.heroHeading}
            </Text>
          )}
          {item?.heroHeaderConetnt && (
            <Box
              className="mt-6 text-base [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mb-4 [&>h3]:font-sans space-y-4  [&>div>a]:break-words [&>a]:break-words [&>p>a]:text-brandSecondary [&>p>a]:underline [&>p>a:hover]:no-underline [&>div>a]:underline [&>div>a:hover]:no-underline [&>div>a]:text-brandSecondary [&>div>p>span>a]:underline [&>div>p>span>a:hover]:no-underline"
            >{RenderHTML(AddFULLAEMURL(item?.heroHeaderConetnt))}</Box>
          )}
          {item?.imagePosition == "bottom" || item?.imagePosition == "top" ? (
            <ImageTopBottom item={item} index={index} />
          ) : item?.imagePosition == "middle" ? <ImageMiddle item={item} index={index} /> : (
            <ImageLeftRight item={item} index={index} />
          )}
          {item?.bottomDescription && (
            <Box
              as="div"
              className={`${!item?.bottomDescription && "mb-6 lg:mb-12"} blockQuote p-6 md:p-8 bg-grey100 border-l-4 block border-brandSecondary md:pl-8 pl-6  [&>div>table>tbody>tr>td>a]:underline  [&>div>a]:break-words [&>a]:break-words hover:[&>div>table>tbody>tr>td>a]:no-underline [&>div>table>tbody>tr>td>a]:text-brandSecondary [&>ul]:list-disc [&>ul]:ms-5 [&>ul]:space-y-1 [&>ul>li]:space-y-4 [&>ol]:list-decimal [&>ol]:ms-5 [&>ol]:space-y-4 [&>ol>li>h4]:mb-2 [&>ol>li>h4]:text-xl [&>ol>li>h4]:font-bold [&>table]:border [&>table]:border-grey350 first:[&>div>table>tbody>tr>td]:font-medium first:[&>div>table>tbody>tr]:bg-grey100 [&>div>table>tbody>tr]:border-b [&>div>table>tbody>tr]:border-dashed [&>div>table>tbody>tr]:border-grey350 first:[&>div>table>tbody>tr]:border-0 [&>div>table>tbody>tr>td]:p-4 [&>div>table>tbody>tr>th]:text-left [&>div>table>tbody>tr>th]:pl-4  [&>div>table>tbody>tr>th]:pb-3  [&>div>div>hr]:!mt-4`}
            >
              <Box
                as="div"
                className="text-base [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mb-4 [&>h3]:font-sans space-y-4 [&>div>a]:break-words [&>a]:break-words [&>p>a]:text-brandSecondary [&>p>a]:underline [&>p>a:hover]:no-underline [&>div>a]:underline [&>div>a:hover]:no-underline [&>div>a]:text-brandSecondary [&>div>p>span>a]:underline [&>div>p>span>a:hover]:no-underline"
              >{RenderHTML(AddFULLAEMURL(item?.bottomDescription))}</Box>
            </Box>
          )}
          {item?.heroBottomContent && (
            <Box
              as="div"
              className={`${!item?.heroBottomContent && "mb-6 lg:mb-12"} blockQuote pt-6 block [&>div>table>tbody>tr>td>a]:underline  [&>div>a]:break-words [&>a]:break-words hover:[&>div>table>tbody>tr>td>a]:no-underline [&>div>table>tbody>tr>td>a]:text-brandSecondary [&>ul]:list-disc [&>ul]:ms-5 [&>ul]:space-y-1 [&>ul>li]:space-y-4 [&>ol]:list-decimal [&>ol]:ms-5 [&>ol]:space-y-4 [&>ol>li>h4]:mb-2 [&>ol>li>h4]:text-xl [&>ol>li>h4]:font-bold [&>table]:border [&>table]:border-grey350 first:[&>div>table>tbody>tr>td]:font-medium first:[&>div>table>tbody>tr]:bg-grey100 [&>div>table>tbody>tr]:border-b [&>div>table>tbody>tr]:border-dashed [&>div>table>tbody>tr]:border-grey350 first:[&>div>table>tbody>tr]:border-0 [&>div>table>tbody>tr>td]:p-4 [&>div>table>tbody>tr>th]:text-left [&>div>table>tbody>tr>th]:pl-4  [&>div>table>tbody>tr>th]:pb-3  [&>div>div>hr]:!mt-4`}
            >
              <Box
                as="div"
                className="text-base [&>ol>li]:mb-2 [&>ol>li]:list-decimal [&>h3]:mb-4  [&>h3]:font-bold [&>h3]:text-xl  [&>h3]:font-sans  [&>h2]:font-bold [&>h2]:text-2xl  [&>h2]:font-sans  [&>h4]:font-bold [&>h4]:text-lg  [&>h4]:font-sans space-y-4  [&>div>a]:break-words [&>a]:break-words [&>p>a]:text-brandSecondary [&>p>a]:underline [&>p>a:hover]:no-underline [&>div>a]:underline [&>div>a:hover]:no-underline [&>div>a]:text-brandSecondary [&>div>p>span>a]:underline [&>div>p>span>a:hover]:no-underline"
              >{RenderHTML(AddFULLAEMURL(item?.heroBottomContent))}</Box>
            </Box>
          )}
        </React.Fragment>
      ))}
    </>
  );
};

const ImageTopBottom = ({ item, index }: any) => {
  return (
    <>
      {(item?.description || item.imagePath || item?.herotitle) && (
        <Box
          as="div"
          className={`blockQuote [&>div>a]:break-words [&>a]:break-words flex flex-col ${item.imagePosition == "bottom" && "flex-col-reverse"}`}
          key={index + "ww"}
        >
          <Box as="div" className={"relative"}>
            {item.imagePath &&
              (!item?.imagePath.includes("http") ? (
                <ImageWrapper
                  src={RecipeImage + item.imagePath}
                  alt={item?.imagePath}
                  fill
                  className={`object-cover !relative ${item?.description ? "mt-6" : "mt-0"} !w-full !max-w-full`}
                />
              ) : (
                <iframe
                  src={item?.imagePath}
                  title={item?.imagePath}
                  className="w-full h-full mt-6 xl:min-h-[400px] md:min-h-[270px] sm:min-h-[200px] min-h-[150px]"
                ></iframe>
              ))}
          </Box>
          <Box as="div" className={`h-full`}>
            <Box
              as="div"
              className={`lg:col-span-5 md:col-span-2 col-span-1  ${item?.herotitle ? "lg:mt-4 mt-3" : "mt-6"} ${index % 2 == 0 && " md:order-1"}`}
            >
              {item?.herotitle && (
                <Text
                  as="h2"
                  className={`text-2xl font-bold font-sans ${!item?.description && !item.imagePath ? "mt-1" : "mb-4 "}`}
                >
                  {item?.herotitle}
                </Text>
              )}
              <Box
                as="div"
                className="[&>h3]:text-[20px] [&>h2]:text-[24px] [&_.list-space>li]:mb-4  [&>div>div>div>div>div>div>ul>li>a]:text-brandSecondary  [&>div>div>div>div>div>div>ul>li>a:hover]:no-underline
            [&>div>div>div>div>div>div>ul>li>a]:underline [&>div>div>div>ul>li>a]:text-brandSecondary  [&>div>div>div>ul>li>a]:underline   [&>div>div>div>ul>li>a:hover]:no-underline  [&>h3]:font-bold [&>h3]:mb-4 [&>h3]:font-sans space-y-4 [&>div]:space-y-4 [&>div>p]:!break-keep [&>ul]:list-outside [&>ul]:pl-5 [&>ul>li]:list-disc [&>ul>li>a]:text-brandSecondary [&>ul>li>a]:underline [&>ul>li>a:hover]:no-underline [&>div>a]:text-brandSecondary  [&>p>a]:text-brandSecondary  [&>p>a]:underline  [&>p>a:hover]:no-underline   [&>div>a]:underline  [&>div>a:hover]:no-underline [&>ol]:list-[number] [&>ol]:ml-6 [&>a]:text-brandSecondary [&>a]:underline [&>a:hover]:no-underline [&>ol>ul]:list-outside [&>ol>ul]:pl-5 [&>ol>ul>li]:list-disc [&>ol>ul>li]:mb-2 [&>ol>ul]:mt-3 [&>div>ul]:pl-4"
              >{RenderHTML(AddFULLAEMURL(item?.description))}</Box>
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

const ImageLeftRight = ({ item, index }: any) => {
  return (
    <Box as="div" className="blockQuote mt-6" key={index + "ww"}>
      <Box
        as="div"
        className={`h-full grid lg:grid-cols-3 grid-cols-1 border-grey350 border ${item.imagePosition !== "left" && " grid-flow-dense"}`}
      >
        <Box
          as="div"
          className={`bg-[#ddd] items-center justify-center flex lg:col-span-1 col-span-1 md:min-h-[270px] min-h-[200px] lg:min-h-0 relative ${item.imagePosition !== "left" && " lg:order-2"}`}
        >
          {item.imagePath &&
            (!item?.imagePath.includes("http") ? (
              <ImageWrapper
                src={RecipeImage + item.imagePath}
                alt={item?.imagePath}
                fill
                className="object-cover"
              />
            ) : (
              <iframe
                src={item?.imagePath}
                title={item?.imagePath}
                className="w-full"
              ></iframe>
            ))}
        </Box>
        <Box
          as="div"
          className={`md:!p-8 !p-6 bg-grey100 lg:col-span-2  col-span-1 ${index % 2 == 0 && " md:order-1"}`}
        >
          {item?.herotitle && (
            <Text as="h3" className="text-xl font-bold mb-4 font-sans">
              {item?.herotitle}
            </Text>
          )}
          <Box
            as="div"
            className="[&>h3]:text-xl [&>ul>li>span>a]:text-brandSecondary  [&>ul>li>span>a]:underline [&>ul>li>span>a:hover]:no-underline [&>h3]:font-bold [&>h3]:mb-4 [&>h3]:font-sans space-y-4 [&>a]:text-brandSecondary [&>a]:underline [&>a:hover]:no-underline  [&>p>a]:text-brandSecondary [&>p>a]:underline 
            [&>p>a:hover]:no-underline 
            [&>div]:space-y-4 [&>ul]:list-outside [&>ol]:list-inside [&>ul]:pl-4 [&>ul>li]:list-disc [&>ul>li>a]:text-brandSecondary [&>ul>li>a]:underline [&>ul>li>a:hover]:no-underline "
          >{RenderHTML(AddFULLAEMURL(item?.description))}</Box>
        </Box>
      </Box>
    </Box>
  );
};

const ImageMiddle = ({ item, index }: any) => {
  return (
    <Box as="div" className="flex flex-col  gap-4 lg:gap-6">
      <Text
        as="h2"
        className="!text-xl md:!text-2xl uppercase font-bold  font-sans mt-6 lg:mt-8"
      >
        {item?.herotitle}
      </Text>
      {item.imagePath &&
        (!item?.imagePath.includes("http") ? (
          <ImageWrapper
            src={RecipeImage + item.imagePath}
            alt={item?.imagePath}
            width={1920}
            height={440}
            className="w-full"
          />
        ) : (
          <iframe
            src={item?.imagePath}
            title={item?.imagePath}
            className="w-full"
          ></iframe>
        ))}
      <Box
        as="div"
        className="[&>ul]:list-disc [&>ul]:ms-3  [&>ol]:ms-3 [&>ul]:space-y-1 [&>ol]:space-y-4 marker:[&>ol>li]:text-body [&>h3]:text-xl  space-y-4 [&>h3]:font-bold [&>h3]:font-sans md:[&>h3]:text-2xl [&>p>a]:text-brandSecondary [&>p]:text-body [&>p>a]:underline [&>p>a:hover]:no-underline"
      >

        {RenderHTML(AddFULLAEMURL(item?.description))}

      </Box>
    </Box>
  );
};

export default HeroTiles;
