"use client";
import { setLoginParams } from "@/utils/redux/gigya";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { useGigya } from "@dxp-feed/gigya";
export const useUpdateStore = () => {
  const dispatch = useAppDispatch();
  const { gigya, isLoaded } = useGigya();
  const userSession: any = useAppSelector((state) => state.gigyaslice);
  const bannerCode = process.env.NEXT_PUBLIC_HOME_BANNER || "";
  // Function to update store after checking authorization
  const updateStoreIfAuthorized = async (storeNumber: any) => {
    try {
      if (!userSession?.loggedIn || !userSession?.uid) return;
      gigya.accounts.setAccountInfo({
        data: {
          [bannerCode]: {
            storeId: storeNumber,
          },
        },
        callback: (res: any) => {
          if (res?.data[bannerCode]) {
            dispatch(
              setLoginParams({
                ...userSession,
                [bannerCode]: {
                  ...userSession?.[bannerCode],
                  storeId: storeNumber,
                  bannerCode: userSession?.[bannerCode]?.bannerCode || "",
                },
              })
            );
          }
        },
      });
    } catch (error) {
      console.error("Error updating store:", error);
    }
  };

  return { updateStoreIfAuthorized };
};
