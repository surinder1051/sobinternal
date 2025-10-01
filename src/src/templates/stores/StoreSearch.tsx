"use client";
import { useState, useRef, useEffect } from "@/utils/hooks/reactUseCustomHooks";
import { Button, Text, Input, Box } from "@dxp-feed/ui";
import { PlaceSuggestion } from "@/helpers/storeLocatorHelper";
import Loader from "@/components/Loader";

interface StoreSearchProps {
  searchTerm: string;
  suggestionOpen: boolean;
  suggestedLocations: PlaceSuggestion[];
  selectedLocation: PlaceSuggestion | null;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  setSuggestionOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleSuggestionSearch: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSuggestedStoreSelection: (location: PlaceSuggestion) => void;
  handleFindByMyLocation: () => void;
  handleSelectLocation: () => void;
  suggestionsLoading: boolean;
  handleClearSelectedLocation: () => void;
}

const StoreSearch: React.FC<StoreSearchProps> = ({
  searchTerm,
  suggestionOpen,
  suggestedLocations,
  selectedLocation,
  setSuggestionOpen,
  handleSuggestionSearch,
  handleSuggestedStoreSelection,
  handleFindByMyLocation,
  handleSelectLocation,
  suggestionsLoading,
  handleClearSelectedLocation,
}) => {
  const [activeSuggestionIndex, setActiveSuggestionIndex] =
    useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleBlur = () => {
    setTimeout(() => {
      setSuggestionOpen(false);
      setActiveSuggestionIndex(-1);
    }, 150);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestionOpen || suggestedLocations.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev < suggestedLocations.length - 1 ? prev + 1 : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev > 0 ? prev - 1 : suggestedLocations.length - 1
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeSuggestionIndex >= 0) {
        handleSuggestedStoreSelection(
          suggestedLocations[activeSuggestionIndex]
        );
        setSuggestionOpen(false);
        setActiveSuggestionIndex(-1);
      } else if (selectedLocation) {
        handleSelectLocation();
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      setSuggestionOpen(false);
      setActiveSuggestionIndex(-1);
    }
  };

  useEffect(() => {
    if (!suggestionOpen) {
      setActiveSuggestionIndex(-1);
    }
  }, [suggestionOpen]);

  return (
    <Box
      className="lgs:py-3 py-4 lgs:pb-6 lgs:flex  justify-center items-center relative border-b-[1px] border-grey350 lgs:mb-6 mb-4"
      id="store_search"
    >
      <div className="relative lgs:w-[464px] w-full lgs:mb-0 mb-3">
        <Input
          type="text"
          ref={inputRef}
          value={searchTerm}
          placeholder="Enter a postal code or address"
          className="py-2 h-10 pr-7 border-grey350 rounded placeholder-[#313131] w-full outline-none"
          onChange={handleSuggestionSearch}
          onBlur={handleBlur}
          onFocus={() => {
            if (searchTerm.trim()) {
              setSuggestionOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          aria-autocomplete="list"
          aria-controls="store-search-listbox"
          aria-expanded={suggestionOpen}
          aria-activedescendant={
            activeSuggestionIndex >= 0
              ? `store-search-option-${suggestedLocations[activeSuggestionIndex]?.place_id}`
              : undefined
          }
          role="combobox"
          aria-haspopup="listbox"
        />
        {searchTerm ? (
          <button
            className="text-brandBlack hover:text-gray-800 absolute right-3 top-1/2 -translate-y-1/2 font-bold"
            onClick={() => {
              handleClearSelectedLocation();
            }}
            aria-label="Clear search input"
            type="button"
          >
            ✕
          </button>
        ) : (
          <Text
            as="span"
            className="icon-search absolute right-1 top-1/2 bg-brandWhite px-2 -translate-y-1/2 text-brandBlack text-xl"
            aria-hidden="true"
          />
        )}
        {suggestionOpen && (
          <ul
            id="store-search-listbox"
            role="listbox"
            className="absolute z-10 bg-brandWhite border border-grey350 w-full mt-1 rounded shadow-lg max-h-60 overflow-auto"
            tabIndex={-1}
          >
            {suggestionsLoading ? (
              <li
                className="px-4 text-gray-500 cursor-default flex justify-center items-center py-4"
                role="alert"
                aria-live="assertive"
              >
                <Loader className="h-5 w-5" />
              </li>
            ) : suggestedLocations.length > 0 ? (
              suggestedLocations.map((location, index) => {
                const isActive = index === activeSuggestionIndex;
                return (
                  <li
                    id={`store-search-option-${location.place_id}`}
                    key={location.place_id}
                    role="option"
                    aria-selected={isActive}
                    tabIndex={0}
                    className={`block w-full px-4 py-2 cursor-pointer text-left text-body leading-normal ${
                      isActive ? "bg-grey150" : ""
                    }`}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      handleSuggestedStoreSelection(location);
                      setSuggestionOpen(false);
                      setActiveSuggestionIndex(-1);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSuggestedStoreSelection(location);
                        setSuggestionOpen(false);
                        setActiveSuggestionIndex(-1);
                      }
                    }}
                  >
                    {location.description}
                  </li>
                );
              })
            ) : (
              <li
                className="px-4 py-2 text-gray-500 cursor-default"
                role="alert"
                aria-live="polite"
              >
                No address found
              </li>
            )}
          </ul>
        )}
      </div>
      <Box className="flex 2xs:flex-row flex-col 2xs:items-center [&_button:disabled]:!text-[#2d2d2d]">
        <Button
          className={`font-normal !text-brandWhite text-body py-[6px] px-6 hover:!text-brandBlack focus-within:!text-brandBlack lgs:ml-6 min-h-10 ${
            !selectedLocation ? "cursor-not-allowed opacity-50" : ""
          }`}
          onClick={() => {
            handleSelectLocation();
          }}
          aria-label="Search"
          disabled={!selectedLocation}
        >
          Search
        </Button>
        <Text as="span" className="px-3 text-center">
          or
        </Text>
        <Button
          variant="outline"
          className="text-body font-normal py-[6px] flex gap-2 pr-6 pl-4 min-h-10"
          onClick={handleFindByMyLocation}
          aria-label="Find my current location"
          type="button"
        >
          <Text as="span" className="icon-map text-base"></Text>
          Find my current location
        </Button>
      </Box>
    </Box>
  );
};

export default StoreSearch;
