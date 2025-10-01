import React from "react";
import { Container } from "@dxp-feed/ui";
import { SortedListing } from "@/utils/types/manageList";
import { truncateString } from "@/helpers/global";
import ProductPrintItems from "@/components/ProductPrintItems/Index";
interface ProductPrintProps {
  customListItems: Array<{ id: string; name: string }>;
  products: SortedListing;
  listName: string;
  filterType: string | undefined;
  shoppingList?: any;
}

const getTotalLength = (obj: object) => {
  if (!obj || typeof obj !== "object" || Object.keys(obj).length === 0) {
    return 0;
  }
  return Object.values(obj)
    .filter(Array.isArray) // Ensure values are arrays
    .reduce((sum, arr) => sum + arr.length, 0);
};

const ProductPrint = React.forwardRef<HTMLDivElement, ProductPrintProps>(
  (props, ref) => {
    const { customListItems, products, listName, filterType, shoppingList } =
      props;

    const totalLength = getTotalLength(products);

    const totalSalePrice =
      products &&
      typeof products === "object" &&
      Object.keys(products).length > 0
        ? Object.values(products).reduce(
            (total: number, product: Record<string, any>) => {
              if (!product?.items || !Array.isArray(product?.items)) {
                return total;
              }
              return (
                total +
                product?.items?.reduce((itemTotal: number, item: any) => {
                  const salePrice = item?.price?.saleprice
                    ? parseFloat(item.salePrice)
                    : parseFloat(item.price);

                  return itemTotal + (isNaN(salePrice) ? 0 : salePrice);
                }, 0)
              );
            },
            0
          )
        : 0;

    const formattedTotalSalePrice = parseFloat(totalSalePrice.toFixed(2));
    const gst = parseFloat((formattedTotalSalePrice * 0.05).toFixed(2));
    const totalWithGst = (formattedTotalSalePrice + gst).toFixed(2);
    const isCustomListOdd = customListItems && customListItems.length % 2 !== 0;
    let runningIndex = 0;
    return (
      <div ref={ref} className="product-print-container">
        <style>{`
  @media print {
    .page-break {
      break-before: page;
    }
  }
`}</style>
        <Container
          as="div"
          className="printProduct w-[595px] mx-auto px-6"
          style={{ fontFamily: "helvetica" }}
        >
          <table
            width="595"
            style={{
              textAlign: "left",
              verticalAlign: "top",
              width: "100%",
              maxWidth: "100%",
              backgroundColor: "#ffffff",
              tableLayout: "fixed" 
            }}
            className="w-full border-0  table-fixed product-print-table"
          >
            <thead>
              <tr>
                <th className="p-0 -mt-3">
                  <h1 className="text-2xl text-brandBlack font-extrabold capitalize text-left">
                    {listName && listName.length > 40
                      ? `${listName.substring(0, 38)}...`
                      : listName}
                  </h1>
                </th>
              </tr>
            </thead>
            <tbody>
              {customListItems &&
                customListItems?.length == 0 &&
                products &&
                Object.keys(products)?.length == 0 && (
                  <tr>
                    <th className="p-0 -mt-3">
                      <p>No Products Found.</p>
                    </th>
                  </tr>
                )}
               {customListItems &&
                customListItems?.length > 0 && (
                  <tr style={{ pageBreakInside: "avoid" }}>
                  <td>
                    <table className="w-full border-0 table-fixed custom-list-table">
                      <thead aria-hidden="true" style={{ display: "none" }}>
                        <tr>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td valign="middle" className="pt-3 pb-6">
                            <h2 className="text-base font-bold text-brandBlack">
                              Custom List
                            </h2>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <p className="text-body text-brandBlack">
                              {customListItems?.length} item
                              {customListItems?.length > 1 ? "s" : ""}
                            </p>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-0" colSpan={2}>
                            <hr className="border-grey50" />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                )}
              {customListItems.map((item: any, index: number) => {
                let itemMeta;

                try {
                  itemMeta = item?.meta ? JSON.parse(item.meta) : null;
                } catch (error) {
                  console.error("Error parsing meta:", error, item.meta);
                }

                let row = null;

                if (itemMeta?.name) {
                  runningIndex += 0.5;
                  const shouldInsertEmptyRow = Math.round(runningIndex) % 10 === 0;
                  
                  row = (
                    <React.Fragment key={item.id}>
                      <tr
                        className="border-0"
                        style={{ pageBreakInside: "avoid" }}
                      >
                        <td className="py-0">
                          <table
                            role="presentation"
                            aria-hidden="true"
                            className="w-full border-0 table-fixed"
                            width="595"
                              style={{
                                textAlign: "left",
                                verticalAlign: "top",
                                width: "100%",
                                maxWidth: "100%",
                                backgroundColor: "#ffffff",
                                tableLayout: "fixed",
                              }}
                          >
                            <thead aria-hidden="true" className="hidden">
                              <tr>
                                <th></th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  className="px-0 w-[18px] h-[30px] rounded-sm align-middle"
                                  style={{ verticalAlign: "middle" }}
                                >
                                  {item.is_shopped === 1 ? (
                                    <img
                                      src="/assets/products/check-checked.webp"
                                      alt="Checked"
                                      width={18}
                                      height={18}
                                      className="w-[18px] h-[18px]"
                                    />
                                  ) : (
                                    <img
                                      src="/assets/products/check.webp"
                                      alt="Unchecked"
                                      width={18}
                                      height={18}
                                      className="w-[18px] h-[18px]"
                                    />
                                  )}
                                </td>
                                <td className="p-0 h-[30px] align-middle">
                                  <span className="flex items-center text-body text-brandBlack capitalize pl-2 bg-brandWhite leading-none -mt-[14px]">
                                  {item.quantity && (
                                    <span className="text-base text-brandBlack flex justify-end">
                                        Qty: {item.quantity || 1}x{" "}-{" "}
                                    </span>
                                  )}{truncateString(itemMeta.name, 60)}
                                  </span>
                                </td>
                                <td
                                  valign="top"
                                  className="w-[80px] align-middle text-center p-0"
                                  style={{ verticalAlign: "middle" }}
                                >
                                  {item.quantity && (
                                    <p className="text-base text-black flex justify-end">
                                      Qty: {item.quantity || 1}
                                    </p>
                                  )}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                      {shouldInsertEmptyRow && (
                            <tr>
                              <td style={{ height: "40px", }}></td>
                            </tr>
                          )}
                    </React.Fragment>
                  );
                }

                return row;
              })}
              {isCustomListOdd && (
                  <tr>
                    <td style={{ height: "15px", }}></td>
                  </tr>
                )}
              <tr>
                <td>
                  <table
                    className="w-full border-0 table-fixed"
                    style={{ tableLayout: "fixed" }}
                  >
                    <thead aria-hidden="true">
                      <tr>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {/* {customListItems && customListItems?.length === 8 && (
                            <Box as="div" style={{ height: "20px" }}></Box>
                          )} */}
                          {products && Object.keys(products)?.length > 0 && (
                            <h2 className="text-base text-brandBlack flex items-center mt-2">
                              Category List Item:{" "}
                              <span
                                style={{ paddingLeft: "4px" }}
                                className="font-bold"
                              >
                                {filterType}
                              </span>
                            </h2>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ height: "10px" }}></td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
              {Object.keys(products).map(
                (product: string, productIndex: number) => (
                  <React.Fragment key={`${productIndex}-${product}`}>
                    <tr className="h-[80px]" key={`${productIndex}-${product}`} style={productIndex > 0 ? { marginTop: "16px", pageBreakInside: "avoid" } : {pageBreakInside: "avoid"} }>
                      <td>
                        <table className="w-full border-0 table-fixed" style={{ tableLayout: "fixed" }}>
                          <thead aria-hidden="true">
                            <tr>
                              <th></th>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <h2 className="text-base font-bold text-black">{product}</h2>
                              </td>
                              {/* <td style={{ textAlign: "right" }}  className="text-body text-black">
                                  {Array.isArray(products[product]) && products[product].length} item
                                  {Array.isArray(products[product]) && products[product].length > 1 ? "s" : ""}
                              </td> */}
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <table
                          className="w-full border-0 table-fixed"
                          style={{ tableLayout: "fixed", width: "100%",
                            maxWidth: "100%", }}
                        >
                          <thead aria-hidden="true" className="hidden">
                            <tr>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            {Array.isArray(products[product]) &&
                              products[product].map(
                                (item: any, _index: number) => {
                                  const productQuantity =
                                    shoppingList?.shoppingListProducts?.products?.find(
                                      (product: any) =>
                                        product?.item_id == item.articleNumber
                                    )?.quantity;

                                  const isShoppedCurrentValue =
                                    shoppingList?.shoppingListProducts?.products?.find(
                                      (product: any) =>
                                        product?.item_id == item.articleNumber
                                    )?.is_shopped;

                                    // const indexCount = incrementRunningIndex("product");
                                    // const shouldInsertPageBreak = indexCount % 10 === 0;

                                  return (
                                    <React.Fragment
                                      key={`${item?.articleNumber}-${product}`}
                                    >
                                      <tr style={{ pageBreakInside: "avoid" }}>
                                        <td className="p-0 w-full align-top">
                                          <ProductPrintItems
                                            item={item}
                                            productQuantity={productQuantity}
                                            isShoppedCurrentValue={
                                              isShoppedCurrentValue
                                            }
                                          />
                                        </td>
                                      </tr>
                                      <tr>
                                        <td style={{ height: "8px" }}>
                                          <hr className="border-solid border-grey350" />
                                        </td>
                                      </tr>
                                      {/* {shouldInsertPageBreak && (
                                        <tr>
                                          <td colSpan={999}>
                                            <div className="page-break" />
                                          </td>
                                        </tr>
                                      )} */}
                                    </React.Fragment>
                                  );
                                }
                              )}
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </React.Fragment>
                )
              )}
            </tbody>
          </table>
        </Container>
      </div>
    );
  }
);
export default ProductPrint;