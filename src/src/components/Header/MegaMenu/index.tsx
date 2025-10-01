"use client";
import { useState, useEffect, ReactNode, useCallback, memo } from "react";
import Link from "@/components/Link";
import { addDataLayer } from "@/helpers/dataLayer";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { usePathname } from "next/navigation";
import {
  extractCategoryParts,
  formatCategoryPartForURL,
} from "@/helpers/productsFilterHelper";
import { fetchAvailableProductCategoriesForStore } from "@/services/algolia";

interface MenuItem {
  label: string;
  level?: number;
  link?: string;
  sameLevel?: boolean;
  children?: MenuItem[];
  hasSameLevel?: boolean;
  isViewAll?: boolean;
  target?: string;
  tags?: string[];
  title?: string;
  isDropdown?: boolean;
  dropdown?: any[];
  sameLevelList?: boolean;
}

interface NavigationMenuTriggerProps {
  children: ReactNode;
  className?: string;
  isOpen?: boolean;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  level?: number;
}

const NavigationMenuTrigger: React.FC<NavigationMenuTriggerProps> = memo(
  ({ children, className, isOpen, onClick, level }) => (
    <button
      className={`menu-trigger ${isOpen ? `${!level ? "active" : `active-${level}`}` : ""} ${className || ""}`}
      aria-label={`click to ${children}`}
      onClick={(event) => {
        let levelDup: number = level as number;

        if (isOpen) {
          document.querySelectorAll(".menu-display-none").forEach((el) => {
            el.classList.remove("menu-display-none");
          });
        } else {
          while (--levelDup) {
            const elements = document.getElementsByClassName(
              `active-${levelDup}`
            );
            for (let i = 0; i < elements.length; i++) {
              elements[i].classList.add("menu-display-none");
            }
          }
        }
        onClick(event);
      }}
    >
      {children}
    </button>
  )
);

interface NavigationMenuContentProps {
  children: ReactNode;
  className?: string;
  isOpen: boolean;
}

const NavigationMenuContent: React.FC<NavigationMenuContentProps> = memo(
  ({ children, className, isOpen }) =>
    isOpen ? (
      <div className={`menu-content ${className}`}>{children}</div>
    ) : null
);

interface NavigationMenuItemProps {
  id: string;
  children?: ReactNode;
  label: string;
  isDropdown?: boolean;
  className?: string;
  link?: string;
  openItems: Record<string, boolean>;
  setOpenItems: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  closeAll: ({ allowPanel }: { allowPanel?: boolean }) => void;
  haveSameLevel: boolean;
  target?: string;
  isViewAll?: boolean;
  hasNestedChildren: boolean; // Renamed from isLastChildElement
}

const NavigationMenuItem: React.FC<NavigationMenuItemProps> = memo(
  ({
    id,
    children,
    label,
    link,
    isDropdown,
    openItems,
    className,
    isViewAll,
    setOpenItems,
    closeAll,
    target,
    haveSameLevel,
    hasNestedChildren,
  }) => {
    const isOpen = openItems[id] || false;
    const level = id.split("-").length;
    const { uid: Uid } = useAppSelector((state) => state.gigyaslice);

    const toggleOpen = useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();

        addDataLayer({
          event: "nav_header",
          click_text: label,
          click_url: link ?? "",
          page_title: document.title,
        });

        sendSalesforceInteraction({
          name: "nav_click",
          banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
          clickText: label,
          clickUrl: link ? link : null,
          screenClass: window?.location?.href,
          screenName: document.title,
          isAnonymous: Uid ? 0 : 1,
          gigyaUid: Uid,
          utmSource: getUTMParameter("utm_source"),
          utmMedium: getUTMParameter("utm_medium"),
          utmCampaign: getUTMParameter("utm_campaign"),
        });

        setOpenItems((prev) => {
          const newOpenItems: Record<string, boolean> = {};
          const currentPath = id.split("-");
          const parentKey = currentPath.slice(0, -1).join("-");
          const isTopLevel = currentPath.length === 2;

          if (isTopLevel) {
            return { [id]: !isOpen };
          }

          Object.keys(prev).forEach((key) => {
            if (key.startsWith(parentKey)) {
              newOpenItems[key] = prev[key];
            }
          });

          Object.keys(prev).forEach((key) => {
            const keyPath = key.split("-");
            const isSameLevel = keyPath.length === currentPath.length;
            const isSibling = key.startsWith(parentKey) && key !== id;

            if (isSameLevel && isSibling) {
              newOpenItems[key] = false;
            }
          });

          return { ...newOpenItems, [id]: !isOpen };
        });
      },
      [id, isOpen, label, link, Uid, setOpenItems]
    );

    const pathname = usePathname();

    const handleLinkClick = useCallback(
      (label: string) => {
        if (
          !pathname.includes("/offers") &&
          label?.toLowerCase()?.includes("offers")
        )
          localStorage.setItem("offerIndex", "0");

        addDataLayer({
          event: "nav_header",
          click_text: label,
          click_url: link ?? "",
          page_title: document.title,
        });
        sendSalesforceInteraction({
          name: "nav_click",
          banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
          clickText: label,
          clickUrl: link ? link : null,
          screenClass: window?.location?.href,
          screenName: document.title,
          isAnonymous: Uid ? 0 : 1,
          gigyaUid: Uid,
          utmSource: getUTMParameter("utm_source"),
          utmMedium: getUTMParameter("utm_medium"),
          utmCampaign: getUTMParameter("utm_campaign"),
        });
        closeAll({ allowPanel: true });
      },
      [label, link, Uid, closeAll]
    );

    // Handle keyboard navigation for accessibility
    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLDivElement>) => {
        const menuRoot = e.currentTarget.closest(".menu-content");
        const isTab = e.key === "Tab";
        if (!menuRoot || !isTab) return;
        const focusable = menuRoot.querySelectorAll<HTMLElement>(
          'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          closeAll({ allowPanel: true });
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          closeAll({ allowPanel: true });
          e.preventDefault();
        }
      },
      [closeAll]
    );

    return (
      <div
        className={`menu-item ${className || ""} ${isDropdown ? "dropdown" : ""} ${haveSameLevel ? "is-parent" : ""}`}
        onKeyDown={handleKeyDown}
      >
        {isDropdown ? (
          <>
            <NavigationMenuTrigger
              onClick={toggleOpen}
              isOpen={isOpen}
              level={level}
              className={`menu-button-level-${level}`}
            >
              {label}
            </NavigationMenuTrigger>
            <NavigationMenuContent
              isOpen={isOpen}
              className={`menu-content-level-${level}`}
            >
              {children}
            </NavigationMenuContent>
          </>
        ) : (
          <Link
            href={link || "#"}
            target={target}
            aria-label={`click to ${label}`}
            prefetch={false}
            className={`menu-link menu-link-level-${level} ${isDropdown && haveSameLevel ? "no-icon" : ""} ${isViewAll ? "view-all-link" : ""}`}
            onClick={() => handleLinkClick(label)}
          >
            {label}
          </Link>
        )}
      </div>
    );
  }
);

