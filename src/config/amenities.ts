export const amenities = [
  { id: "wifi", label: "Free Wi-Fi" },
  { id: "hot-water", label: "Hot Water" },
  { id: "drinking-water", label: "Cold Drinking Water" },
  { id: "ac", label: "AC Rooms" },
  { id: "cctv", label: "CCTV Camera Security" },
] as const;

export const stripAmenities = amenities;

export const aboutFeatures = [
  {
    id: "accommodation",
    title: "Comfortable AC Accommodation",
    text: "Air-conditioned Quad Sharing Deluxe and Trio Sharing Deluxe rooms for a restful stay.",
  },
  {
    id: "families",
    title: "Suitable for Families and Groups",
    text: "A practical choice for couples, families and small groups.",
  },
  {
    id: "location",
    title: "Located in Ekta Nagar",
    text: "A convenient homestay in the Statue of Unity tourism destination.",
  },
] as const;
