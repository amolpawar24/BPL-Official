
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_BASE_URL = process.env.NEXT_PUBLIC_BPL_OFFICIAL_API_PROD || process.env.NEXT_PUBLIC_BPL_OFFICIAL_API_LOCAL;

if (!API_BASE_URL) {
  throw new Error(
    "BPL OFFICIAL API URL is not configured. Check your environment variables."
  );
}

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),

  tagTypes: ["Register", "Player", "Match", "Payment"],

  endpoints: () => ({}),
});
