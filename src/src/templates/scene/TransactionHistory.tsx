"use client";

import { getTransactionHistory } from "@/helpers/sceneCardFunctions";
import { useState, useEffect } from "@/utils/hooks/reactUseCustomHooks";
import { Box, Text, Button } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { format, parseISO } from "date-fns";
import { getCookie } from "cookies-next";
import { addDataLayer } from "@/helpers/dataLayer";
import Loader from "@/components/Loader";
import { setAlert } from "@/utils/redux/gigya/scene";
import { setLogoutUser } from "@/utils/redux/gigya/logout/index";
import ImageWrapper from "@/components/ImageWrapper";
import moment from "moment-timezone";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

const brandLogos: Record<string, string> = {
  SOBEYS: "/logos/sobeys.png",
  FOODLAND: "/logos/foodland.png",
  "FRESH-CO": "/logos/frechco.jpg",
  "WESTERN-CELLARS": "/logos/sobeys.png",
  "VOILA-BY-SOBEYS": "/logos/voilaSobeys.png",
  "PRICE-CHOPPER": "/logos/priceChopper.jpg",
  IGA: "/logos/iga.png",
  "SOBEYS-URBAN-FRESH": "/logos/urbanFresh.jpg",
  "RACHELLE-BERY": "/logos/rachelBerry.png",
  SAFEWAY: "/logos/Safeway.png",
  LAWTONS: "/logos/lawtonDrugs.png",
  NEEDS: "/logos/needs.jpg",
  "THRIFTY-FOODS": "/logos/thriftyFoods.png",
  "SOBEYS-EXPRESS": "/logos/sobeysExpress.png",
  "VOILA-PAR-IGA": "/logos/voilaIGA.png",
  "CO-OP": "/logos/COOP.png",
  "CHALO-FRESCHO": "/logos/FCchalo.jpg",
  "SOBEYS-FAST-FUEL": "/logos/FastFuel.png",
  "FOODLAND-COOP": "/logos/FoodlandCoop.png",
  EMPIRE: "/logos/Empire.png",
  "IGA-EXTRA": "/logos/igaExtra.jpg",
  "SOBEYS-PHARMACY": "/logos/sobeysPharmacy.png",
};

interface Params {
  uid: string;
  enrollmentStatus: string;
  id_token: string;
  points: string;
  dispatch: any;
}

type PointsHistory = {
  pointId: string;
  pointCategory: string;
  pointType: string;
  description: string;
  location: string;
  locationCode: number;
  brand: string;
  brandCode: string;
  points: number;
  transactionAmount: number;
  pointDate: string;
  transactionDate: string;
  partnerCode: string;
}[];

function trimKeysInObjectArray(arr: PointsHistory): PointsHistory {
  return arr.map((obj) =>
    Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [key.trim(), value])
    )
  ) as PointsHistory;
}

