import { images } from "@/config/images";
import { messages } from "@/lib/links";

export const rooms = [
  {
    id: "quad-sharing-deluxe",
    name: "Quad Sharing Deluxe Room",
    occupancy: 4,
    occupancyLabel: "4 Guests",
    description:
      "A spacious deluxe room with two double beds, suitable for families and groups of up to four guests.",
    image: images.quadSharingDeluxe,
    whatsappMessage: messages.quadSharingDeluxe,
  },
  {
    id: "trio-sharing-deluxe",
    name: "Trio Sharing Deluxe Room",
    occupancy: 3,
    occupancyLabel: "3 Guests",
    description:
      "A comfortable deluxe room with a double bed and a single bed, suitable for three guests visiting the Statue of Unity.",
    image: images.trioSharingDeluxe,
    whatsappMessage: messages.trioSharingDeluxe,
  },
] as const;
