import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

/** Bindable business identity literals (managed by jamstacks/setup.json). */
export const venueName: string = config.name;
const nameWords = venueName.replace(/&/g, ' ').trim().split(/\s+/).filter(Boolean);
export const monogram: string =
  nameWords.length >= 2
    ? `${nameWords[0][0]}${nameWords[nameWords.length - 1][0]}`.toUpperCase()
    : venueName.slice(0, 2).toUpperCase();
export const headline: string = "A ballroom on Forsyth Park, ready for your evening.";
export const introduction: string = "Five rooms under one 1912 roof, from a library salon for 12 to a gilded ballroom for 300.";
export const publicEmail: string = "events@rosewoodhall.example";
export const publicPhone: string = "(912) 555-0148";
export const mapAddress: string = "214 Gaston Street West, Savannah, GA, 31401, US";
export const addressLandmark: string = "On the north side of Forsyth Park";
export const heroLocation: string = "On Forsyth Park";
export const addressDirections: string = "Facing the north side of Forsyth Park between Whitaker and Barnard Streets. Step-free guest entrance under the Gaston Street portico; florist and band load-in via the Gaston Lane door.";
export const addressParking: string = "Complimentary valet drop-off at the Gaston Street portico for evening events, metered street parking along Forsyth Park, and public garages three blocks north on Liberty Street.";
export const openingSchedule: string = "Tu-Fr 10:00–18:00; Sa 10:00–16:00";
export const officeHours: readonly OpeningHours[] = parseOpeningHours(openingSchedule);

export interface PostalAddress {
  /** Single-line formatted address used in display copy and map links; blank hides the map and address. */
  formatted: string;
  /** Nearby public landmark for orientation. */
  landmark: string;
}

export interface Business {
  /** Public display name; read from site.config.json. */
  name: string;
  /** Two-letter monogram derived from the venue name. */
  monogram: string;
  /** Short headline for the home page. */
  tagline: string;
  /** Plain-text introduction used by the hero lead, fallback metadata and structured data. */
  introduction: string;
  /** Year the hall was built. */
  established: number;
  /** Public contact email, always visible on Contact and in the footer. */
  email: string;
  /** Public telephone number; blank hides it. */
  phone: string;
  /** Physical venue address and landmark context. */
  address: PostalAddress;
  /** Walking, entrance and load-in directions. */
  directions: string;
  /** Valet and nearby public parking notes. */
  parking: string;
  /** Events office and viewing appointment hours (same-day intervals, seven weekdays). */
  officeHours: readonly OpeningHours[];
  /** Copy note clarifying viewings and evening event curfew (not used by OpenBadge). */
  hoursNote: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Plain-text introduction describing the enquiry flow without booking promises. */
    introduction: string;
    /** Explicit note stating that dates are held only once confirmed in writing. */
    confirmationNote: string;
    /** Suggestions for the message body, not additional form inputs. */
    usefulToInclude: readonly string[];
  };
}

export const business: Business = {
  name: venueName,
  monogram,
  tagline: headline,
  introduction,
  established: 1912,
  email: publicEmail,
  phone: publicPhone,
  address: {
    formatted: mapAddress,
    landmark: addressLandmark,
  },
  directions: addressDirections,
  parking: addressParking,
  officeHours,
  hoursNote:
    'Private viewings are by appointment within office hours. Evening events run until 11 pm.',
  enquiries: {
    title: 'Visit & Enquire',
    introduction:
      'Write to the events office about a date, package, or private viewing. The events team will reply with availability and a written proposal.',
    confirmationNote:
      'Every request is an enquiry — dates are held only once confirmed in writing by the events team.',
    usefulToInclude: [
      'Preferred date or dates (and any flexibility)',
      'Approximate guest count',
      'Type of event (wedding, gala, conference or celebration)',
      'The rooms or package you are interested in',
      'Whether you would like a viewing and when',
      'A phone number if you prefer a call',
    ],
  },
};
