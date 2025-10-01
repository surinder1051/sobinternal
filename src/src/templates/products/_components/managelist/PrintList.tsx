"use client";
import React from "react";
import {
  useAppSelector,
  useEffect,
  useRef,
} from "@/utils/hooks/reactUseCustomHooks";
import ProductPrint from "../ProductPrint";
import { printPDFs } from "@/helpers/shoppingListHelper";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";

const PrintManageList = ({ onStatusChange, products, custom, listName, filterType, resetProductsData,shoppingList }: any) => {
  
  const contentRef = useRef<HTMLDivElement>(null);


  const filterOptions = [
    { optionname: "By Department", optionval: "byDepartment" },
    { optionname: "Price (High to Low)", optionval: "priceHightoLow" },
    { optionname: "Price (Low to High)", optionval: "priceLowToHigh" },
    { optionname: "Alphabetical", optionval: "alphabatical" },
  ];

  const searchDropdown =
  useAppSelector((state) => state.aemStaticSearchData);
  const { storeID } = useStoreDetails();

  const getOptionName = (optionval: string) => {
    const matchedOption = filterOptions.find((option) => option.optionval === optionval);
    return matchedOption ? matchedOption.optionname : filterType; // Return null if no match is found
  };

  const fetchPrintData = async () => {
    try {
      const element = contentRef.current;
      await printPDFs(products, shoppingList?.shoppingListProducts, listName, (getOptionName(filterType) ?? "By Department"), "print", searchDropdown, storeID);


  //     const pdfBlob = new Blob([new Uint8Array(a.data)], { type: 'application/pdf' });
  // const pdfUrl = URL.createObjectURL(pdfBlob);
  
  // const newWindow =  window.open(pdfUrl, '_blank');
  // if (newWindow) {
  //   newWindow.onload = () => URL.revokeObjectURL(pdfUrl);
  // } else {
  //   setTimeout(() => URL.revokeObjectURL(pdfUrl), 10000);
  // }

      // const pdfUrl = URL.createObjectURL(a);
      
          // Open the PDF in a new tab/window
          // window.open(pdfUrl, '_blank');
      // setTimeout(async () => {
        // await printPDFs(products, "/print","").then((res: any) => {
        //   const pdfUrl = URL.createObjectURL(res);
      
        //   // Open the PDF in a new tab/window
        //   window.open(pdfUrl, '_blank');
        //   console.log('PDF generation complete.');
        //   if(resetProductsData){
        //     resetProductsData();
        //   }
        //   onStatusChange.status = false;
        // }).catch(error => {
        //   console.error('Error generating PDF:', error);
        // });

      // }, 500);
    }
    catch (error) {
      console.log('Error', error)
    }
  };

  useEffect(() => {
    if(storeID){
      fetchPrintData();
    }
  }, [onStatusChange, listName, storeID]);

  return (

    <div style={{ display: "none" }}>
      <ProductPrint
        ref={contentRef}
        customListItems={custom}
        products={products}
        listName={listName}
        filterType={getOptionName(filterType) ?? "By Department"}
        shoppingList={shoppingList}
      />

    </div>
  );
};

export default PrintManageList;
