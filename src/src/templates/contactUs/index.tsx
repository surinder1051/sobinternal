"use client";

import BreadcrumbWrapper from "@/components/Breadcrumb";
import { SiteContainer } from "@/components/Container";
import { Box, Columns, Row } from "@dxp-feed/ui";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { useSearchParams, useRouter } from "next/navigation";
import ContactUsText from "@/templates/contactUs/_components/ContactUsText";
import ContactUsCustomerCare from "@/templates/contactUs/_components/ContactUsCustomerCare";
import ContactUsBanner from "@/templates/contactUs/_components/ContactUsBanner";
import ContactForm from "@/templates/contactUs/_components/ContactForm";
import Loader from "@/components/Loader";

export default function Wrapper({ formAttributes }: any) {
  const [scene, setScene] = useState("");
  const [optionScene, setOptionScene] = useState("");
  const [success, SetSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const breadcrumb = [
    { text: "Home", href: "/", ariaLabel: "Go to Home" },
    { text: "About Us", href: "/about-us", ariaLabel: "Learn about us" },
    { text: "Contact Us", href: null, ariaLabel: "You are on Contact Us page" },
  ];

  const handleChange = (value: string) => {
    setScene(value);
    if (value !== "Scene") {
      setOptionScene("");
    }
  };
  const handleOptionScene = (value: string) => {
    setOptionScene(value);
  };
  useEffect(() => {
    const successParam = searchParams.get("success");
    if (successParam && !success) {
      SetSuccess(true);
      setTimeout(() => {
        router.replace("/about-us/contact-us", { scroll: false });
        SetSuccess(false);
      }, 5000);
    }
  }, [searchParams]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="h-10 w-10" />
      </div>
    );
  }

  const contactUsContainerData =
    formAttributes?.[":items"]?.root?.[":items"]?.container;
  const itemData = contactUsContainerData?.[":items"]?.container?.[":items"];
  const textData = itemData?.text;
  const contactformData = itemData?.companycontactform;
  const bannerData = itemData?.banner;
  const customercareData = itemData?.customercare;
  const itemsOrder =
    contactUsContainerData?.[":items"]?.container[":itemsOrder"];
  // const itemsOrder = ["banner","customercare",  "companycontactform", "text"];

  const componentMap: Record<string, JSX.Element> = {
    text: <ContactUsText textData={textData} />,
    companycontactform: (
      <ContactForm
        contactformData={contactformData}
        scene={scene}
        optionScene={optionScene}
        handleChange={handleChange}
        success={success}
        handleOptionScene={handleOptionScene}
      />
    ),
    banner: <ContactUsBanner bannerData={bannerData} />,
    customercare: <ContactUsCustomerCare customercareData={customercareData} />,
  };

  return (
    <>
      <Box className="border-t-[1px] border-solid border-grey350">
        <SiteContainer>
          <Row>
            <Columns className="col-12">
              <BreadcrumbWrapper breadcrumbList={breadcrumb} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <SiteContainer className="py-4">
        {/* Dynamically render components based on API order */}
        {itemsOrder?.map((key: string, index: number) => (
          <div key={key || index}>{componentMap[key] || null}</div>
        ))}
      </SiteContainer>
    </>
  );
}
