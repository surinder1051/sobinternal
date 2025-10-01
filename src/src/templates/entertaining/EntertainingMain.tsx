"use client";
import React, { useState } from "react";
import {
  Text,
  Box,
  BreadcrumbProvider,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
  Container,
} from "@dxp-feed/ui";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
} from "@/utils/hooks/reactUseCustomHooks";
import Loader from "@/components/Loader";
import PageContainer from "@/components/Common/PageContainer";
import { EntertainmentMap,
BannerDynamicComponent} from "./_components/EntertainmentMap";
import { setEntertainingData } from "@/utils/redux/entertaining";
 
const EntertainingMain = (data: {data: Object}) => {

  const dispatch = useAppDispatch();
  const [loader, setLoader] = useState(true)
  const { isLoading, itemOrder, breadcrumps,Brochure} = useAppSelector(
    (state) => state?.entertainingDataSlice
  );
  useEffect(() => {
  try {
    setLoader(true)
    if(data?.data){
      dispatch(setEntertainingData(data.data))
    }
  } catch (error) {
      console.log("Erro", error)
  }finally{
    setLoader(false)
  }
 
  }, [dispatch, data.data, loader]);
  

  useEffect(()=>{
    if (history.scrollRestoration) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  },[])

const componentMap: { [key: string]: React.ComponentType<any> } = {
  ...EntertainmentMap,
};

if (Brochure && typeof Brochure === "object") {
  const dynamicBannerKey = itemOrder.find((key: string) =>
    key.startsWith("banner_")
  );

  if (dynamicBannerKey) {
    componentMap[dynamicBannerKey] = BannerDynamicComponent;
  }
}

 
  return loader   ? (
    <Box as="div">
      <Loader className="w-full min-h-[300px] h-full inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
    </Box>
  ) : (
    <>
      <Container className="px-6 2md:px-12 !max-w-[1536px]">
        <BreadcrumbProvider separator="/">
          <Breadcrumb className="py-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">
                  {breadcrumps?.items[0]?.title ?? "Home"}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  <Text as="span" className="font-bold">
                    {breadcrumps?.items[1]?.title ?? "Entertaining"}
                  </Text>
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </BreadcrumbProvider>
      </Container>
      <PageContainer layout={itemOrder} componentMap={componentMap} />
    </>
  );
};
export default EntertainingMain;