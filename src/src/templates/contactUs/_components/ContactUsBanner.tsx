import { Box, Columns, Row, Text } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { IBanner } from "@/utils/types/contactUs";
interface IContactUsBannerProps {
  bannerData: IBanner;
}

export default function ContactUsBanner({ bannerData }: IContactUsBannerProps) {
  return (
    <>
      <Row className="2md:py-8 py-6 lgs:!flex-row">
        <Columns className="col-6 lgs:w-1/2 w-full lgs:!pr-0">
          <ImageWrapper
            src={process.env.NEXT_PUBLIC_AEM_PATH_URL + bannerData?.image}
            className="!w-full hidden lgs:block "
            alt={bannerData?.imagealt || "Contact Us Banner Image"}
            width={720}
            height={350}
            style={{ objectFit: "cover" }}
          />
          <ImageWrapper
            src={process.env.NEXT_PUBLIC_AEM_PATH_URL + bannerData?.image}
            className="!w-full lgs:hidden block lgs:rounded-none rounded-tl-xl rounded-tr-xl"
            alt={bannerData?.imagealt || "Contact Us Banner Image"}
            width={720}
            height={350}
            style={{ objectFit: "cover" }}
          />
        </Columns>
        <Columns className="col-6 lgs:w-1/2 w-full lgs:!pl-0  ">
          <Box className="bg-[#F4F4F4] h-full lgs:px-[60px] lgs:py-0 2md:px-8 2md:py-8 p-6 flex flex-col justify-center lgs:rounded-tr-xl lgs:rounded-bl-none rounded-bl-xl rounded-br-xl">
            <h2 className="font-sans xl:text-5xl text-3xl font-extrabold">
              {bannerData?.title}
            </h2>
            <Text as="p" className="text-body pt-4 2md:pb-6 pb-4">
              {bannerData?.description}
            </Text>
            {/* <Link
              className="text-brandSecondary text-base font-bold relative icon-right-arrow flex flex-row-reverse justify-end gap-[9px] items-center"
              href="#"
            >
              Learn more12
            </Link> */}
          </Box>
        </Columns>
      </Row>
    </>
  );
}
