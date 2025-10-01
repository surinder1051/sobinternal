import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const cardData = [
  {
    id: "card-1",
    image: "/gift-card/card1.png",
    imageAlt: "Gift Card 1",
    heading: "Made in Canada:",
    description: `<p>Made in Canada" means at least 51 per cent of production costs are from Canada, and any imported ingredients must be listed on the label.</p>`,
  },
  {
    id: "card-2",
    image: "/gift-card/card2.png",
    imageAlt: "Gift Card 2",
    heading: "Product of Canada:",
    description: `<p>When you see "Product of Canada" on a label, it means at least 98 per cent of production, including ingredients, processing, and labour, comes from Canada..</p>`,
  },
];

const ProudlyCards = () => {
  return (
    <Box as="div" className="mt-8">
      <SiteContainer>
        <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cardData.map((card) => (
            <Box
              key={card.id}
              className="card rounded-xl rounded-t-xl [&>div]:h-full relative"
            >
              <Box as="div" className="p-8 flex flex-col">
                {card.heading && (
                  <Text
                    as="h2"
                    className="font-bold text-2xl font-sans xl:max-w-full md:max-w-[290px] max-w-full mb-4"
                  >
                    {card.heading}
                  </Text>
                )}

                {card.description && (
                  <Box
                    as="div"
                    className="[&>p>br]:hidden [&>p]:text-body [&>p]:text-brandBlack [&>p]:!py-0 lg:[&>p]:py-4"
                  >
                    {RenderHTML(card.description)}
                  </Box>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default ProudlyCards;