interface NavigationMenuListProps {
  items: MenuItem[];
  parentId: string;
  className?: string;
  openItems: Record<string, boolean>;
  setOpenItems: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  level: number;
  closeAll: ({ allowPanel }: { allowPanel?: boolean }) => void;
  isChild: boolean;
}

const NavigationMenuList: React.FC<NavigationMenuListProps> = memo(
  ({
    items,
    parentId,
    openItems,
    className,
    setOpenItems,
    level,
    closeAll,
  }) => {
    return (
      <ul className={`menu-list ${className || ""}`}>
        {items.map((item, index) => (
          <li
            key={`${parentId}-${index}`}
            id={`menu-item-${index + 1}`} //for guidance
            className={`${item.sameLevel ? "same-level-child" : "mega-menu-items"} menu-item-list-level-${level}${index !== 0 ? ` top-level-1` : ""}`}
          >
            <NavigationMenuItem
              id={`${parentId}-${index}`}
              className={`menu-item-level-${level}`}
              label={item.label}
              link={item?.link}
              isDropdown={!!item.children?.length}
              openItems={openItems}
              setOpenItems={setOpenItems}
              closeAll={closeAll}
              haveSameLevel={!!item.hasSameLevel}
              isViewAll={item?.isViewAll}
              hasNestedChildren={!!item?.children?.length}
              target={item?.target ?? "_self"}
            >
              {item.children && (
                <NavigationMenuList
                  items={item.children}
                  parentId={`${parentId}-${index}`}
                  openItems={openItems}
                  setOpenItems={setOpenItems}
                  level={level + 1}
                  closeAll={closeAll}
                  isChild={true} // `isChild` prop seems unused in `NavigationMenuList` body
                />
              )}
            </NavigationMenuItem>
          </li>
        ))}
      </ul>
    );
  }
);

interface NavigationMenuProps {
  menuData: MenuItem[];
  className?: string;
  setIsPanelOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}

const NavigationMenu: React.FC<NavigationMenuProps> = memo(
  ({ menuData, className, setIsPanelOpen }) => {
    const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

    const closeAll = useCallback(
      ({ allowPanel }: { allowPanel?: boolean }) => {
        if (allowPanel && setIsPanelOpen) {
          setIsPanelOpen(false);
        }
        setOpenItems({});
      },
      [setIsPanelOpen]
    );

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        const targetElement = event.target as HTMLElement;
        if (
          !targetElement.closest(".navigation-menu") &&
          !targetElement.closest(".menu-trigger")
        ) {
          closeAll({ allowPanel: false });
        }
      };

      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }, [closeAll]);

    return (
      <nav className={`relative navigation-menu ${className || ""}`}>
        <NavigationMenuList
          items={menuData}
          parentId="root"
          openItems={openItems}
          setOpenItems={setOpenItems}
          level={1}
          closeAll={closeAll}
          isChild={false}
        />
      </nav>
    );
  }
);

