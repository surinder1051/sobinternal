import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";

const SterlingSilverDescription = ({ props }: any) => {
  return (
    <SiteContainer>
      <Box as="div">
        <Box
          as="div"
          className="space-y-6  [&>ul>li>span]:absolute [&>ul>li>div>p]:mt-[5px]  [&>ul>li>div]:ml-[10px] [&>ul>li>span]:left-0 [&>ul>li>span]:top-1 [&>ul>li>span]:bg-grey150 [&>ul>li>span]:rounded-full [&>ul>li>span]:w-8
      [&>ul>li>span]:h-8 [&>ul>li>span]:flex [&>ul>li>span]:items-center   [&>ul>li>span]:justify-center  [&>ul>li>span]:font-normal [&>ul>li>span]:text-brandBlack [&>ul>li]:relative [&>ul>li]:mb-6 [&>ul>li]:flex [&>ul>li]:flex-col [&>ul>li]:gap-[5px] [&>ul>li]:pl-10 [&>ul>li>div>h3]:text-xl [&>ul>li>div>h3]:font-extrabold [&>ul>li>div>h3]:font-sans
      [&>ul>li>p]:ml-2  [&>ul>li>div>p]:text-body [&>p]:text-body  [&>ul>li>div>p>a]:text-brandSecondary  [&>ul>li>div>p>a]:font-bold  [&>ul>li>div>p>a:hover]:no-underline  [&>ul>li>div>p>a]:underline last:[&>p]:text-base"
        >{RenderHTML(props?.text)}</Box>
      </Box>
    </SiteContainer>
  );
};

export default SterlingSilverDescription;
