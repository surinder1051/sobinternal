"use client";

import { useEffect, useState, useRef } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import {
  handleRedirectOnMap,
  getStoreHoursForToday,
  formatPhoneNumber,
} from "@/helpers/storeLocatorHelper";
import { GoogleMap } from "@dxp-feed/google-map";
import { IListStores } from "@/utils/redux/storeLocator";
import { grayStyle } from "@/utils/mapStyle";
import { IMarkerType } from "@/utils/types/storeLocator";

interface StoreMapViewProps {
  listStores: IListStores[];
  selectedStore: IListStores;
  scrollRef: React.RefObject<HTMLUListElement>;
  openDialog: () => void;
  setStoreToConfirm: (store: IListStores) => void;
}
interface CustomGoogleMap extends google.maps.Map {
  currentMarkers?: google.maps.Marker[];
}
const StoreMapView: React.FC<StoreMapViewProps> = ({
  listStores,
  selectedStore,
  openDialog,
  setStoreToConfirm,
}) => {
  const [markers, setMarkers] = useState<IMarkerType[]>([]);
  const mapRef = useRef<google.maps.Map | null>(null);
  const openInfoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const markerIcon = "../stores/mapmarker.svg";
  const generateMarkers = (
    locations: IListStores[],
    selectedStore: IListStores
  ) => {
    return locations.map((store) => {
      const lat = parseFloat(store._geoloc?.lat || "0");
      const lng = parseFloat(store._geoloc?.lng || "0");

      if (isNaN(lat) || isNaN(lng)) {
        return null;
      }
      const is24Hours = store?.hours?.is24Hours;
      const storeStatus = is24Hours
        ? "Open today"
        : getStoreHoursForToday(
            store?.hours?.storeHours,
            store?.address?.province
          );
      // Create the marker content
      const markerContent = document.createElement("div");
      markerContent.className = "storeLocator-mapPop";
      markerContent.innerHTML = `
            <div class="storeLocator-header">
              <h1 class="mapPop-heading">${store.locationName}</h1>
              ${
                selectedStore?.storeNumber === store.storeNumber
                  ? `
                <div class="selectedStore">
                  <label class="selectedStore-label">Selected Store</label>
                </div>`
                  : ""
              }
            </div>
            <hr />
            <div class="storeInfo-details">
              <div class="storeInfo-time">
                <span>${storeStatus}</span>
                <span class="storeInfoDote"></span>
              </div>
              <div class="storeInfo-number">
                <a class="storeInfo-tel" href="tel:${store.phoneDetails?.phone || ""}">
                ${formatPhoneNumber(store.phoneDetails?.phone) || "N/A"}
                 </a>
              </div>
            </div>
            <div class="getDirection">
              <button aria-label="Get Direction" class="buttonDirection" id="buttonDirection" type="button">Get Directions</button>
            </div>
            ${
              selectedStore?.storeNumber !== store?.storeNumber
                ? `
              <div class="selectStore">
                <button aria-label="Select this store" class="buttonSelectStore" type="button">Select this store</button>
              </div>`
                : ""
            }
          `;

      // Add event listeners to buttons
      const buttonDirection = markerContent.querySelector(".buttonDirection");
      const buttonSelectStore =
        markerContent.querySelector(".buttonSelectStore");
      if (buttonDirection) {
        buttonDirection.addEventListener("click", () => {
          handleRedirectOnMap(
            store?._geoloc?.lat,
            store?._geoloc?.lng,
            store?.address,
            store?.locationName
          );
        });
      }
      if (buttonSelectStore) {
        buttonSelectStore.addEventListener("click", () => {
          // Open the confirmation dialog
          setStoreToConfirm(store);
          openDialog(); // Open the modal to confirm store selection
        });
      }

      return {
        position: { lat, lng },
        content: markerContent,
      };
    });
  };

  // Adjust map bounds to fit markers
  const fitMapToMarkersWithAnimation = (
    map: google.maps.Map,
    markers: IMarkerType[],
    maxZoom: number
  ) => {
    if (map && markers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      markers.forEach(({ position }) => {
        if (position && position.lat && position.lng) {
          const latLng = new google.maps.LatLng(position.lat, position.lng);
          bounds.extend(latLng);
        }
      });
      map.fitBounds(bounds);
      google.maps.event.addListenerOnce(map, "bounds_changed", () => {
        const currentZoom = map.getZoom();
        if (currentZoom !== undefined && currentZoom > maxZoom) {
          map.setZoom(maxZoom);
        }
      });
    }
  };

  const handleMapLoad = (map: google.maps.Map) => {
    mapRef.current = map;
    (
      map as google.maps.Map & { currentMarkers: google.maps.Marker[] }
    ).currentMarkers = [];
  };

  useEffect(() => {
    if (mapRef.current) {
      const map = mapRef.current as CustomGoogleMap;

      // Clear existing markers
      if (map.currentMarkers) {
        map.currentMarkers.forEach((marker: google.maps.Marker) => {
          marker.setMap(null);
        });
        map.currentMarkers = [];
      }

      if (listStores && listStores.length > 0) {
        // Generate and set new markers
        const generatedMarkers = generateMarkers(
          listStores,
          selectedStore
        ) as IMarkerType[];
        setMarkers(generatedMarkers as IMarkerType[]);

        if (generatedMarkers.length > 0) {
          fitMapToMarkersWithAnimation(map, generatedMarkers, 12);
        }
      } else {
        setMarkers([]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listStores, selectedStore]);

  useEffect(() => {
    if (mapRef.current && markers.length > 0) {
      const map = mapRef.current as CustomGoogleMap;

      // Clear previous markers
      if (map.currentMarkers) {
        map.currentMarkers.forEach((marker: google.maps.Marker) =>
          marker.setMap(null)
        );
        map.currentMarkers = [];
      }

      const newMarkers: google.maps.Marker[] = [];
      // Add the new markers
      markers.forEach((markerData: IMarkerType) => {
        const marker = new google.maps.Marker({
          position: markerData.position,
          map: map,
          icon: markerIcon,
          title: "Sobeys Map Marker",
        });
        // Add the content as an info window
        const infoWindow = new window.google.maps.InfoWindow({
          content: markerData.content,
        });
        marker.addListener("click", () => {
          if (openInfoWindowRef.current === infoWindow) {
            infoWindow.close();
            openInfoWindowRef.current = null;
          } else {
            if (openInfoWindowRef.current) {
              openInfoWindowRef.current.close();
            }
            infoWindow.open(map, marker);
            openInfoWindowRef.current = infoWindow;
          }
          setTimeout(() => {
            const button = document.getElementById("buttonDirection");
            if (button) {
              button.blur(); // Ensure the button doesn't auto-focus
            }
          }, 0);
        });

        newMarkers.push(marker);
      });
      map.currentMarkers = newMarkers;
    }
  }, [markers]);

  if (!selectedStore || !selectedStore._geoloc) {
    return (
      <div className="flex flex-col items-center justify-center h-[764px]">
        <p>Something went wrong! Selected store data is unavailable.</p>
      </div>
    );
  }
  return (
    <Box className="rounded-xl overflow-hidden h-[300px] lgs:h-full mapWrapper bg-grey150">
      <GoogleMap
        center={{
          lat: parseFloat(selectedStore?._geoloc?.lat),
          lng: parseFloat(selectedStore?._geoloc?.lng),
        }}
        zoom={12}
        zoomControl={true}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        styles={grayStyle}
        onLoad={handleMapLoad}
      />
    </Box>
  );
};

export default StoreMapView;
