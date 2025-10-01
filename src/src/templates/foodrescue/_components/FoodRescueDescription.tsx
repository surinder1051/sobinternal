"use client";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const FoodRescueDes = ({ props }: any) => {
  return (
    <SiteContainer>
      <Box as="div">
        <Box
          as="div"
          className="flex items-center justify-center text-center flex-col lg:py-12 py-6 gap-4
            [&>*:nth-child(2)]:max-w-full sm:[&>*:nth-child(2)]:max-w-[750px] m-auto"
        >{RenderHTML(props?.text )}</Box>
      </Box>
    </SiteContainer>
  );
};

export default FoodRescueDes;
