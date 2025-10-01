"use client";
import {
  BreadcrumbProvider,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@dxp-feed/ui/Breadcrumb";
import { SiteContainer } from "@/components/Container";
import { Columns } from "@dxp-feed/ui/Columns";
import { Row } from "@dxp-feed/ui/Row";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Card } from "@dxp-feed/ui/Card";
import ContactForm from "./_components/contactForm";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
} from "@/utils/hooks/reactUseCustomHooks";
import { getContactFormData } from "@/utils/redux/contactForm/actions";
import parse from "html-react-parser";
import { ContactInfo as formType } from "@/utils/types/aem";
import PageContainer from "@/components/Common/PageContainer";
import ContactUsMap from "@/components/contactUsMap";
import Loader from "@/components/Loader";

export default function EntertainmentContactUs() {
  interface ContactInfo {
    region?: string;
    phone?: string;
    email?: string;
    timings?: string;
    id?: any;
  }
  const {
    ContactForm: formData,
    HeaderDescription,
    itemOrder,
  } = useAppSelector((state) => state?.contactFormSlice);
  const dispatch = useAppDispatch();
  useEffect(() => {
    void dispatch(getContactFormData());
  }, [dispatch]);
  return (
    <>
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            <BreadcrumbProvider separator="/">
              <Breadcrumb className="py-4 w-full">
                <BreadcrumbList className="[&_li:>span]:underline [&_li:last-child>a]:font-bold [&_li:last-child>a]:no-underline">
                  <BreadcrumbItem>
                    <BreadcrumbLink href={"/"}>Home</BreadcrumbLink>
                    <BreadcrumbSeparator />
                    <BreadcrumbLink href={"/entertaining"}>
                      Entertaining
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <Text as="span" className="font-bold">
                      Contact Us
                    </Text>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </BreadcrumbProvider>
          </Columns>
        </Row>
      </SiteContainer>
      <SiteContainer className="pt-4 lg:pb-4 md:pb-[2px] lg:mb-8">
        <Box
          as="div"
          className="w-full h-auto [&>h2]:font-sans [&>h1]:text-3xl [&>h1]:font-extrabold [&>h1]:text-brandBlack 
        [&>h2]:text-3xl [&>h2]:font-extrabold [&>h2]:text-brandBlack
        [&>p]:text-base [&>p]:font-normal [&>p]:text-brandBlack [&>p]:sm:max-w-[700px] [&>p]:max-w-[350px] [&>p:first-of-type]:pt-4 [&>p:first-of-type]:pb-6 
        [&_a]:text-brandSecondary [&_a]:underline"
        >
          {!HeaderDescription?.length ? (
            <Box as="div" className="min-h-screen">
              <Loader className="flex absolute left-0 top-[50%] -translate-y-[50%] right-0 items-center w-full justify-center" />
            </Box>
          ) : (
            typeof HeaderDescription === "string" && parse(HeaderDescription)
          )}
        </Box>

        <Row className="pt-6">
          <Columns className="col-12">
            <Text
              as="h2"
              className="font-sans text-2xl font-extrabold text-brandBlack mb-4"
            >
              {formData?.formtitle}
            </Text>
          </Columns>
          <PageContainer layout={itemOrder} componentMap={ContactUsMap} />
        </Row>
      </SiteContainer>
    </>
  );
}