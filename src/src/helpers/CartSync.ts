// components/UnsavedChangesPrompt.js
"use client"; // This is a client component since it uses browser events

import { useEffect } from "react";

const CartSync = () => {
  // useEffect(() => {
  //   const handleBeforeUnload = (event) => {
  //     if (hasUnsavedChanges) {
  //       // Standard message (browsers override custom messages for security)
  //       event.preventDefault();
  //       event.returnValue = 'Are you sure you want to leave? Changes might not be saved.';
  //       return event.returnValue;
  //     }
  //   };

  //   // Add event listener when component mounts
  //   window.addEventListener('beforeunload', handleBeforeUnload);

  //   // Clean up event listener when component unmounts
  //   return () => {
  //     window.removeEventListener('beforeunload', handleBeforeUnload);
  //   };
  // }, [hasUnsavedChanges]); // Re-run effect if hasUnsavedChanges changes

  return null; // This component doesn't render anything visible
};

export default CartSync;
