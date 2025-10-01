import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import ImageWrapper from "@/components/ImageWrapper";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface PartnerBlockProps {
  image?: string;
  imagealt?: any;
  imagesrc?: any;
  imgHeight?: number;
  imgWidth?: number;
  name?: string;
  nameUrl?: string;
  target?: string;
  description?: string;
  btntext?: string;
  btnurl?: string;
  btnimg?: any;
}

const PartnerCardBlock: React.FC<PartnerBlockProps> = ({
  image,
  imagealt,
  imagesrc,
  imgHeight,
  imgWidth,
  name,
  nameUrl,
  target,
  description,
  btntext,
  btnurl,
  btnimg,
}) => {
  return (
    <Box
      as="div"
      className="partnerBlock rounded-[12px] shadow-md relative pb-10"
    >
      {/* Render Image only if it's provided */}
      {imagesrc && (
        <ImageWrapper
          alt={imagealt}
          src={imagesrc}
          height={imgHeight}
          width={imgWidth}
          className="w-full rounded-t-xl object-top"
        />
      )}
      <Box as="div" className="lgs:p-6 p-4 rounded-[12px]">
        {/* Render name and URL only if provided */}
        {name && nameUrl && nameUrl != "#" ? (
          <Link
            href={nameUrl ?? "#"}
            target={target || "_self"}
            aria-label={name}
            className="text-brandSecondary font-sans text-xl font-extrabold  underline"
          >
            <Text as="h4">{name}</Text>
          </Link>
        ) : (
          <Text
            as="h4"
            className="text-brandSecondary font-sans text-xl font-extrabold  underline"
            aria-label={name}
          >
            {name}
          </Text>
        )}
        {/* Render description  only if provided */}
        {description && (
          <Text
            as="p"
            className={` text-body font-normal text-grey900  pt-2 lg:pt-4 ${btntext && btnurl ? "lg:py-4 py-2" : ""}`}
          >
            {RenderHTML(description)}
          </Text>
        )}
        {/* Render image, button text, and URL only if provided */}
        {btntext && (
          <Link
            href={btnurl ?? "#"}
            target="_blank"
            className="absolute bottom-6 text-[16px] flex justify-center items-center rounded-[50px] !bg-[#01D6FF] w-[156px] h-[40px]"
          >
            {btntext}{" "}
            <ImageWrapper
              src={btnimg}
              width={1070}
              height={350}
              alt="Button image"
              className="ml-1 w-[50px] h-[16px]"
            />
          </Link>
        )}
      </Box>
    </Box>
  );
};

export default PartnerCardBlock;
