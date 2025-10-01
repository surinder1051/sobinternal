import { IAvailableOffer } from "@/utils/redux/favOffers";
import { Box, Text } from "@dxp-feed/ui";
import React, { FC } from "react";
import AvailableOffersSection from "./AvailableOffersSection";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

export interface IAvailableOffers {
  availableOffers: IAvailableOffer[];
  deleteOffersFromStorage?: (selectedOffer: any) => void;
  openDialog: any;
}

export const AvailableOffers: FC<IAvailableOffers> = ({
  availableOffers,
  deleteOffersFromStorage,
  openDialog,
}) => {
  const { uid } = useAppSelector((state) => state.gigyaslice);

  return (
    <Box as="div">
      <Box
        as="div"
        className="text-base font-bold text-brandSecondary py-3 px-6"
      >
        Scene+ Offers Added By You
      </Box>
      {availableOffers?.map((offer) => {
        return (
          <AvailableOffersSection
            banner={offer?.banner}
            id={offer?.id}
            offer_description={
              uid && offer?.offer_description
                ? JSON.parse(offer?.offer_description)
                : offer
            }
            offer_id={offer?.offer_id}
            offer_type={offer?.offer_type}
            uid={offer?.uid}
            key={offer?.id}
            deleteOffersFromStorage={deleteOffersFromStorage}
            openDialog={openDialog}
          />
        );
      })}
    </Box>
  );
};
