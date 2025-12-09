import { baseApi } from "./baseApi";
import image from "@/../public/images.jpg";
const MOCK_COURT_DATA = [
  {
    id: 1,
    type: "favorite",
    image: image,
    title: "Round Rock, TX",
    location: "201 Deep Wood Dr, Round Rock, TX, 78681",
    description: "Potter ipsum wand elf parchment wingardium.",
    time: "Flexible",
    isFavorite: true,
    isFlexible: true,
    price: "Free",
    location: "Round Rock, TX",
    isLiked: true,
    tags: ["Public Park", "Free to Play"],
    players: ["Randall B.", "Jackson C.", "Manikiran D."],
    extraPlayers: 2,
    rating: 4.5,
  },
  {
    id: 2,
    type: "favorite",
    image: "/images/court2.jpg",
    title: "Round Rock, TX",
    address: "201 Deep Wood Dr, Round Rock, TX, 78681",
    description: "Potter ipsum wand elf parchment wingardium.",
    time: "Flexible",
    price: "Free",
    location: "Round Rock, TX",
    isLiked: false,
    tags: ["Public Park", "Free to Play"],
    players: ["Randall B.", "Jackson C.", "Manikiran D."],
    extraPlayers: 2,
  },
  {
    id: 3,
    type: "all",
    image: "/images/court3.jpg",
    title: "Round Rock, TX",
    address: "201 Deep Wood Dr, Round Rock, TX, 78681",
    description: "Potter ipsum wand elf parchment wingardium.",
    time: "Flexible",
    price: "Free",
    location: "Round Rock, TX",
    isLiked: true,
    tags: ["Public Park", "Free to Play"],
    players: ["Randall B.", "Jackson C."],
    extraPlayers: 1,
  },
  // ... rest of your dummy data
];

export const courtsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Endpoint to get ALL courts (for the list view)
    getCourts: builder.query({
      queryFn: async () => {
        // Simulating the list fetch
        await new Promise((resolve) => setTimeout(resolve, 50));
        return { data: MOCK_COURT_DATA };
      },
      providesTags: ["Courts"],
    }),

    // 2. NEW Endpoint to get a SINGLE court by ID (for the profile view)
    getCourtById: builder.query({
      queryFn: async (courtId) => {
        console.log("Fetching court details for ID:", courtId);
        await new Promise((resolve) => setTimeout(resolve, 50));

        // --- FIX IS HERE ---
        // 1. Convert the string courtId to an integer.
        const idToFind = parseInt(courtId, 10); // 2. Use the numeric ID for the comparison.

        const court = MOCK_COURT_DATA.find((c) => c.id === idToFind);

        if (court) {
          return { data: court };
        } else {
          // Handle the "Not Found" case
          return {
            error: {
              status: 404,
              data: {
                title: "Court Not Found",
                description: "This court ID is invalid.",
              },
            },
          };
        }
      },
      providesTags: (result, error, id) => [{ type: "Court", id }],
    }),
  }),
});

export const { useGetCourtsQuery, useGetCourtByIdQuery } = courtsApi;
