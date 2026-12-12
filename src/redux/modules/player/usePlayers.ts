
import { useState, useMemo } from "react";

import { useGetPlayersQuery } from "./playerApi";

import {
  Player,
  PlayerRole,
} from "@/types/players/player.types";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ActiveRole = PlayerRole | "ALL";

interface UsePlayersReturn {
  players: Player[];
  filteredPlayers: Player[];
  stats: {
    total: number;
    batsmen: number;
    bowlers: number;
    keepers: number;
    allRounders: number;
  };
  activeRole: ActiveRole;
  setActiveRole: (role: ActiveRole) => void;
  page: number;
  totalPages: number;
  goToNextPage: () => void;
  goToPrevPage: () => void;
  isLoading: boolean;
  isError: boolean;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const PAGE_SIZE = 50;

// ─── Hook ────────────────────────────────────────────────────────────────────

export function usePlayers(): UsePlayersReturn {
  const [activeRole, setActiveRoleState] =
    useState<ActiveRole>("ALL");

  const [page, setPage] = useState(1);

  // Fetch public players.
  // The backend returns eligible players in data.
  const {
    data,
    isLoading,
    isError,
  } = useGetPlayersQuery({
    page,
    limit: PAGE_SIZE,
  });

  // Do not filter by player.status:
  // the public API response does not include that property.
  const players = useMemo<Player[]>(() => {
    return data?.data ?? [];
  }, [data]);

  // Filter players by selected role.
  const roleFilteredPlayers = useMemo<Player[]>(() => {
    if (activeRole === "ALL") {
      return players;
    }

    return players.filter(
      (player) => player.role === activeRole,
    );
  }, [players, activeRole]);

  // Client-side pagination.
  const totalPages = Math.max(
    1,
    Math.ceil(roleFilteredPlayers.length / PAGE_SIZE),
  );

  const currentPage = Math.min(page, totalPages);

  const filteredPlayers = useMemo<Player[]>(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return roleFilteredPlayers.slice(
      startIndex,
      startIndex + PAGE_SIZE,
    );
  }, [roleFilteredPlayers, currentPage]);

  // Statistics across all players, not just the selected role.
  const stats = useMemo(
    () => ({
      total: players.length,

      batsmen: players.filter(
        (player) => player.role === "Batsman",
      ).length,

      bowlers: players.filter(
        (player) => player.role === "Bowler",
      ).length,

      keepers: players.filter(
        (player) => player.role === "Wicket Keeper",
      ).length,

      allRounders: players.filter(
        (player) => player.role === "All Rounder",
      ).length,
    }),
    [players],
  );

  // Reset pagination when the role changes.
  const setActiveRole = (role: ActiveRole) => {
    setActiveRoleState(role);
    setPage(1);
  };

  const goToNextPage = () => {
    setPage((current) =>
      Math.min(current + 1, totalPages),
    );
  };

  const goToPrevPage = () => {
    setPage((current) =>
      Math.max(current - 1, 1),
    );
  };

  return {
    players,
    filteredPlayers,
    stats,
    activeRole,
    setActiveRole,
    page: currentPage,
    totalPages,
    goToNextPage,
    goToPrevPage,
    isLoading,
    isError,
  };
}
