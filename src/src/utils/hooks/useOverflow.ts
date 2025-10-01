import { useEffect, useState } from "react";
 
export const useOverflow = (selectors: string[], heights: number[]) => {
  const [overflowingItems, setOverflowingItems] = useState<Record<string, boolean>>({});
 
  useEffect(() => {
    console.log('re-render');
    const checkOverflow = () => {
      console.log('inside function');
      const newStates: Record<string, boolean> = {};
 
      selectors.forEach((selector, index) => {
        const el = document.querySelector(selector) as HTMLDivElement | null;
        if (el) {
          newStates[selector] = el.scrollHeight > heights[index];
        }
      });
 
      setOverflowingItems((prev) => {
        // Only update state if there's a change (prevents infinite loop)
        return JSON.stringify(prev) === JSON.stringify(newStates) ? prev : newStates;
      });
    };
 
    checkOverflow(); // Initial check
 
    // 🔹 MutationObserver to detect content changes
    const observers: MutationObserver[] = [];
 
    selectors.forEach((selector) => {
      const el = document.querySelector(selector) as HTMLDivElement | null;
      if (el) {
        const observer = new MutationObserver(() => {
          checkOverflow(); // Recalculate on content change
        });
 
        observer.observe(el, { childList: true, subtree: true, characterData: true });
        observers.push(observer);
      }
    });
 
    return () => {
      observers.forEach((observer) => observer.disconnect()); // Cleanup on unmount
    };
  }, [selectors, heights]); // ✅ Dependencies fixed
 
  return overflowingItems;
};
 
 