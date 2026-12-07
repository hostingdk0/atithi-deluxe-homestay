import { images } from "@/config/images";
import { messages } from "@/lib/links";

export const rooms = [
  {
    id: "dual-sharing",
    name: "Dual Sharing Room",
    occupancy: 2,
    occupancyLabel: "2 Guests",
    description:
      "A comfortable accommodation option for two guests visiting the Statue of Unity and Ekta Nagar.",
    image: images.dualSharing,
    whatsappMessage: messages.dualSharing,
  },
  {
    id: "quad-sharing",
    name: "Quad Sharing Room",
    occupancy: 4,
    occupancyLabel: "4 Guests",
    description:
      "A spacious accommodation option for families and groups of up to four guests.",
    image: images.quadSharing,
    whatsappMessage: messages.quadSharing,
  },
] as const;
