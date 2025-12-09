import { baseApi } from "./baseApi";

export const playedWithApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlayedWith: builder.query({
      queryFn: async () => {
        const data =  [
  {
    id: 1,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: true,
    buddy: false,
    gender: "Any Gender",
    type: "Any Game Type",
    time: "10:00 PM - 11:00 PM",
    location: "Round Rock, TX",
    comments: [
      "Great partner, fun to play with!",
      "Always on time.",
      "Respectful and friendly.",
    ],
  },
  {
    id: 2,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    comments: ["Very skilled", "Easy to schedule"],
  },
  {
    id: 3,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    comments: ["Very skilled", "Easy to schedule"],
  },
  {
    id: 4,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    comments: ["Very skilled", "Easy to schedule"],
  },
  {
    id: 5,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    comments: ["Very skilled", "Easy to schedule"],
  },
  {
    id: 6,
    name: "Malik A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    comments: ["Very skilled", "Easy to schedule"],
  },
];
        return { data };
      },
      providesTags: ["PlayedWith"],
    }),
  }),
});

export const { useGetPlayedWithQuery } = playedWithApi;
