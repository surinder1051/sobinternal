"use client";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { dataLayerArticleToRecipe } from "@/helpers/dataLayer";
import { decodeHTMLEntities, RenderHTML } from "@/helpers/ServerFuncytions";
import { RecipeImage } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { Text } from "@dxp-feed/ui/Text";

const ArticleDetailCard = ({ data }: any) => {

  return (
    <Box as="div" className="flex flex-col gap-8">
      {data.map((recipe: any, index: number) => (
        <Box key={index + 1} as="div" className="flex flex-col gap-6">
          <Text as="h2" className="text-2xl text-brandBlack font-sans">
            <Text as="span">{index + 1}.</Text>{" "}
            {decodeHTMLEntities(recipe?.title)}
          </Text>
          {recipe.image && (
            <ImageWrapper
              src={RecipeImage + recipe.image}
              alt={recipe.title}
              width={1920}
              height={500}
              className="h-[200px] sm:h-[340px] lg:h-[408px] object-cover object-center"
            />
          )}
          <Text as="p" className="text-body">
            {RenderHTML(recipe?.description)}
          </Text>

          {recipe?.slug && (
            <Button
              variant="primary"
              className="font-normal !text-body px-[24px] max-w-max"
              aria-label="View Recipe"
            >
              <Link
                href={"/recipes/" + recipe?.slug}
                target="_blank"
                aria-label="Learn More"
                className="font-normal !no-underline !text-body px-[24px] max-w-max  !text-brandWhite hover:!text-brandSecondary focus:!text-brandSecondary"
                onClick={() => {
                  dataLayerArticleToRecipe({
                    event: "cta_click",
                    click_text: recipe?.title,
                    click_url: window.location.href,
                    page_title: document.title,
                    pageName: "Articles",
                  });
                }}
              >
                {"View Recipe"}
              </Link>
            </Button>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default ArticleDetailCard;
