import { siteConfig } from "@/config/site";

export function mapsSearchUrl(query: string = siteConfig.mapsQuery) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsEmbedUrl(query: string = siteConfig.mapsQuery) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapsDirectionsUrl(query: string = siteConfig.mapsQuery) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function whatsappUrl(message: string) {
  return `${siteConfig.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  defaultBooking:
    "Hello Atithi Deluxe Homestay, I would like to know more about room availability and pricing for my visit to the Statue of Unity.",
  bookYourStay:
    "Hello Atithi Deluxe Homestay, I would like to book a stay near the Statue of Unity. Please share room availability and pricing details.",
  enquire:
    "Hello Atithi Deluxe Homestay, I would like to enquire about room availability for my visit to the Statue of Unity.",
  quadSharingDeluxe:
    "Hello Atithi Deluxe Homestay, I would like to enquire about availability and pricing for your Quad Sharing Deluxe Room.",
  trioSharingDeluxe:
    "Hello Atithi Deluxe Homestay, I would like to enquire about availability and pricing for your Trio Sharing Deluxe Room.",
};

export function availabilityMessage(input: {
  visitDate: string;
  adults: number;
  children: number;
  room: string;
}) {
  const total = input.adults + input.children;
  return `Hello Atithi Deluxe Homestay,

I would like to enquire about room availability for my visit to the Statue of Unity.

Visit Date: ${input.visitDate}
Adults: ${input.adults}
Children: ${input.children}
Total Guests: ${total}
Preferred Room: ${input.room}

Please share room availability and pricing details.

Thank you!`;
}

export function formatIndianDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function todayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
