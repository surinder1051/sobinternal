import { useRef } from "@/utils/hooks/reactUseCustomHooks";

const useAccessibility = () => {
  const rightColumnRef = useRef<HTMLDivElement | null>(null);
  const leftColumnRef = useRef<HTMLDivElement | null>(null);

  const handleTab = (e: React.KeyboardEvent) => {
    if (!rightColumnRef.current) return;

    const focusableElements =
      rightColumnRef.current.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    const secondLast = focusableElements[focusableElements.length - 2];

    if (["Tab", "9"].includes(e.key)) {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (
        !e.shiftKey &&
        (document.activeElement === last ||
          document.activeElement === secondLast)
      ) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return {
    leftColumnRef,
    rightColumnRef,
    handleTab,
  };
};

export default useAccessibility;
