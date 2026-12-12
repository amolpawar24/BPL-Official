
import { baseApi } from "../../api/baseApi";

export interface RegisterPlayerRequest {
  seasonId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  village?: string;
  age: number;
  jerseyNumber?: number;
  role: string;
  battingStyle: string;
  bowlingStyle: string;
  experience?: number;
  matches?: number;
  runs?: number;
  wickets?: number;
  strikeRate?: number;
  economy?: number;
  catches?: number;
  imageUrl?: string;
  about?: string;
}

export interface RegisterPlayerResponse {
  success: boolean;
  message: string;
  data: {
    player: {
      id: string;
    };
    registration: {
      id: string;
      season_id: string;
      player_id: string;
      status: string;
      payment_status: string;
    };
  };
}

export const registerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    registerPlayer: builder.mutation<
      RegisterPlayerResponse,
      RegisterPlayerRequest
    >({
      query: (body) => ({
        url: "/registration",
        method: "POST",
        body,
      }),
      invalidatesTags: [
        { type: "Register", id: "LIST" },
        "Register",
      ],
    }),
  }),
});

export const { useRegisterPlayerMutation } = registerApi;