// Helper function moved outside the component to avoid re-creation on every render
const recursiveMenuBuilder = (navInfo: any[], level = 1): MenuItem[] => {
  return navInfo.flatMap((doc) => {
    let link = doc?.link;
    // Check if the link points to a category, only then modify it
    if (link?.includes("/products/category/")) {
      const rawParts = extractCategoryParts(link);
      const formattedParts = rawParts.map(formatCategoryPartForURL);
      link = `/products/category/${formattedParts.join("/")}`;
    }

    const currentItem: any = {
      label: doc.label || doc?.title,
      hasSameLevel: !!doc?.sameLevelList,
      // link: doc?.link,
      link: link,
      level,
      target: doc?.target,
    };

    if (doc?.isDropdown) {
      let childItems = recursiveMenuBuilder(
        doc.dropdown,
        level + (doc.sameLevelList ? 0 : 1)
      );

      // If the current item has a link and children, add a "View All" child item
      if (doc.link) {
        childItems = [
          {
            label: `View All ${doc.label || doc?.title}`,
            // link: doc.link,
            link: link,
            isViewAll: true,
            level: level + 1,
          },
          ...childItems,
        ];
      }

      return doc.sameLevelList
        ? [
            currentItem,
            ...childItems.map((child) => ({ ...child, sameLevel: true })),
          ]
        : [{ ...currentItem, children: childItems }];
    }

    return currentItem;
  });
};

interface MegaMenuProps {
  setIsPanelOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  headerData: any;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ setIsPanelOpen, headerData }) => {
  const [navigationData, setNavigationData] = useState<MenuItem[]>([]);
  const { storeID } = useStoreDetails();

  useEffect(() => {
    if (headerData?.dropdown) {
      const region = JSON.parse(localStorage.getItem("storeRegion") || "{}");

      const updateNavigation = async () => {
        const productCategories =
          await fetchAvailableProductCategoriesForStore(storeID);
        let dropdownData = [...headerData.dropdown];

        dropdownData = dropdownData?.map((section) => {
          if (
            section?.title === "Shop By Department" &&
            Array.isArray(section?.dropdown)
          ) {
            const updatedDropdown = section?.dropdown
              ?.map(
                (subSection: {
                  label: string;
                  link?: string;
                  dropdown: any[];
                }) => {
                  if (
                    (subSection?.label === "Grocery" ||
                      subSection?.label === "Home, Wellness & Beauty") &&
                    Array.isArray(subSection?.dropdown)
                  ) {
                    const filteredDropdown = subSection?.dropdown?.filter(
                      (item) => {
                        const children = item.dropdown;
                        if (
                          Array.isArray(item?.tags) &&
                          item?.tags.includes(region)
                        ) {
                          return false;
                        }
                        if (
                          !item?.link ||
                          !item?.link.includes("/products/category")
                        ) {
                          return true;
                        }

                        let parentCategory: string | null = null;
                        if (item?.link?.includes("/products/category")) {
                          const parts = item.link
                            .split("/products/category/")[1]
                            ?.split("/");
                          if (parts?.length) {
                            parentCategory = decodeURIComponent(
                              parts[0].replace(/__/g, " ")
                            );
                          }
                        }
                        if (
                          !parentCategory ||
                          !Object.keys(productCategories).includes(
                            parentCategory
                          )
                        ) {
                          return false;
                        }
                        if (Array.isArray(children)) {
                          const validChildren =
                            productCategories[parentCategory];
                          item.dropdown =
                            children?.filter((child: any) => {
                              let childCategory: string | null = null;
                              if (child?.link?.includes("/products/category")) {
                                const parts = child.link
                                  .split("/products/category/")[1]
                                  ?.split("/");
                                if (parts?.length > 1) {
                                  childCategory = decodeURIComponent(
                                    parts[1].replace(/__/g, " ")
                                  );
                                }
                              }
                              return (
                                childCategory &&
                                validChildren.includes(childCategory)
                              );
                            }) ?? [];
                        }

                        return true;
                      }
                    );
                    if (filteredDropdown.length === 0) {
                      return null;
                    }
                    return {
                      ...subSection,
                      dropdown: filteredDropdown,
                    };
                  }
                  return subSection;
                }
              )
              ?.filter(Boolean);
            return {
              ...section,
              dropdown: updatedDropdown,
            };
          }
          return section;
        });

        setNavigationData(recursiveMenuBuilder(dropdownData));
      };

      if (storeID) updateNavigation(); // invoke the async function
    }
  }, [headerData, storeID]);

  return (
    <div className="block lg:flex navbar navbar-expand-lg component_mega_menu bg-brandWhite h-auto px-6 lg:p-0 max-w-[100%]  lg:max-w-full relative">
      <NavigationMenu
        className="flex flex-row w-full pt-[7px] pb-[5px]"
        menuData={navigationData}
        setIsPanelOpen={setIsPanelOpen}
      />
    </div>
  );
};

export default MegaMenu;
