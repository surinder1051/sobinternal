import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { RecipeImage } from "@/utils/constant";
import Link from "@/components/Link";
import { AddFULLAEMURL } from "../../CommonFunctions";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const ProductList = ({ data }: any) => {
  return (
    <SiteContainer>
      <Box as="div" className="max-w-[1196px] mx-auto">
        <Box as="div">
          {/* <Text as="h3" className="text-3xl font-sans">
            Betty Buzz Recipe Inspiration
          </Text> */}
          {data.map((item: any, index: number) => (
            <Box
              as="div"
              key={index + "ww"}
              className={`productBlock flex flex-col lg:gap-6 gap-4 ${!item.productTitle ? "mt-6" : ""}`}
            >
              {item?.productHeading && (
                <Text as="h3" className="text-[22px] font-sans mt-6">
                  {item?.productHeading}
                </Text>
              )}
              {item?.productHeaderConetnt && (
                <Text className="xl text-body [&>p>a]:text-brandSecondary [&>p>a]:underline [&>p]:mb-2 [&>p>a:hover]:no-underline [&>h3]:text-lg [&>h3]:font-sans [&>h3]:font-bold [&>h3]:mb-3 [&>ul>li]:text-base"
                >{RenderHTML(AddFULLAEMURL(item?.productHeaderConetnt))}
                </Text>
              )}
              {item?.productTitle && (
                <Text as="h3" className="text-[22px] font-sans mt-6">
                  {item?.productTitle}
                </Text>
              )}
              <Box
                as="div"
                className={`h-full ${item.productImage && "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6"}`}
              >
                {item?.productImage && (
                  <Box
                    as="div"
                    className="col-span-1 md:col-span-1 lg:col-span-1 bg-grey100"
                  >
                    <ImageWrapper
                      className="h-full w-full"
                      src={RecipeImage + item?.productImage}
                      alt="product"
                      height={100}
                      width={200}
                    ></ImageWrapper>
                  </Box>
                )}
                {(item?.description || item?.viewProductUrl) && (
                  <Box
                    as="div"
                    className={` ${item?.productImage && "bg-grey100 col-span-2 md:col-span-2 lg:col-span-5 md:!p-8 !p-6"}  flex flex-col gap-4 justify-center`}
                  >
                    <Text
                      className="[&>p>a]:text-brandSecondary [&>p>a]:underline [&>p]:mb-2 [&>p>a:hover]:no-underline [&>h3]:text-lg [&>h3]:font-sans [&>h3]:font-bold [&>h3]:mb-3[&>ul>li]:!text-body"
                    >{RenderHTML(AddFULLAEMURL(item?.description))}</Text>
                    {item?.viewProductUrl && (
                      <Link href={item?.viewProductUrl}>
                        <Button
                          className=" !font-normal py-[10px] px-[24px] rounded-full inline-flex items-center text-[14px] h-10 border border-gray-300 max-w-max"
                          aria-label={item?.viewProductCta}
                          variant="primary"
                        >
                          {item?.viewProductCta}
                        </Button>
                      </Link>
                    )}
                  </Box>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default ProductList;
