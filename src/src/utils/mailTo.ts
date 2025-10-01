import {
    checkOfferIdentifier,
    getPromotionPice,
    showPromotionsAlgolia,
  } from "@/helpers/shoppingListHelper";
  import { PromotionKeys, TPromotionKeys } from "./constant";
  
  /**
   *
   * @param product - Productinfo from Algolia
   * @param promotionSalePrice product details with promotion price or []
   * @returns returns the final sale price based on promotion and member type
   */
  const pickFinalSalePrice = (product: any, promotionSalePrice: any[]) => {
    const offer = promotionSalePrice?.[0];
    if (!offer) return product?.price;
  
    if (offer.memberType?.includes("Y")) {
      if (checkOfferIdentifier(offer.offerIdentifier)) {
        if (offer.newMemberType === "N") return offer.salePrice;
        if (offer.newMemberType === "Y") return parseFloat(offer.newMemberPrice);
        if (offer.salePrice) return offer.salePrice;
        return offer.memberPrice;
      } else {
        return offer.memberPrice;
      }
    } else {
      return offer.salePrice ?? product?.price;
    }
  };
  /**
   *
   * @param product - Productinfo from Algolia
   * @param promotionSalePrice Product details with promotion price or []
   * @returns string - Promotion points if applicable, otherwise undefined
   */
  const getPromotionPoints = (
    product: any,
    promotionSalePrice: any[],
    searchDropdown: any
  ) => {
    const offer = promotionSalePrice?.[0];
    if (
      (offer?.rewardType === 7 || offer?.rewardType === 2) &&
      ![3, 4].includes(offer?.offerType) &&
      offer?.memberPrice &&
      (!searchDropdown?.dropdown?.hidePromotions ||
        !searchDropdown?.dropdown?.hideallpromotions)
    ) {
      const key = offer?.offerType
        ? PromotionKeys[offer.offerType as TPromotionKeys]
        : undefined;
      const dropdownValue = key ? searchDropdown?.dropdown?.[key] : [];
  
      if (
        showPromotionsAlgolia(
          product?.hidePromotions,
          dropdownValue as string[],
          product.storeId
        )
      ) {
        return `SCENE+ ${Number(offer.memberPrice)} Points`;
      }
    }
    return undefined;
  };
  /**
   * Function to safely parse the meta name from a product
   * @param meta
   * @returns name of product from custom list or "Unknown Item" if parsing fails
   */
  const safelyParseMetaName = (meta: string) => {
    try {
      return JSON.parse(meta)?.name || "Unknown Item";
    } catch (e) {
      console.warn("Error parsing item meta:", e);
      return "Unknown Item";
    }
  };
  /**
   * Function to handle the email sharing of the shopping list
   */
  export const openMailToView = async (
    recipientMail: any,
    products: any,
    custom: any,
    filterType: any,
    shoppingList: any,
    searchDropdown: any
  ) => {
    const subject = "Inquiry from website";
    let body = "";
  
    body += "[FPO] Your Personalized Shopping List is Ready!\n\n";
    body +=
      "Below, you'll find your customized shopping list, neatly organized by category to help you navigate Sobeys effortlessly. Check off items as you shop, and don’t forget to take advantage of exclusive special offers and Scene+ points on select products. Happy shopping!\n\n";
  
    // Add custom list items if present
    if (custom?.length > 0) {
      body += `Custom List - ${custom.length} item${custom.length > 1 ? "s" : ""}\n\n`;
      custom.forEach((item:any) => {
        const itemName = item?.meta
          ? safelyParseMetaName(item.meta)
          : "Unknown Item";
        body += `   • ${itemName}\n`;
      });
      body += "_____________________________________________________________________________________________________________\n\n";
    }
  
    // Process categorized list
    body += `Category List Item: ${filterType} \n`;
    Object.entries(products as [string, any[]][]).forEach(
      ([key, categoryItems]: [string, any[]]) => {
        const categoryName = key === "No Category Items" ? "Other" : key;
        body += `\n${categoryName} - ${categoryItems.length} item${categoryItems.length > 1 ? "s" : ""}\n\n`;
  
        categoryItems.forEach((product) => {
          const { name: productName, objectID, price: actualPrice, uom } = product;
          const promotionSalePrice = getPromotionPice([product]);
  
          const promotionPoints = getPromotionPoints(
            product,
            promotionSalePrice,
            searchDropdown
          )
          const matchedItem = shoppingList?.products?.find(
            (item:any) => item.item_id === objectID
          );
          const quantity = matchedItem?.quantity || 1;
  
          const salePrice = pickFinalSalePrice(product, promotionSalePrice);
          const uomSuffix = uom === "KG" ? "/kg" : "";
  
          const showReduced =
            promotionSalePrice?.length > 0 &&
            checkOfferIdentifier(promotionSalePrice[0]?.offerIdentifier) &&
            salePrice < actualPrice &&
            showPromotionsAlgolia(
              product?.hidePromotions,
              (searchDropdown?.dropdown?.[
                PromotionKeys[
                promotionSalePrice[0]?.offerType as TPromotionKeys
                ]
              ] ?? []) as string[],
              product.storeId
            );
  
          // Build product info in email body
          body += `• ${productName}\n`;
          if (promotionPoints) body += `    • ${promotionPoints}\n`;
          body += `    • Qty: ${quantity}x\n`;
          body += showReduced
            ? `    • Price: $${actualPrice.toFixed(2)} reduced to $${salePrice.toFixed(2)}${uomSuffix}\n\n`
            : `    • Price: $${salePrice.toFixed(2)}${uomSuffix}\n\n`;
        });
  
        body += "_____________________________________________________________________________________________________________\n\n";
      });
  
    // Trigger default mail client
    window.location.href = `mailto:${encodeURIComponent(recipientMail)}?&subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };