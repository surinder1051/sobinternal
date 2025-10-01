import React from "react";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { promotionMapping } from "@/utils/promotions";

interface ProductPrintItemsProps {
  item: {
    brand?: string;
    name?: string;
    salePrice?: number;
    price?: number;
  };
  productQuantity: number;
  isShoppedCurrentValue: number;
}

const ProductPrintItems: React.FC<ProductPrintItemsProps> = ({
  item,
  productQuantity,
  isShoppedCurrentValue,
}) => {
  console.log("inside the Product Print Items=>", item);
  const [promotionsItemsData, setPromotionsItemsData] = useState<any>([]);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const newitems = [item]
      const data = await promotionMapping([newitems]);
      setPromotionsItemsData(data);
      // console.log("promotionsItemsData===>", data);
      return data;
    } catch (error: Error | any) { 
      console.error(error, ">>>>error");
      setError(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [item]);

  console.log("promotionsItemsData inside the Product Print Items===>", promotionsItemsData);

  return (
    <table
    style={{
      width: "100%",
      maxWidth: "595px",
      backgroundColor: "#ffffff",
      borderCollapse: "collapse",
      tableLayout: "fixed",
      fontFamily: "Arial, sans-serif",
      fontSize: "12px",
      color: "#000",
    }}
  >
    <thead style={{ display: "none" }}>
      <tr>
        <th></th>
        <th></th>
        <th></th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr style={{ verticalAlign: "top" }}>
        {/* Checkbox */}
        <td
          style={{
            width: "26px",
            padding: "5px 0",
            textAlign: "center",
            verticalAlign: "middle",
            border: "none",
          }}
        >
          <img
            src={
              isShoppedCurrentValue === 1
                ? "/assets/products/check-checked.webp"
                : "/assets/products/check.webp"
            }
            width="18"
            height="18"
            style={{ width: "18px", height: "18px" }}
          />
        </td>
  
        {/* Product Info */}
        <td
          style={{
            width: "270px",
            padding: "0 0 8px 8px",
            verticalAlign: "top",
            border: "none",
          }}
        >
          {item?.brand ? (
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "2px",
                textTransform: "capitalize",
                fontSize: "13px",
              }}
            >
              {item?.brand}
            </div>
          ) : (
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "2px",
                textTransform: "capitalize",
                fontSize: "13px",
              }}
            >
              {"--"}
            </div>
          )}
          {item?.name ? (
            <div style={{ fontSize: "12px" }}>
              {item.name.length > 40
                ? `${item.name.slice(0, 40)}...`
                : item?.name ?? "--"}
            </div>
          ):(
            <div style={{ fontSize: "12px" }}>
              {"--"}
            </div>
          )}
        </td>
  
        {/* Quantity */}
        <td
          style={{
            width: "80px",
            textAlign: "center",
            verticalAlign: "middle",
            paddingBottom: "8px",
            border: "none",
            fontSize: "14px",
          }}
        >
          {productQuantity && <div>Qty: {productQuantity || 1}x</div>}
        </td>
  
        {/* Price */}
        <td
          style={{
            width: "110px",
            textAlign: "right",
            verticalAlign: "middle",
            paddingBottom: "8px",
            border: "none",
          }}
        >
          <div>
            {/* <div
              style={{
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              {item?.salePrice !== undefined && `$${item.salePrice}`}
            </div> */}
            {(item?.salePrice ?? 0) !== (item?.price ?? 0) && (
              <div style={{ fontSize: "12px", color: "#000" }}>
                {/* <div style={{ textDecoration: "line-through" }}> */}
                <div>
                  {`$${item?.price}`}
                </div>
              </div>
            )}
          </div>
        </td>
      </tr>
    </tbody>
  </table>  
  );
};

export default ProductPrintItems;