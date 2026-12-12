
import { baseApi } from "../../api/baseApi";
import {
  Player,
  PlayerRole,
} from "@/types/players/player.types";

// =========================================================
// TYPES
// =========================================================

export interface GetPlayersParams {
  page?: number;
  limit?: number;
  role?: PlayerRole | "ALL";
}

export interface PublicPlayersApiResponse {
  success: boolean;
  message: string;
  data: Player[];
}

// =========================================================
// PLAYER API
// =========================================================

export const playerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlayers: builder.query<
      PublicPlayersApiResponse,
      GetPlayersParams
    >({
      query: () => ({
        url: "/players",
        method: "GET",
      }),

      transformResponse: (
        response: PublicPlayersApiResponse,
      ) => response,

      providesTags: (result) =>
        result
          ? [
              ...result.data.map((player) => ({
                type: "Player" as const,
                id: player.id,
              })),
              { type: "Player" as const, id: "LIST" },
            ]
          : [{ type: "Player" as const, id: "LIST" }],
    }),
  }),

  overrideExisting: false,
});

// =========================================================
// HOOKS
// =========================================================

export const { useGetPlayersQuery } = playerApi;
