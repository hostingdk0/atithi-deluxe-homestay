export const productionSiteUrl = "https://atithideluxehomestay.in";

export const siteConfig = {
  name: "Atithi Deluxe Homestay",
  shortName: "Atithi Deluxe",
  tagline: "Homestay near Statue of Unity",
  category: "Homestay near Statue of Unity",
  locationLabel: "Ekta Nagar, Gujarat",
  locationShort: "Ekta Nagar",
  seoTitle: "Atithi Deluxe Homestay | Homestay Near Statue of Unity",
  browserTitle: "Atithi Deluxe Homestay – Near Statue of Unity",
  description:
    "Stay at Atithi Deluxe Homestay near the Statue of Unity, Ekta Nagar. Explore AC Quad Sharing Deluxe and Trio Sharing Deluxe rooms, free Wi-Fi and WhatsApp booking enquiries.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? productionSiteUrl).replace(
    /\/$/,
    "",
  ),
  phoneDisplay: "+91 9428321533",
  phoneDigits: "919428321533",
  telHref: "tel:+919428321533",
  whatsappBase: "https://wa.me/919428321533",
  streetAddress: "Plot No. 27, Vraj 2 Residency",
  locality: "Ekta Nagar (Kevadiya)",
  district: "Dist. Narmada",
  postalCode: "393151",
  region: "Gujarat",
  country: "India",
  countryCode: "IN",
  addressLine:
    "Plot No. 27, Vraj 2 Residency, Ekta Nagar (Kevadiya), Dist. Narmada – 393151, Gujarat, India.",
  addressShort: "Plot No. 27, Vraj 2 Residency, Ekta Nagar (Kevadiya), Narmada – 393151",
  addressTopBar: "Plot No. 27, Vraj 2 Residency, Ekta Nagar (Kevadiya), Narmada – 393151.",
  addressMobile: "Ekta Nagar, Narmada – 393151",
  mapsQuery:
    "Atithi Deluxe Homestay, Plot No. 27, Vraj 2 Residency, Ekta Nagar, Kevadiya, Narmada, Gujarat 393151, India",
  googleReviewsUrl: null as string | null,
  youtubeVideoId: "Tu9zyQdPqnc",
  ogImage: "/og.jpg",
  developerName: "BIG BROTHERS MEDIA",
  developerUrl: "https://bigbrothersmedia.com",
} as const;

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#rooms", label: "Our Rooms" },
  { href: "#amenities", label: "Amenities" },
  { href: "#attractions", label: "Attractions" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact Us" },
] as const;

export const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#rooms", label: "Our Rooms" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact Us" },
] as const;

export const footerAttractions = [
  { href: "#attractions", label: "Statue of Unity" },
  { href: "#attractions", label: "Valley of Flowers" },
  { href: "#attractions", label: "Jungle Safari" },
  { href: "#attractions", label: "Unity Glow Garden" },
  { href: "#attractions", label: "Sardar Sarovar Dam" },
] as const;

export const roomOptions = [
  "Any Room",
  "Quad Sharing Deluxe Room",
  "Trio Sharing Deluxe Room",
] as const;

export type RoomOption = (typeof roomOptions)[number];
