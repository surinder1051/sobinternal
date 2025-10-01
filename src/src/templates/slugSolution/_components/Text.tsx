import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const Text = ({ props }: any) => {
  return (
    <Box as="div" className="pt-3 pb-3 lg:pt-6 lg:pb-6">
      <SiteContainer className="w-full">
        <Box
          as="div"
          className="flex gap-5 flex-col [&>table>tbody>tr:nth-child(2n)]:bg-[--grey100]
            [&>table]:overflow-x-scroll [&>table]:max-w-full [&>table]:inline-block sm:[&>table]:inline-table
            [&>table]:w-full
             [&>table>tbody]:!border-0 
             [&>table>thead>tr]:!border-b-[3px]
              [&>table>tbody]:border-[--neutral200] 
            [&>table]:border-none
              [&>table] [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline
              [&>table>tbody>tr>td>a]:text-green [&>table]:border [&>table]:border-neutral200 
               [&>table>tbody>tr]:border-neutral200
               [&>table>tbody>tr>td]:text-body first:[&>table>tbody>tr]:border-0 
                [&>table>tbody>tr>td]:py-4 [&>table>thead>tr>th]:text-body  [&>table>thead>tr>th]:text-left
                [&>table>thead>tr>th]:py-4 [&>table>thead>tr>th]:bg-[--grey100]  [&>table>thead>tr>th]:px-5
                [&>table>thead>tr]:border-b-brandSecondary [&>table>tbody>tr>td]:px-5  [&>.rulesSubConetnt]:text-base [&>.rulesSubConetnt]:mb-[10px] [&>.rulesSubConetnt]:max-w-[370px] [&>.rulesSubConetnt]:mx-auto [&>p]:font-normal  [&>ul>li]:text-body [&>ul>li]:list-outside [&>ul>li]:ml-4 [&>ul>li]:pl-1 [&>ul>li]:list-disc [&>p]:text-body [&>p>a]:text-brandSecondary [&>p>a]:underline  [&>p>a:hover]:no-underline [&>h1]:text-3xl  [&>h1]:font-sans [&>h1]:font-extrabold [&>h2]:text-brandBlack [&>h2]:text-xl  3xs:[&>h2]:text-2xl  md:[&>h2]:text-3xl [&>h2]:font-sans [&>h2]:font-extrabold xs:[&>.rule-mid-heading]:text-2xl [&>.rule-mid-heading]:text-lg [&>.rule-mid-heading]:break-words"
        >
          {RenderHTML(props?.text)}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default Text;
