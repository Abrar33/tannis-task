import { baseApi } from "./baseApi";

export const playersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlayers: builder.query({
      queryFn: async () => {
        const data =[
  {
    id: 1,
    name: "Zulfiqar Ahmed.",
    rating: 4.8,
    liked: true,
    buddy: false,
    text: "Potter ipsum wand elf parchment wingardium.",
    gender: "Any Gender",
    type: "Any Game Type",
    time: "10:00 PM - 11:00 PM",
    location: "Round Rock, TX",
    flexible: false,
  },
  {
    id: 2,
    name: "Malik A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    text: "Potter ipsum wand elf parchment wingardium.",
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    flexible: true,
  },
  {
    id: 3,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: false,
    buddy: false,
    text: "Potter ipsum wand elf parchment wingardium.",
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    flexible: true,
  },
  {
    id: 4,
    name: "Zulfiqar A.",
    rating: 4.8,
    liked: false,
    buddy: true,
    text: "Potter ipsum wand elf parchment wingardium.",
    gender: "Any Gender",
    type: "Any Game Type",
    time: "Flexible",
    location: "Round Rock, TX",
    flexible: true,
  },
]

        return { data };
      },
      providesTags: ["Players"],
    }),
  }),
});

export const { useGetPlayersQuery } = playersApi;
