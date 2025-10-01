"use client";

import Link from "@/components/Link";
import { Columns, Row, Select, Text, Box } from "@dxp-feed/ui";
import ContactUsForm from "@/templates/contactUs/_components/ContactUsForm";
import { transformIssueList } from "../contactUsFunction";
import { ICompanyContactForm } from "@/utils/types/contactUs";

interface IcontactformDataProps {
  handleChange: (value: string) => void;
  handleOptionScene: (value: string) => void;
  contactformData: ICompanyContactForm;
  scene: any;
  optionScene: any;
  success: boolean;
}
export default function ContactForm({
  scene,
  success,
  handleChange,
  handleOptionScene,
  optionScene,
  contactformData,
}: IcontactformDataProps) {
  const isssueTypeList = transformIssueList(contactformData?.issuelist);
  const subIssueTypeList = transformIssueList(contactformData?.subissuelist);
  return (
    <>
      <Box as="div">
        {success ? (
          <Text as="p" className="text-body bg-primary100  py-[10px] px-5 mb-8">
            {`Your comment / inquiry was successfully submitted. Thank you!`}
          </Text>
        ) : null}

        <Row>
          <Columns className="col-6 md:w-1/2 w-full 2md:mb-0 mb-4 md:!pr-2">
            <label
              htmlFor="issueType"
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelIssueType}
            </label>
            <Select
              id="issueType"
              options={isssueTypeList}
              onChange={handleChange}
              className="[&_button]:text-base [&_button]:h-14 [&_button]:text-brandBlack [&_button]:pl-4 [&_button]:font-light  [&_button]:border-[1px] [&_button]:border-solid [&_button]:border-grey350 [&_ul>li]:h-14 [&_ul]:max-h-[340px] [&_ul]:overflow-scroll"
              defaultLabel={contactformData?.issuetypetitle}
              checked
              selectAriaLabel={contactformData?.issuetypetitle}
            />
          </Columns>
          {scene === "Scene" && (
            <Columns className="col-6 md:w-1/2 w-full md:!pl-2">
              <label
                htmlFor="subissueType"
                className="block text-body text-brandBlack mb-2"
              >
                {contactformData?.labelSubIssueType}
              </label>
              <Select
                id="subissueType"
                options={subIssueTypeList}
                className="[&_button]:text-base [&_button]:h-14 [&_button]:text-brandBlack [&_button]:pl-4 [&_button]:font-light  [&_button]:border-[1px] [&_button]:border-solid [&_button]:border-grey350 [&_ul>li]:h-14 [&_ul]:max-h-[340px] [&_ul]:overflow-scroll"
                onChange={handleOptionScene}
                defaultLabel={contactformData?.subissuetypetitle}
                checked
              />
            </Columns>
          )}
        </Row>

        {(() => {
          if (scene === "Scene") {
            if (
              ["Reason Not Listed", "De-linking Card"].includes(optionScene)
            ) {
              return (
                <ContactUsForm
                  handleChange={handleChange}
                  scene={scene}
                  optionScene={optionScene}
                  contactformData={contactformData}
                />
              );
            } else if (optionScene !== "") {
              return (
                <Row className="2md:mt-8 mt-6">
                  <Columns className="col-12">
                    <Box className="bg-[#CCE8F4] py-[14px] px-4 md:flex justify-between items-center rounded-[4px]  text-body text-brandBlack">
                      <Text as="p" className="md:mb-0 mb-[10px]">
                        {contactformData?.sceneplussupport}
                      </Text>
                      <Link
                        href={contactformData?.contactscenetitlelink}
                        target="_blank"
                        className="text-[#28495E] underline underline-offset-2 hover:no-underline font-bold md:block flex justify-end"
                      >
                        {contactformData?.contactscenetitle}
                      </Link>
                    </Box>
                  </Columns>
                </Row>
              );
            } else {
              return "";
            }
          } else if (scene !== "" && scene !== "Scene") {
            return (
              <ContactUsForm
                handleChange={handleChange}
                scene={scene}
                optionScene={optionScene}
                contactformData={contactformData}
              />
            );
          } else {
            return "";
          }
        })()}
      </Box>
    </>
  );
}
