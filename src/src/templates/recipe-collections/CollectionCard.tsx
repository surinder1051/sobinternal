import React from "react";
import Link from "@/components/Link";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const CollectionCard: React.FC<any> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-2 lgs:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.isArray(data) &&
        data.map((card: any) => (
          <Link
            key={card.id}
            href={
              card?.canonicalUrl
                ? "/collections" + card?.canonicalUrl.replace("/en/", "/")
                : "#"
            }
            className="shopproduct h-full px-0 4xs:pl-0 lg:pr-0 lg:pl-0"
            role="article"
            aria-labelledby={`article-title-${card.id}`}
          >
            <Box
              as="div"
              className="card rounded-tr-[12px] rounded-tl-[12px] overflow-hidden mt-0.5 mb-0 w-full h-full flex-col flex rounded-lg bg-white shadow-md"
            >
              <Box
                as="div"
                className="imagemid relative [&_img]sm:h-auto sm:h-auto [&_img]:lg:h-[200px] lg:h-[200px] [&_img]:xl:h-[158px] xl:h-[158px] overflow-hidden [&_img]:w-full [&_img]:object-cover flex items-center justify-center"
              >
                <ImageWrapper
                  src={card.featuredImage?._publishUrl}
                  width={342}
                  height={158}
                  className="mx-auto aspect-ratio lg:h-[170px] md:h-[200px] xs:h-[242px] 3xs:h-[200px] h-[150px]"
                  alt="Article Image"
                />
              </Box>
 
              <Box as="div" className="bottom p-4 gap-2">
                <Box className="flex flex-col justify-between">
                  <Box as="div" className="pb-2">
                    <Text
                      as="h4"
                      id={`article-title-${card.id}`}
                      className="text-red-600 text-xl font-bold font-sans mb-4 collectionCardHedaing"
                    >
                      <Text
                        as="span"
                        className="text-black font-sans line-clamp-2"
                      >
                        {card.title}
                      </Text>
                    </Text>
                    <Box
                      as="p"
                      className="line-clamp-2 text-body text-grey900"
                    >{RenderHTML(card?.description.html)}</Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Link>
        ))}
    </div>
  );
};
 
export default CollectionCard;
 
 
 