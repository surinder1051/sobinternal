import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const MultipleColumnWithImage = ({ props }: any) => {
    const backgroundImage = ResponsiveImage({
        mobileImage: props?.mobilebgimage,
        tabletImage: props?.tabletbgimage,
        src: props?.bgimage,
        imagePath: props?.bgimage,
    });
    const currentImage = ResponsiveImage({
        mobileImage: props?.scoreMobileImage,
        tabletImage: props?.scoreIpadImage,
        src: props?.scoreimage,
        imagePath: props?.scoreimage,
    });
    let detailWidth = props?.scoreimage ? "2md:w-1/2" : "2md:w-full";
    let imageWidth = props?.details ? "2md:w-1/2" : "2md:w-full";
    return (
        <Box as="div"
            className={"bg-center bg-cover mx-auto max-w-[1920px] py-6 2md:py-12 mt-6 mb-2"}
            data-testid="multiple-columns-bg"
            style={{
                backgroundColor: props?.themeBgColor ? props?.themeBgColor : 'transparent',
                backgroundImage: props?.bgimage ? `url(${backgroundImage})` : 'none',
            }}>
            <SiteContainer>
                {
                    props?.heading || props?.description ?
                        <Box className={`text-center 2md:mb-8 mb-6`}>
                            {props?.heading &&
                                <Text as={props?.headingtags ? props?.headingtags : "h2"} className="font-extrabold font-sans md:text-3xl text-xl 3xs:text-2xl">
                                    {RenderHTML(props?.heading)}
                                </Text>
                            }
                            {props?.description &&
                                <Text as="div" className="pt-2">
                                    {RenderHTML(props?.description)}
                                </Text>
                            }
                        </Box> :
                        null
                }
                <Box className={"flex flex-col 2md:flex-row gap-0 2md:gap-6"}>
                    {
                        Array.isArray(props?.details) &&
                        <Box className={`w-full ${detailWidth} flex flex-col`}>
                            {props?.details.map((detail: any, index: any) => (
                                <Box className="flex items-start mb-6 xs:items-center" key={detail?.id ? detail?.id : index}>
                                    <Box className={'w-1/4 h-auto relative'}>
                                        {detail?.image && (
                                            <ImageWrapper
                                                src={AemHost + detail?.image}
                                                alt={detail.imagealt || ""}
                                                fill
                                                className="!relative"
                                            />
                                        )}
                                    </Box>
                                    <Box className={"w-3/4 pl-6 flex flex-col [&>p]:text-body [&>h3]:text-base [&>h3]:font-bold [&>h3]:font-raleway [&>p]:text-brandBlack [&>p]:!py-0 lg:[&>p]:py-4 [&>ul]:list-disc [&>ul>li]:text-body [&>ul]:list-inside [&>ul]:mt-4"}>
                                        {detail?.title && (
                                            <Text as="h3" className="mb-[10px]">
                                                {RenderHTML(detail?.title)}
                                            </Text>
                                        )}
                                        {detail?.description && (
                                            <Text as="p">
                                                {RenderHTML(detail?.description)}
                                            </Text>
                                        )}
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    }
                    {
                        props?.scoreimage &&
                        <Box className={`w-full ${imageWidth} relative`}>
                            <ImageWrapper
                                src={currentImage}
                                alt={props?.scoreimagealt || ""}
                                fill={true}
                                style={{ objectFit: 'contain' }}
                                className="!relative"
                            />
                        </Box>
                    }
                </Box>
            </SiteContainer>
        </Box>
    );
};

export default MultipleColumnWithImage;
