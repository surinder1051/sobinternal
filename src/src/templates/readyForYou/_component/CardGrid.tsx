"use client";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { Card, CardHeader } from "@dxp-feed/ui/Card";
import React from "react";
import Link from "@/components/Link";
import { Text } from "@dxp-feed/ui";

// Define the type for product item
const toSlug = (str: string) => {
  return str
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
};

const CardGrid = ({ item }: any) => {
  return (
    <Link href={`/ready-for-you/${toSlug(item?.title ?? "")}`}>
      <Card className="relative pb-0 h-full">
        <Box
          as="div"
          className="relative bg-gray-200 min-h-[150px] overflow-hidden pt-[57%] md:pt-[58%] xl:pt-[53%]"
        >
          <ImageWrapper
            src={item?.featuredImage?._publishUrl ?? "/dummy_image.png"}
            alt={item?.featuredImageAlt}
            fill
            className="absolute top-0 left-0 object-cover"
          />
          <Box
            as="div"
            className="absolute bottom-2 right-3 flex gap-2 flex-col"
          >
            <Box
              as="div"
              className="rounded-full cursor-pointer bg-brandWhite"
            ></Box>
          </Box>
        </Box>
        <Box>
          <CardHeader className="border-none">
            <Text as="h2" className="text-xl font-bold font-sans text-brandBlack">
              {item?.title}
            </Text>
          </CardHeader>
        </Box>
      </Card>
    </Link>
  );
};

// Example usage

export default CardGrid;
