import { Columns, Row, Text, Box } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { ICustomerCare } from "@/utils/types/contactUs";
import parse from "html-react-parser";

interface ContactUsCustomerCareProps {
  customercareData: ICustomerCare;
}
export default function ContactUsCustomerCare({
  customercareData,
}: ContactUsCustomerCareProps) {
  const cclist = customercareData?.cclist || [];

  return (
    <>
      <h2 className="font-sans text-2xl font-extrabold lgs:pt-8 pt-6">
        {customercareData?.title}
      </h2>
      <Row className="pt-8 lgs:pb-6">
        {cclist?.map((contact: any, index: number) => (
          <Columns
            key={index}
            className="col-3 lgs:w-1/4 md:w-1/2 w-full lgs:pb-0 pb-6"
          >
            <Box className="[&>p]:text-body [&>p>b]:font-sans [&_a]:break-all [&>p>b]:text-[14px] [&>p>b]:block [&>p>b]:pb-2 [&>p>b]:font-extrabold [&_a]:text-brandSecondary [&_a]:underline">
              {parse(contact?.description)}
            </Box>
          </Columns>
        ))}
      </Row>
    </>
  );
}
