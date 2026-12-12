export type Review = {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  date?: string;
  source?: "Google" | string;
  photoUrl?: string;
  verified?: boolean;
  placeholder?: boolean;
};

export const reviewsConfig = {
  enabled: true,
  googleReviewsUrl: null as string | null,
  items: [
    {
      id: "google-ram-hetal",
      name: "Ram Hetal",
      initials: "RH",
      rating: 5,
      source: "Google" as const,
      text: "Very good service and cleaning to homestay... Owner is also supported us to booking and cab.. Prize is very good",
    },
    {
      id: "google-natvarsinh-gohel",
      name: "Natvarsinh Gohel",
      initials: "NG",
      rating: 5,
      source: "Google" as const,
      text: "It's a very good homestay and so near sou parking and railway station...rate is very good any other homestay..",
    },
    {
      id: "google-ashok-prajapati",
      name: "Ashok Prajapati",
      initials: "AP",
      rating: 5,
      source: "Google" as const,
      text: "It was a very pleasant and great experience to stay at Atithi Home Stay. Just 8 min away from Ekta Nagar railway station and 15 min away from Statue of Unity. Very neat and clean luxurious A/C room. If looking for a room for family of 4 to 6 six people then this is the right place for you. The owner of Home stay is very cooperative and supportive. Highly recommend for family who are looking for a budget stay at Statue of Unity.",
    },
    {
      id: "google-junukha-sangma",
      name: "Junukha Sangma",
      initials: "JS",
      rating: 5,
      source: "Google" as const,
      text: "We are so happy that yesterday we have stayed in Atithi home stay in 31st December with my friends.its wash very good rooms,neat nd clean,free wifi.And it's located nearby the statue of unity.\nIt's wash very good services we got,.\nI will recommend to my friend to stay same in Atithi home stay for next visit.\nBy have a nice day,nd happy New year to all .",
    },
    {
      id: "google-virpara-narendrasinh",
      name: "Virpara Narendrasinh",
      initials: "VN",
      rating: 5,
      source: "Google" as const,
      text: "Just five to sevan minutes to statue of unity parking... service was good and rooms are very clean... i sujjest to all come atithi homestay. Rate was average to other homestay... good experince to atithi homestay.. He also provide cab and food service..",
    },
    {
      id: "google-gohil-yogendrasinh",
      name: "gohil yogendrasinh",
      initials: "GY",
      rating: 5,
      source: "Google" as const,
      text: "I stay two days in atithi honestly. Excellent service and rooms was clean and hyjine. Owner is very supportive us. He also provide cab,food and statue ticket to us. Loaction is just five minutes to statue of unity parking.. All over best tour to us..",
    },
    {
      id: "google-rajesh-vansdiya",
      name: "Rajesh Vansdiya",
      initials: "RV",
      rating: 5,
      source: "Google" as const,
      text: "Good hospitality and services.. Owner also provide cab, ticket and food service.....Very near sou parking and railway station...",
    },
    {
      id: "google-pritesh-padvi",
      name: "pritesh padvi",
      initials: "PP",
      rating: 5,
      source: "Google" as const,
      text: "I stay second time in statue...but this time I stay atithi homestay.. Service are very good and rooms are also clean..location is near by statue parking...owner is calm and cool.He support guide me to nearest place...\nGood homestay for stay...prize is also affordable any homestay...parking also available...",
    },
    {
      id: "google-shivani-rathod",
      name: "Shivani Rathod",
      initials: "SR",
      rating: 5,
      source: "Google" as const,
      text: "I stay one night to atithi homestay.Homestay is very near to sou parking and railway station.Rooms are large,clean and good hygiene.service is excellent.Owner is very supportive to ticket,cab and food...",
    },
    {
      id: "google-pushpendrasinh-jadav",
      name: "pushpendrasinh jadav",
      initials: "PJ",
      rating: 5,
      source: "Google" as const,
      text: "Superb room and near by statue of unity.\nRooms are very clean and hyjine...Rate is good any other homestay...Honour is cool and supportive to us...Food and ticket....",
    },
    {
      id: "google-ravi-varma",
      name: "ravi varma",
      initials: "RV",
      rating: 5,
      source: "Google" as const,
      text: "Nice room\nClean room and bathroom\nOnly name home stay but feel lik\n3 star room with morden amenity\nNewly built building 🏠 clean and family friendly",
    },
  ] satisfies Review[],
  placeholders: [] as Review[],
};

export function getPublishedReviews(): Review[] {
  if (reviewsConfig.enabled && reviewsConfig.items.length > 0) {
    return reviewsConfig.items;
  }
  return [];
}
