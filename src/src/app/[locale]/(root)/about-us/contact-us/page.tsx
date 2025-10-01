import Wrapper from "@/templates/contactUs";
import { webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";
import { getContactUsFormAttributes } from "@/helpers/contactUsHelper";

export const metadata: Metadata = {
  title: `Contact Us | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Have questions or feedback? Visit ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}' contact us page for support, store information and customer service.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/about-us/contact-us`,
  },
};

const Page = async () => {
  const formAttributes = await getContactUsFormAttributes();
  return <Wrapper formAttributes={formAttributes}/>;
};

export default Page;
