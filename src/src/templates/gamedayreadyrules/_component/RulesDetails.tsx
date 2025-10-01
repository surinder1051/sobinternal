import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const productData = [
  {
    articleNumber: "24202",
    description: "JANES ENG STLE BATT FISH FILL 6X450G",
  },
  { articleNumber: "24195", description: "JANES BATTERED FISH BITES 6X450G" },
  { articleNumber: "24203", description: "JANES BEER BATTERED FISH FILLETS" },
  { articleNumber: "24205", description: "JANES PUB STYLE BRD FILLETS 6X450G" },
  {
    articleNumber: "24213",
    description: "JANES BEER BATT FISH BURGERS 6X450G",
  },
  {
    articleNumber: "24215",
    description: `JANES PUB STYLE FISH STICKS 6X480G`,
  },
  {
    articleNumber: "24216",
    description: `JANES BATTERED TEMPURA FISH 6X510G  `,
  },
  {
    articleNumber: "24214",
    description: `JANES POTATOE CRUNCH FILLETS  `,
  },
  {
    articleNumber: "12689",
    description: `Janes Pub Style Chicken Strips FC `,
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
                <th className="text-left w-auto xs:w-[40%] lg:w-[20%] md:w-[20%]">
                  Article Number
                </th>
                <th className="text-left w-auto xs:w-[60%] lg:w-[80%] md:w-[80%]">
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