export default function TransactionHistory({
  uid,
  enrollmentStatus,
  points,
  id_token,
  dispatch,
}: Params) {
  const [transactionHistory, setTransactionHistory] = useState<PointsHistory>(
    []
  );

  const [visibleCount, setVisibleCount] = useState(10); // Number of items to show initially
  const [loading, setLoading] = useState<boolean>(false);
  const getGigyaToken = useGigyaAccountInfo();

  useEffect(() => {
    if (uid) {
      void (async () => {
        setLoading(true);
        const result = await getGigyaToken();
        const response = await getTransactionHistory({
          uid: uid,
          id_token: result.idToken,
          enrollmentStatus,
        });
        if (response?.code === 439) {
          dispatch(
            setAlert({
              message: response?.message,
              color: "error",
              isError: true,
            })
          );
          dispatch(setLogoutUser(true));
          return;
        }
        addDataLayer({
          event: "scene_history",
          click_text: points,
        });
        setTransactionHistory(
          response?.data?.pointsHistory
            ? trimKeysInObjectArray(response?.data?.pointsHistory)
            : []
        );
        setLoading(false);
      })();
    }
  }, [uid]);

  function formatDate(isoString: string): string {
    const timeZone: string = process.env.NEXT_PUBLIC_TIME_ZONE || "America/Toronto";
    return moment(isoString).tz(timeZone).format("MMM. D, YYYY");
  }

  function loadMore() {
    setVisibleCount((prev) => prev + 10);
  }

  return (
    <Box className="pt-6 mt-6 border-t-2 border-grey350">
      <Text as="h3" className="text-xl font-sans mb-6">
        Points history
      </Text>
      {enrollmentStatus === "LP02" ? (
        <Box className="flex pb-6 gap-2 items-start">
          <Text
            as="span"
            className="icon-error text-red200 text-[22px] flex items-start"
          />
          <Box>
            <Text as="p" className="text-body font-bold pb-2">
              Error: We have trouble accessing your transaction history.
            </Text>
            <Text as="p" className="text-body">
              Please contact{" "}
              <Link
                href="#"
                className="text-body font-semibold text-brandSecondary pb-6 underline"
              >
                Scene+ customer service
              </Link>{" "}
              for more information.
            </Text>
          </Box>
        </Box>
      ) : (
        <>
          <Text as="p" className="text-body font-bold pb-2">
            Want to view your full Scene+ points history?
          </Text>
          <Link
            href={process.env.NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK || "#"}
            className="text-body font-bold text-brandSecondary underline"
            target={"_blank"}
          >
            Redirect me to the Scene+ site
          </Link>
          <Box className="max-w-[952px] w-full p-4 border-[1px] border-solid border-grey350 !rounded-lg mt-6">
            <Box className="flex justify-between">
              <Text as="p" className="text-base text-brandBlack pb-2">
                Activity
              </Text>
              <Text as="p" className="text-base text-brandBlack pb-2">
                Points
              </Text>
            </Box>
            <Box as="div" className="flex flex-col gap-4">
              <Text
                as="p"
                className="w-full p-0 py-[7px] border-0 border-b-2 border-b-[#C4C4C4] text-base placeholder-black text-black"
              >
                Shows up to 180 days of grocery points activity only
              </Text>

              {/* Loading Indicator */}
              {loading ? (
                <Loader />
              ) : transactionHistory?.length ? (
                transactionHistory.slice(0, visibleCount).map((doc) => (
                  <Box
                    className="flex justify-between items-center my-4 pb-4 border-0 border-b-[1px] border-b-[#DCDCDC]"
                    key={doc?.pointId}
                  >
                    <Box>
                      <ImageWrapper
                        src={
                          brandLogos?.[
                            doc?.brandCode as keyof typeof brandLogos
                          ] ?? "/sobeys.svg"
                        }
                        width={64}
                        height={20}
                        alt="loader"
                      />
                      <Text as="p" className="text-body font-bold py-2">
                        {doc?.location || ""}
                      </Text>
                      <Text as="p" className="text-sm text-black">
                        {formatDate(doc?.pointDate) || ""}
                      </Text>
                    </Box>
                    <Box>
                      <Text as="p" className="text-sm text-black text-right">
                        {doc?.pointCategory || ""}
                      </Text>
                      <Text
                        as="p"
                        className="text-body font-bold py-2 text-right"
                      >
                        {doc?.points < 0 ? doc?.points : `+${doc?.points?.toLocaleString()}`}
                      </Text>
                    </Box>
                  </Box>
                ))
              ) : (
                <Text as="span" className="text-sm !text-[#939393]">
                  You have no transaction history. Use Your Scene+ card now to
                  earn points on your purchases
                </Text>
              )}
            </Box>

            {/* Load More Button */}
            {visibleCount < transactionHistory.length && (
              <Box className="text-center">
                <Button
                  onClick={async () => {
                    setLoading(true);
                    await loadMore(); // Fetch more data
                    setLoading(false);
                  }}
                  aria-label={loading ? "Loading..." : "Load More"}
                  className="w-auto bg-brandSecondary text-brandWhite py-2 !rounded-full text-[14px]"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Load More"}
                </Button>
              </Box>
            )}
          </Box>
        </>
      )}
      <Box className="mt-6">
        <Text as="p" className="text-base text-black font-bold pb-4">
          Missing points?
        </Text>
        <Text as="p" className="text-body">
          Please wait 72 hours for your points to show on your Dashboard. If
          your points haven’t shown up after 72 hours,{" "}
          <Link
            className="text-body font-bold text-brandSecondary underline"
            href={process.env.NEXT_PUBLIC_SCENE_SUPPORT_LINK || "#"}
            target={"_blank"}
          >
            Contact us
          </Link>
          .
        </Text>
        <Text className="text-body font-normal italic !text-[#939393]">
          <sup>*</sup>Liquor transactions will not appear in your points
          history.
        </Text>
      </Box>
    </Box>
  );
}
