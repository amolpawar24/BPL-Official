/* =========================================================
   TEAM SQUAD PAGE
   ---------------------------------------------------------
   Route   : /teams/[id]
   Purpose : Display team squad for selected season
========================================================= */

import { notFound } from "next/navigation";

import ViewSquad from "@/features/teams/components/ViewSquad/index.viewSquad";
import { getSquadByTeamId } from "@/data/teams/getSquadsData";

export default async function TeamSquadPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ season?: string }>;
}) {
  const { id } = await params;
  const { season } = await searchParams;

  const teamId = Number(id);
  const seasonId = season ? Number(season) : undefined;

  if (!Number.isInteger(teamId) || teamId <= 0) {
    notFound();
  }

  if (
    seasonId !== undefined &&
    ![1, 2].includes(seasonId)
  ) {
    notFound();
  }

  const squad = getSquadByTeamId(teamId, seasonId);

  if (!squad) {
    notFound();
  }

  return <ViewSquad squad={squad} />;
}