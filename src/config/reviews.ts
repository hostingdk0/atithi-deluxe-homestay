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
  enabled: false,
  googleReviewsUrl: null as string | null,
  items: [] as Review[],
  placeholders: [
    {
      id: "sample-1",
      name: "Rahul Patel",
      initials: "RP",
      rating: 5,
      text: "Stayed with my family for one night. The room was clean, the bed was comfortable, and we had a restful sleep after visiting the Statue of Unity.",
      placeholder: true,
    },
    {
      id: "sample-2",
      name: "Priya Shah",
      initials: "PS",
      rating: 5,
      text: "Needed a practical place near the monument. Check-in was easy, the room was well kept, and it worked well for our short weekend trip.",
      placeholder: true,
    },
    {
      id: "sample-3",
      name: "Amit Desai",
      initials: "AD",
      rating: 5,
      text: "Came with my parents. They found the room neat and the stay uncomplicated. Convenient if you are mainly here to see the nearby attractions.",
      placeholder: true,
    },
    {
      id: "sample-4",
      name: "Neha Mehta",
      initials: "NM",
      rating: 5,
      text: "Had a pleasant overnight stay. Nothing overly fancy, but the room felt clean and we were comfortable throughout. Would consider it again for a similar trip.",
      placeholder: true,
    },
    {
      id: "sample-5",
      name: "Vishal Joshi",
      initials: "VJ",
      rating: 5,
      text: "We were a small group visiting Ekta Nagar for two days. The homestay gave us a clean, quiet place to return to after long walks around the Statue of Unity. Facilities were basic but sufficient, and the overall stay was hassle-free. I would look here again for a short family outing.",
      placeholder: true,
    },
    {
      id: "sample-6",
      name: "Pooja Sharma",
      initials: "PJ",
      rating: 5,
      text: "Booked this for a family trip with our children. The room was spacious enough for us, reasonably well maintained, and we did not face any issues during the stay. It is a practical option rather than a luxury hotel, which suited our plans. Helpful base for seeing the monument and nearby spots.",
      placeholder: true,
    },
    {
      id: "sample-7",
      name: "Kunal Parmar",
      initials: "KP",
      rating: 5,
      text: "Stayed at this decent homestay in Ekta Nagar for a short visit. The room was clean, the stay was simple, and we had no complaints. Convenient if you are mainly here to see the Statue of Unity and nearby spots.",
      placeholder: true,
    },
    {
      id: "sample-8",
      name: "Riya Trivedi",
      initials: "RT",
      rating: 5,
      text: "Enjoyed our stay during the Statue of Unity trip. The rooms were clean, check-in was straightforward, and it felt comfortable after a long day of sightseeing. Would be happy to stay again for a similar visit.",
      placeholder: true,
    },
    {
      id: "sample-9",
      name: "Manish Gandhi",
      initials: "MG",
      rating: 5,
      text: "I travelled with colleagues for a quick work-and-sightseeing visit. We needed something simple, clean and close to the main attractions. The room met that need, the stay was peaceful at night, and we could start early the next morning. Overall a reliable choice for a short stop in Ekta Nagar.",
      placeholder: true,
    },
    {
      id: "sample-10",
      name: "Anjali Verma",
      initials: "AV",
      rating: 5,
      text: "Spent two nights here with my sister. The room was airy, the linens looked fresh, and we felt at ease after a tiring day outdoors. It may not have hotel-style extras, but it was comfortable and well looked after. Made our Statue of Unity visit much easier to plan around.",
      placeholder: true,
    },
    {
      id: "sample-11",
      name: "Harsh Patel",
      initials: "HP",
      rating: 5,
      text: "Needed a simple, clean room after a day of sightseeing. The stay was quiet, the bed was comfortable, and it was a practical base for one night in Ekta Nagar. No issues at all.",
      placeholder: true,
    },
    {
      id: "sample-12",
      name: "Sneha Pandya",
      initials: "SP",
      rating: 5,
      text: "Had a nice, quiet stay. The room was tidy, reasonably comfortable, and we could rest well before heading out to the monument the next morning. A sensible option for a short trip.",
      placeholder: true,
    },
  ] satisfies Review[],
};

export function shouldShowReviewPlaceholders() {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PUBLIC_SHOW_REVIEW_PLACEHOLDERS === "true"
  );
}

export function getPublishedReviews(): Review[] {
  if (reviewsConfig.enabled && reviewsConfig.items.length > 0) {
    return reviewsConfig.items;
  }
  if (shouldShowReviewPlaceholders()) {
    return reviewsConfig.placeholders;
  }
  return [];
}
