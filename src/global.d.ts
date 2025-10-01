export {};

declare global {
  interface Window {
    google: any; // Replace `any` with the specific type if you know it.
    googlePlacesScriptLoaded;
  }
}
