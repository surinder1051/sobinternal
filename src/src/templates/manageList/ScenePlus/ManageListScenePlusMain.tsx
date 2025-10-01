// "use client";
import React from "react";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
} from "@/utils/hooks/reactUseCustomHooks";
import PageContainer from "@/components/Common/PageContainer";
import ScenePlusMap from "./components/ScenePlusMap";
// import { getScenePlusData } from "@/utils/redux/shoppingListScenePlus/actions";
// import { fetchAemContent } from "@/services/aem";
// import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { setShoopingDetailAemData } from "@/utils/redux/shoppingListScenePlus";

const ManageListScenePlusMain = ({shoppingAemData}: any) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
   if(shoppingAemData){
    dispatch(setShoopingDetailAemData(shoppingAemData));
   }

  }, [dispatch]);
  const { isLoading, itemOrder } = useAppSelector(
    (state) => state?.shoppingListScenePLusSlice
  );

  return !isLoading ? (
    <PageContainer layout={itemOrder} componentMap={ScenePlusMap} />
  ) : null;
};
export default ManageListScenePlusMain;
