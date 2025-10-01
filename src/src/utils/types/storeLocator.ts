export interface IHoliday {
  holidayName: string;
  holidayDate: string;
  isRecurring: string;
  isClosed: boolean;
  openTime: string;
  closeTime: string;
  dayOfWeek: string;
  formattedDate: string;
  monthName: string;

  [key: string]: any;
}
export interface ILocationSuggestion {
  description: string; // Full description of the place
  place_id: string; // Unique place identifier
  latitude: number; // Latitude coordinate
  longitude: number; // Longitude coordinate
  [key: string]: any;
}
export interface IDepartment {
  type: string;
  showDepartmentDetails: boolean;
  showCustomCTA: boolean;
  phone: string;
  fax: string;
  email: string;
  tollFreePhone: string;
  licenseNumber: string;
  manager: {
    name: string;
    photo: string;
    proprietor: {
      name: string;
      address: {
        address1: string;
        street: string;
        city: string;
        province: string;
        postalCode: string;
      };
      contact: {
        phone: string;
        VP: string;
      };
    };
  };
  is24h: boolean;
  hours: Record<string, string>; // Supports dynamic keys for days or holidays
  exceptionHours: {
    holiday: {
      name: string;
      date: string;
      isRecurring: string;
      isClosed: string;
      openTime: string;
      closeTime: string;
    };
  };
  description: string;
  certificate: string;
  ctaText: string;
  ctaURL: string;
  ariaLabel: string;

  // Dynamic parameters for any additional fields
  [key: string]: any;
}
export interface IMarkerType {
  position: {
    lat: number;
    lng: number;
  };
  content: Record<string, any>;
  [key: string]: any;
}
export interface StoreData {
  _geoloc?: {
    lat: number;
    lng: number;
  };
  [key: string]: unknown;
}