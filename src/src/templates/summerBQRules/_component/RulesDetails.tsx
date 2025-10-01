import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const productData = [
  {
    articleNumber: "43843",
    description: "SterlSil Bnls Blade Pot Roast 1X1KG",
  },
  { articleNumber: "25813", description: "SterlSil Bnls Blade Roast MapChip1X1KG" },
  { articleNumber: "25835", description: "SterlSil Bnls Blade Roast MapChipSC1X1KG" },
  { articleNumber: "285466", description: "FS SterlSil Blade Steak Bnls 1X1KG" },
  {
    articleNumber: "149698",
    description: "SterlSil Blade Steak Boneless 1X1KG",
  },
  {
    articleNumber: "884469",
    description: `CR SterSil Blade Roast Bnls 1X9KG
(Only available in the Western regions of Canada)`,
  },
  {
    articleNumber: "870186",
    description: `FS CR SterSil Blade Steak Bnls 1X5KG
(Only available in the Western regions of Canada) `,
  },
  {
    articleNumber: "884471",
    description: `CR SterSil Blade Steak Bnls 1X4KG
(Only available in the Western regions of Canada)  `,
  },
  {
    articleNumber: "733299",
    description: `SterlSil Top Blade Roast 1X1KG `,
  },
  {
    articleNumber: "733308",
    description: `S/C SterlSil Top Blade Roast 1X1KG`,
  },
];

const RulesDetails = () => {
  return (
    <SiteContainer className="pb-12">
      <Box as="div" className="w-full">
        <Box
          as="div"
          className="[&>table>tbody>tr:nth-child(even)>td]:!bg-gray-100 
   
            [&>table>tbody]:!border-0  [&>table>tbody]:border-b 
             [&>table>thead>tr]:!border-b-[2px]
            &>table>tbody>tr:first-child>td]:!border-b-[3px]
            [&>table>tbody]:border-[--neutral200] 
             odd:[&>table>tbody>tr]:!bg-[--gray] [&>table]:w-full [&>table]:border-none
              [&>table] [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline
              [&>table>tbody>tr>td>a]:text-green [&>table]:border [&>table]:border-neutral200 
               [&>table>tbody>tr]:border-neutral200
               [&>table>tbody>tr>td]:text-body first:[&>table>tbody>tr]:border-0 
               [&>table>tbody>tr>td]:py-4 [&>table>thead>tr>th]:text-body 
                [&>table>thead>tr>th]:p-4 [&>table>thead>tr>th]:bg-gray-100   
                [&>table>thead>tr]:border-b-brandSecondary [&>table>tbody>tr>td]:px-[14px] overflow-x-scroll"
        >
          <table className="min-w-[400px] sm:min-w-[500px]">
          <thead>
                <tr>
                  <th className="text-left w-auto xs:w-[40%]  lg:w-[14.1%] md:w-[20%] min-w-[203px]">
                    Article Number
                  </th>
                  <th className="text-left w-auto xs:w-[60%] lg:w-[85.9%] md:w-[80%]">
                    Participating Product Description and Size
                  </th>
                </tr>
              </thead>
            <tbody>
              {productData.map((item, index) => (
                <tr key={index}>
                  <td>{item.articleNumber}</td>
                  <td>
                    {item.description.split("\n").map((line, idx) => (
                      <React.Fragment key={idx}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default RulesDetails;
