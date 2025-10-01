"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbProvider,
  BreadcrumbSeparator,
} from "@dxp-feed/ui/Breadcrumb";
import { Container } from "@dxp-feed/ui/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import Loader from "@/components/Loader";
import  FlyerProduct  from "@/templates/flyer/_components/FlyerProduct";
import { useGigya, useGigyaLogout } from "@dxp-feed/gigya";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import AllPromotions from "./DealsOffers/DealsOffers";
import DealsOffers from "./DealsOffers/DealsOffersNew";

const DealsMain = () => {
  const breadCrumData = [{ text: "All Deals", href: "/promotions" }];
  const {
    loggedIn: userLoggedIn,
    uid,
    isLoading,
    scene,
  } = useAppSelector((state) => state.gigyaslice);

  const { gigya, isLoaded } = useGigya();
  const { GigyaLogout } = useGigyaLogout({ gigya, isLoaded });
  
  return (
    <Box as="div">
      <Container className="px-6 2md:px-12 !max-w-[1536px] productWrapper pb-12">
        <Row className="offertoprow">
          <Columns className="col-12 col-lg-6">
            <BreadcrumbProvider separator="/">
              <Breadcrumb className="py-4">
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/">Home</BreadcrumbLink>
                    <BreadcrumbSeparator />
                  </BreadcrumbItem>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/offers">Offers</BreadcrumbLink>
                    <BreadcrumbSeparator />
                  </BreadcrumbItem>
                  {breadCrumData.map((item, index) => (
                    <BreadcrumbItem key={item.text + index}>
                      <Text as="span" className="font-bold">
                        {item.text}
                      </Text>
                      {index !== breadCrumData.length - 1 && (
                        <BreadcrumbSeparator />
                      )}
                    </BreadcrumbItem>
                  ))}
                </BreadcrumbList>
              </Breadcrumb>
            </BreadcrumbProvider>
          </Columns>
        </Row>

        <Row>
          <Columns className="col-12 col-md-4">
            <Box as="div">
              <Text
                as="h1"
                id="start-of-content"
                className="font-bold lg:text-3xl text-2xl lg:mb-6 mb-4 font-sans"
              >
               All Deals
              </Text>
            </Box>
          </Columns>
        </Row>

        <Row className="mb-6">
          <Columns className="col-12 col-md-8">
            <Box className="" as="div">
              <Text className="mb-3 md:mb-0 text-body max-w-full" as="p">
                Discover unbeatable savings on a wide range of products with our latest deals and promotions—all in one place.
              </Text>
            </Box>
          </Columns>
        </Row>

        <Box as="div" className="DealsData ">
          {isLoading ? (
            <Box
              as="div"
              className="min-h-[300px] w-full flex items-center justify-center"
            >
              <Loader />
            </Box>
          ) : (
            <Box as="div" className="dealsInner [&>div>div]:p-0 [&>div>div>nav]:p-0">
              {/* <AllPromotions /> */}
              <DealsOffers />
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default DealsMain

