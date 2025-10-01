"use client";
import { Card, CardFooter, CardHeader } from "@dxp-feed/ui/Card";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { Tag } from "@dxp-feed/ui/Tag";
import { AemHost } from "@/utils/constant";
import { SiteContainer } from "@/components/Container";
import Link from "@/components/Link";

const isContestClosed = (endDate: string): boolean => {
  const contestEndDate = new Date(endDate);
  const currentDate = new Date();
  return contestEndDate < currentDate;
};

const getStatusTagColor = (status: string): string => {
  if (status === "Open") {
    return "bg-[--brandPrimary] text-brandWhite font-bold";
  }
  return "bg-grey350 text-grey700 font-bold";
};

const ContestsGrid: React.FC<any> = ({ props }) => {
  const handleStatus = (endDate: any) => {
    const contestStatus = isContestClosed(endDate) ? "Closed" : "Open";
    return contestStatus;
  };

  const handleStatusTagClass = (endDate: any) => {
    const statusContest = handleStatus(endDate);
    const statusTagClass = getStatusTagColor(statusContest);
    return statusTagClass;
  };
  return (
    <SiteContainer>
      <Box as="div" className="sobeysContests py-6 lg:py-12">
        <Box className="grid gap-6 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.isArray(props?.contestsList) &&
          props?.contestsList.length > 0 ? (
            props?.contestsList?.map((contest: any) => (
              <Link
                key={contest.id + contest?.description}
                href={
                  handleStatus(contest?.endDate) === "Open"
                    ? contest?.ctaLink
                      ? contest?.ctaLink
                      : "/contests/" + contest?.pageSlug
                    : "#"
                }
                onClick={(e) => {
                  if (handleStatus(contest?.endDate) === "Closed") {
                    e.preventDefault(); // prevent navigation
                  }
                }}
                target={contest?.target || "_self"}
                className={`${ handleStatus(contest?.endDate) !== "Open" && "pointer-events-none"}`}
              >
                <Card className="relative flex flex-col">
                  <Box
                    as="div"
                    className="relative bg-gray-200 min-h-[190px] overflow-hidden pt-[57%] md:pt-[58%] xl:pt-[53%]"
                  >
                    <Box passHref aria-label={contest?.ctaTitle}>
                      <ImageWrapper
                        src={AemHost + contest?.bannerImage}
                        alt={contest?.ctaTitle}
                        fill
                        className="absolute top-0 left-0 object-cover focus:!outline-offset-[-2px] hover:scale-125 transition-all duration-1000"
                        tabIndex="0"
                      />
                    </Box>
                    <Box
                      as="div"
                      className="absolute bottom-2 right-3 flex gap-2 flex-col"
                    >
                      <Box
                        as="div"
                        className="rounded-full cursor-pointer bg-brandWhite"
                      ></Box>
                    </Box>
                  </Box>

                  <CardHeader className="border-none !pb-0">
                    <Box as="div" className="flex justify-between mb-2">
                      <Box as="div" className="text-base cursor-none">
                        <Tag
                          inIcon={
                            <ImageWrapper
                              src="/contests/calendar.svg"
                              alt="Calendar Icon"
                              className="w-6 h-6"
                              width={100}
                              height={100}
                            />
                          }
                          className="bg-[#7a7a7a1f] rounded text-black px-2 py-1 max-3xs:text-sm"
                        >
                          <Box as="span" className="text-sm max-3xs:text-sm">
                            {contest?.contestDate}
                          </Box>
                        </Tag>
                      </Box>
                      <Tag
                        className={`${handleStatusTagClass(contest?.endDate)} px-2 py-1 rounded max-3xs:text-sm`}
                      >
                        {handleStatus(contest?.endDate)}
                      </Tag>
                    </Box>
                    <main>
                      <Box
                        as="h2"
                        className="font-sans text-xl mb-2 min-h-[60px]"
                      >
                        {contest?.title}
                      </Box>
                    </main>
                  </CardHeader>

                  <CardFooter className="!pt-0 !border-t-0 bottom-0 mt-auto">
                    <main>
                      <Text as="p" className="mb-4 text-body">
                        {contest?.description}
                      </Text>

                      <Button
                        className={`text-[14px] text-brandWhite py-[10px] px-6 `}
                        disabled={handleStatus(contest?.endDate) != "Open"}
                        aria-label={contest?.ctaTitle}
                      >
                        {contest?.ctaTitle}
                      </Button>
                    </main>
                  </CardFooter>
                </Card>
              </Link>
            ))
          ) : (
            <Text as="h2" className="text-center">
              No contests available at the moment.
            </Text>
          )}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default ContestsGrid;
