export const getOpeningHoursForMeta = (
  data: Record<string, string>
): string[] => {
  if (!data || Object.keys(data).length === 0) return [];
  const dayMap: Record<string, string> = {
    MONDAY: "Mo",
    TUESDAY: "Tu",
    WEDNESDAY: "We",
    THURSDAY: "Th",
    FRIDAY: "Fr",
    SATURDAY: "Sa",
    SUNDAY: "Su",
  };

  const orderedDays = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
  ];

  const formatTime = (time: string): string | null => {
    try {
      const [hour, minute] = time.split(":");
      if (!hour || !minute) return null;

      let h = parseInt(hour, 10);
      const isPM = time.toUpperCase().includes("PM");

      if (isNaN(h)) return null;

      if (isPM && h !== 12) h += 12;
      if (!isPM && h === 12) h = 0;

      const formattedMin = minute.replace(/\D/g, "");
      if (formattedMin.length !== 2) return null;

      return `${h.toString().padStart(2, "0")}:${formattedMin}`;
    } catch {
      return null;
    }
  };

  return orderedDays.map((day) => {
    const rangeRaw = data[day];
    if (!rangeRaw || typeof rangeRaw !== "string") {
      return `${dayMap[day]} closed`;
    }

    const range = rangeRaw.toUpperCase().replace(/\./g, "");
    if (!range.includes(" TO ")) {
      return `${dayMap[day]} closed`;
    }

    const [startRaw, endRaw] = range.split(" TO ");
    const start = formatTime(startRaw.trim());
    const end = formatTime(endRaw.trim());

    if (!start || !end) {
      return `${dayMap[day]} closed`;
    }

    return `${dayMap[day]} ${start}-${end}`;
  });
};

export const getSchemaData = async (storedata: any) => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: `${storedata?.locationName}`,
    image: `${storedata?.featuredImage || ""}`,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/stores/${storedata?.slug}`,
    description: `${storedata?.metaDescription}`,
    telephone: `${storedata?.phoneDetails?.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${storedata?.address?.address1}`,
      addressLocality: `${storedata?.address?.city}`,
      addressRegion: `${storedata?.address?.province}`,
      postalCode: `${storedata?.address?.postalCode}`,
      addressCountry: "CA",
    },
    manager: {
      "@type": "Person",
      name: `${storedata?.management?.storeManager}`,
    },
    openingHours: getOpeningHoursForMeta(storedata?.hours?.storeHours) || [],
  };
  return schemaData;
};
