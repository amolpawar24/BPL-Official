
/* =========================================================
   PLAYER REGISTRATION HOOK

   Responsibilities:
   1. Validate registration inputs.
   2. Upload the player photo to Cloudinary.
   3. Submit registration data to the backend.
   4. Return the registration ID for payment submission.
   5. Preserve successful registration data for safe retries.
   ========================================================= */

import { useState } from "react";

import {
  useRegisterPlayerMutation,
  type RegisterPlayerRequest,
  type RegisterPlayerResponse,
} from "./registerApi";

import { uploadToCloudinary } from "@/lib/cloudinary";
import { CLOUDINARY_PRESETS } from "@/constants/cloudinary.presets";

interface RegisterParams {
  seasonId: string;
  seasonName?: string;

  values: {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    village: string;
    age: string | number;
    jerseyNumber: string | number;
    role: string;
    battingStyle: string;
    bowlingStyle: string;
    experience: string | number;
    matches: string | number;
    runs: string | number;
    wickets: string | number;
    strikeRate: string | number;
    about: string;
    photo: File | null;
  };
}

interface UsePlayerRegistrationReturn {
  register: (params: RegisterParams) => Promise<RegisterPlayerResponse>;
  isLoading: boolean;
  stepMessage: string;
  error: string;
  registrationResponse: RegisterPlayerResponse | null;
  clearError: () => void;
  clearRegistration: () => void;
}

function toSafeString(value: unknown): string {
  return String(value ?? "").trim();
}

function toSafeNumber(value: unknown, fallback = 0): number {
  if (value === "" || value === null || value === undefined) {
    return fallback;
  }

  const numberValue = Number(value);

  return Number.isFinite(numberValue) ? numberValue : fallback;
}

function createSeasonFolder(seasonName: string): string {
  const folder = seasonName
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!folder) {
    throw new Error("A valid season name is required.");
  }

  return folder;
}

function getErrorMessage(err: unknown): string {
  if (typeof err !== "object" || err === null) {
    return "Registration failed. Please try again.";
  }

  const error = err as {
    data?: {
      message?: string;
      errors?: string[];
    };
    message?: string;
  };

  return (
    error.data?.message ??
    error.data?.errors?.join(", ") ??
    error.message ??
    "Registration failed. Please try again."
  );
}

export function usePlayerRegistration(): UsePlayerRegistrationReturn {
  const [stepMessage, setStepMessage] = useState("");
  const [error, setError] = useState("");

  const [registrationResponse, setRegistrationResponse] =
    useState<RegisterPlayerResponse | null>(null);

  const [registerPlayer, { isLoading }] = useRegisterPlayerMutation();

  const register = async ({
    seasonId,
    seasonName,
    values,
  }: RegisterParams): Promise<RegisterPlayerResponse> => {
    setError("");
    setStepMessage("");

    try {
      if (!toSafeString(seasonId)) {
        throw new Error("Please select a season.");
      }

      if (!values.photo) {
        throw new Error("Please select a player photo.");
      }

      if (!values.photo.type.startsWith("image/")) {
        throw new Error("Please select a valid image file.");
      }

      if (values.photo.size > 5 * 1024 * 1024) {
        throw new Error("Player photo must be 5 MB or smaller.");
      }

      const firstName = toSafeString(values.firstName);
      const lastName = toSafeString(values.lastName);
      const email = toSafeString(values.email);
      const mobile = toSafeString(values.mobile);
      const village = toSafeString(values.village);
      const jerseyNumberText = toSafeString(values.jerseyNumber);
      const about = toSafeString(values.about);

      if (!firstName || !lastName || !email || !mobile || !village) {
        throw new Error("Please complete all required personal details.");
      }

      const folderName = createSeasonFolder(
        toSafeString(seasonName) || "Season-2",
      );

      setStepMessage("Uploading player photo...");

      const imageUrl = await uploadToCloudinary(
        values.photo,
        CLOUDINARY_PRESETS.PLAYER,
        folderName,
      );

      if (!imageUrl) {
        throw new Error("Photo upload failed. Please try again.");
      }

      const requestBody: RegisterPlayerRequest = {
        seasonId: toSafeString(seasonId),
        firstName,
        lastName,
        email,
        mobile,
        village,
        age: toSafeNumber(values.age),
        jerseyNumber: jerseyNumberText
          ? toSafeNumber(jerseyNumberText)
          : undefined,
        role: toSafeString(values.role),
        battingStyle: toSafeString(values.battingStyle),
        bowlingStyle: toSafeString(values.bowlingStyle),
        experience: toSafeNumber(values.experience),
        matches: toSafeNumber(values.matches),
        runs: toSafeNumber(values.runs),
        wickets: toSafeNumber(values.wickets),
        strikeRate: toSafeNumber(values.strikeRate),
        economy: 0,
        catches: 0,
        imageUrl,
        about,
      };

      setStepMessage("Submitting registration...");

      const response = await registerPlayer(requestBody).unwrap();

      if (!response.data?.registration?.id) {
        throw new Error(
          "Registration response did not contain a registration ID.",
        );
      }

      setRegistrationResponse(response);
      setStepMessage("");

      return response;
    } catch (err: unknown) {
      const message = getErrorMessage(err);

      setError(message);
      setStepMessage("");

      throw new Error(message);
    }
  };

  const clearError = () => {
    setError("");
  };

  const clearRegistration = () => {
    setRegistrationResponse(null);
    setError("");
    setStepMessage("");
  };

  return {
    register,
    isLoading,
    stepMessage,
    error,
    registrationResponse,
    clearError,
    clearRegistration,
  };
}
