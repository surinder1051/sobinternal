import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { Box, Card, Columns } from "@dxp-feed/ui";
import React from "react";
import parse from "html-react-parser";
import { Text } from "@dxp-feed/ui/Text";
import { ContactInfo as formType } from "@/utils/types/aem";
const SobeysCare = () => {
  const { SobeysCustomerCare } = useAppSelector(
    (state) => state?.contactFormSlice
  );
  return (
    <Columns className="col-xl-4 col-lg-5 col-12 lg:py-0 py-6">
      <Card className="grid grid-row-1 bg-brandWhite p-6 !shadow-cardShadow  lg:max-w-[440px] ml-auto">
        <Text
          as="h2"
          className="font-sans text-2xl font-extrabold text-brandBlack mb-4"
        >
          {!SobeysCustomerCare?.title ||
          SobeysCustomerCare?.title?.length === 0 ? (
            <Box
              as="div"
              className="h-8 bg-gray-300 rounded animate-pulse w-2/3"
            ></Box>
          ) : (
            <>{SobeysCustomerCare?.title}</>
          )}
        </Text>

        <Box as="div" className="flex flex-col bg-brandWhite">
          {!SobeysCustomerCare?.cclist ||
          SobeysCustomerCare?.cclist.length === 0 ? (
            <Box as="div" className="space-y-3">
              <Box as="div">
                <Box
                  as="div"
                  className="h-7 mb-3 bg-gray-300 rounded animate-pulse w-1/2"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-3/4"
                ></Box>
              </Box>

              <hr className="!border-[#c4c4c4] mt-2" />

              <Box as="div">
                <Box
                  as="div"
                  className="h-7 mb-3 bg-gray-300 rounded animate-pulse w-1/2"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-3/4"
                ></Box>
              </Box>

              <hr className="!border-[#c4c4c4] mt-2" />

              <Box as="div">
                <Box
                  as="div"
                  className="h-7 mb-3 bg-gray-300 rounded animate-pulse w-1/2"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-3/4"
                ></Box>
              </Box>

              <hr className="!border-[#c4c4c4]" />

              <Box as="div">
                <Box
                  as="div"
                  className="h-7 mb-3 bg-gray-300 rounded animate-pulse w-1/2"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-full"
                ></Box>
                <Box
                  as="div"
                  className="h-3 mb-2 bg-gray-300 rounded animate-pulse w-3/4"
                ></Box>
              </Box>
            </Box>
          ) : (
            SobeysCustomerCare?.cclist?.map((contact: formType, index) => (
              <Box
                key={"info" + index}
                as="div"
                className={`${index !== SobeysCustomerCare.cclist.length - 1 ? "pb-4 border-b !border-[#c4c4c4] mb-4" : ""} text-body
                    font-normal
                    text-brandBlack
                    [&>h4]:font-bold [&>h4]:mb-2
                    [&>p]:font-normal [&>p]:text-brandBlack
                    [&_a]:text-brandSecondary [&_a]:underline`}
              >
                {parse(contact?.description)}
              </Box>
            ))
          )}
        </Box>
      </Card>
    </Columns>
  );
};

export default SobeysCare;
