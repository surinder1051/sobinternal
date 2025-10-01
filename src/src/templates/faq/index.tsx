"use client";
import React from "react";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useLayoutEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import PageContainer from "@/components/Common/PageContainer";
import FaqMap from "./_components/FaqMap";
import Loader from "@/components/Loader";
import { setFaqData } from "@/utils/redux/Faq/faqContentSlice";

const Faq = (data: { data: object }) => {
  const { faq, itemsOrder } = useAppSelector((state) => state?.faqSlice) || {};
  const [loader, setLoader] = useState(true)
  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);
  
  useEffect(() => {
    try {
      setLoader(true);
      if (data?.data) {
        dispatch(setFaqData(data.data));
      }
    } catch (error) {
      console.log("Error", error);
    } finally {
      setLoader(false);
    }
  }, [dispatch, data?.data, loader]);

  if (!faq?.faqlist || faq.faqlist.length === 0 || loader) {
    return (
      <Loader className="w-full min-h-[300px] h-full inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
    );
  }

  return <PageContainer layout={itemsOrder} componentMap={FaqMap} />;
};

export default Faq;
