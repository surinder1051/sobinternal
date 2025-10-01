"use client";

import { useState, useEffect } from "react";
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
import { Button } from "@dxp-feed/ui/Button";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import Loader from "@/components/Loader";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import { useGigya, useGigyaLogout } from "@dxp-feed/gigya";
import { addDataLayer } from "@/helpers/dataLayer";
import { setLoginParams } from "@/utils/redux/gigya";
import { sceneStatesTrigger } from "@/utils/redux/gigya/scene";
import { ProgressBar } from "@/components/ProgressBar";
import Link from "@/components/Link";
import { triggerVerifyCard } from "@/helpers/sceneCardFunctions";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { parseHtmlContent } from "@/utils/cleanHTML";
import { OFFERS_CONSTANTS } from "@/utils/constant";

const OfffersTab = dynamic(() => import("./OffersTab"));

const OffersMain = ({ aemData }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { loadLogin } = useLogin(); // Directly pass the flow string
  const { gigya, isLoaded } = useGigya();

  const pathName = usePathname();
  const { GigyaLogout } = useGigyaLogout({ gigya, isLoaded });
  const [addedToListOffers, setAddedToListOffers] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const getGigyaToken = useGigyaAccountInfo();
  const searchParams = useSearchParams();
  const {
    loggedIn: userLoggedIn,
    scene,
    isLoading,
  } = useAppSelector((state) => state.gigyaslice);
  const { favOffers, offersToBeAdded } = useAppSelector(
    (state) => state.favoirateOffersSlice
  );

  const mulesoftOffers = useAppSelector((state) => state.offersSlice);

  const dispatch = useAppDispatch();

  const isHash = [...searchParams.keys()].includes("hash");
  const hashValue = searchParams.get("hash") ?? "";

  const logoutUser = (response: {
    errorCode: number;
    errorMessage: string;
    UID: string;
  }) => {
    if (response.errorCode === 0) {
      addDataLayer({
        event: "gigyaUID",
        gigyaID: response.UID,
      });
      dispatch(
        setLoginParams({
          uid: "",
          loggedIn: false,
          profile: null,
          id_token: "",
        })
      );
    }
  };

  useEffect(() => {
    if (isHash) {
      if (isLoaded && gigya) {
        GigyaLogout(logoutUser);
      }
    }
  }, [isHash, isLoaded, gigya]);

   const breadcrumbData = [
    { text: "Home", href: "/" },
    { text: "Offers", href: null },
  ];

  const handleDialogClose = () => {
    dispatch(
      sceneStatesTrigger({
        popupType: "linkCard",
        suppression: false,
      })
    );
  };
  useEffect(() => {
    if (!userLoggedIn && isHash && offersToBeAdded?.length > 0) {
      setAddedToListOffers(offersToBeAdded);
    }
  }, [userLoggedIn]);

  useEffect(() => {
    if(!isHash){
      const arr = [
        ...(favOffers?.basketBuilderOffers ?? []),
        ...(favOffers?.favouriteOffers ?? []),
      ];
      setAddedToListOffers(arr);
    }
  }, [favOffers]);

  return (
    <Box as="div">
      <Container className="px-6 2md:px-12 !max-w-[1536px] productWrapper pb-12">
        <AEMBreadcrumb breadcrumb={breadcrumbData} data={aemData} />

        <Row>
          <Columns className="col-12 col-lg-8">
            <Box as="div">
              <Text
                as="h1"
                id="start-of-content"
                className="font-bold lg:text-3xl text-2xl lg:mb-4 mb-0 font-sans"
              >
                {parseHtmlContent(aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"]?.["text"])?.title || OFFERS_CONSTANTS?.heading}
              </Text>
            </Box>
          </Columns>
          <Columns className="col-12 col-lg-4 pt-4 lg:pt-0 lg:flex lg:justify-end lg:mb-0 mb-4 relative">
            <Box className="lg:w-[296px] w-full !z-[9] lg:absolute lg:top-0">
              {userLoggedIn &&
                scene?.info &&
                ["LP01", "LP02"]?.includes(scene?.enrollmentStatus) &&
                scene?.cardNumber &&
                scene?.linkedStatus && (
                  <>
                    <ProgressBar
                      startPoint={
                        scene?.info?.dollarValue ||
                          scene?.info?.dollarValue == 0
                          ? scene?.info?.dollarValue
                          : 0
                      }
                      midPoint={
                        scene?.info?.nextThreshold ||
                          scene?.info?.nextThreshold == 0
                          ? scene?.info?.nextThreshold
                          : 0
                      }
                      endPoint={
                        scene?.info?.nextThreshold ||
                          scene?.info?.nextThreshold == 0
                          ? scene?.info?.nextThreshold + 10
                          : 0
                      }
                      label={
                        scene?.info?.pointBalance ||
                          scene?.info?.nextThreshold == 0
                          ? scene?.info?.pointBalance
                          : 0
                      }
                    />
                  </>
                )}
              {scene?.info?.pointsToNextThreshold && (
                <Text
                  as="p"
                  className="text-[12px] text-brandBlack mt-2 text-center"
                >
                  {"You're "}
                  {scene?.info?.pointsToNextThreshold}
                  {" Pts "}
                  {"away from "} {"$"}
                  {scene?.info?.nextThreshold}{" "}
                  <Link
                    className="text-brandSecondary font-bold text-[12px] hover:cursor-pointer underline inline-block lg:block"
                    href="/scene"
                    prefetch={false}
                  >
                    View recent activity
                  </Link>
                </Text>
              )}
            </Box>
          </Columns>
        </Row>

        <Row className="mb-6">
          <Columns className="col-12 col-lg-8">
            <Box className="" as="div">
              <Text className="mb-3 md:mb-0 text-body max-w-full" as="p">
                {parseHtmlContent(aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"]?.["text"])?.description || OFFERS_CONSTANTS?.description}
              </Text>
            </Box>
          </Columns>
          <Columns className="col-12 col-lg-4 lg:text-right md:pt-2 lg:pt-0">
            {userLoggedIn &&
              !isOpen &&
              scene.cardNumber?.length &&
              ["LP01", "LP02"].includes(scene?.enrollmentStatus) &&
              !scene.linkedStatus ? (
              <Box as="div" className="mb-4 md:mb-0">
                <Button
                  variant="primary"
                  aria-label="Verify your Scene+ Card"
                  className="font-normal border-[1px] !px-[16px] !text-body w-full md:w-auto  inline-flex items-center justify-center transition gap-2"
                  onClick={async () => {
                    const tokenResponse = await getGigyaToken();
                    await triggerVerifyCard({
                      dispatch,
                      gigya,
                      setLoading,
                      router,
                      pathName,
                      loadLogin,
                      callback: async () => {
                        setIsOpen(false);
                      },
                      tokenResponse,
                    });
                  }}
                >
                  <span className="icon-barcode max-w-[25px] w-[25px] text-[15px]"></span>
                  Verify your Scene+ Card
                </Button>
              </Box>
            ) : null}
            {scene?.enrollmentStatus == "LP03" && (
              <Button
                aria-label="Register Scene+ Card"
                className={`w-full max-w-[240px] ${["/verify-card"].includes(pathName) ? "hover:text-brandBlack" : ""}`}
                disabled={["/verify-card"].includes(pathName)}
              >
                <Link
                  href={process.env.NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK || ""}
                  className="icon-third-party flex gap-3 items-center "
                  target="_blank"
                >
                  Register Scene+ Card
                </Link>
              </Button>
            )}
          </Columns>
        </Row>
        <Box as="div" className="tabsouter">
          {isLoading || mulesoftOffers?.loading ? (
            <Box
              as="div"
              className="min-h-[300px] w-full opacity-100 flex items-center justify-center"
            >
              <Loader />
            </Box>
          ) : (
            <Box as="div">
              <OfffersTab
                mulesoftOffers={mulesoftOffers}
                isHash={isHash}
                addedToListOffers={addedToListOffers}
                aemData={aemData}
              />
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default OffersMain;
