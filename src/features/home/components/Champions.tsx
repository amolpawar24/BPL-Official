
/**
 * @file        Champions.tsx
 * @description BPL Champions Legacy — Compact Season Archive
 * @project     Bhalawani Premier League (BPL)
 *
 * Responsive Strategy
 * ─────────────────────────────────────────────────────────
 * Mobile       : 1 column
 * Large Mobile : 2 columns
 * Tablet       : 2 columns
 * Laptop       : 3 columns
 * Large Screen : 4 columns
 *
 * Season Order
 * ─────────────────────────────────────────────────────────
 * Season 1 → Season 2 → Season 3 → ...
 */

"use client";

import Image from "next/image";

import {
  champions,
  type Champion,
} from "@/data/champions/championsData";

// ─────────────────────────────────────────────────────────
// TROPHY ICON
// ─────────────────────────────────────────────────────────

function TrophyIcon() {
  return (
    <svg
      className="champions-trophy-svg"
      viewBox="0 0 44 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 4L34 4L31 25Q30 37 22 41Q14 37 13 25Z"
        className="champions-trophy-gold"
      />

      <path
        d="M14 6L18 6L17 22L14 22Z"
        fill="white"
        opacity={0.18}
      />

      <path
        d="M10 9Q2 9 2 17Q2 25 10 25"
        className="champions-trophy-stroke"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M34 9Q42 9 42 17Q42 25 34 25"
        className="champions-trophy-stroke"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      <rect
        x="18"
        y="41"
        width="8"
        height="8"
        rx="1.5"
        className="champions-trophy-dark"
      />

      <rect
        x="11"
        y="48"
        width="22"
        height="4"
        rx="2"
        className="champions-trophy-gold"
      />

      <rect
        x="8"
        y="51"
        width="28"
        height="3.5"
        rx="1.75"
        className="champions-trophy-dark"
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// CHAMPION LOGO
// ─────────────────────────────────────────────────────────

function ChampionLogo({
  src,
  name,
}: {
  src: string;
  name: string;
}) {
  return (
    <div className="champions-logo-wrap">
      <div
        className="champions-logo-glow"
        aria-hidden="true"
      />

      <div className="champions-logo-frame">
        <div
          className="champions-logo-neon-border"
          aria-hidden="true"
        />

        <Image
          src={src}
          alt={`${name} team logo`}
          width={150}
          height={150}
          sizes="(max-width: 479px) 110px, (max-width: 991px) 100px, 120px"
          className="champions-logo-image"
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// CHAMPION CARD
// ─────────────────────────────────────────────────────────

function ChampionCard({
  champion,
}: {
  champion: Champion;
}) {
  const seasonNumber = String(champion.season).padStart(2, "0");

  return (
    <article
      className="champions-card"
      aria-label={`${champion.teamName}, Season ${champion.season} BPL Champions`}
    >
      {/* DECORATIVE ELEMENTS */}

      <div
        className="champions-scanlines"
        aria-hidden="true"
      />

      <div
        className="champions-neon-top"
        aria-hidden="true"
      />

      {/* SEASON LABEL */}

      <div className="champions-card-header">
        <span className="champions-season-label">
          SEASON {seasonNumber}
        </span>

        <span className="champions-year">
          {champion.year}
        </span>
      </div>

      {/* TEAM LOGO */}

      <ChampionLogo
        src={champion.logo}
        name={champion.teamName}
      />

      {/* TEAM INFORMATION */}

      <div className="champions-card-content">

        <h3 className="champions-team-name">
          {champion.teamName}
        </h3>

        <p className="champions-caption">
          {champion.description}
        </p>

        {/* CAPTAIN */}

        <div className="champions-captain">
          <span className="champions-detail-label">
            CAPTAIN
          </span>

          <span className="champions-detail-value">
            {champion.captain}
          </span>
        </div>

        {/* SQUAD */}

        <div className="champions-squad">
          <span className="champions-detail-label">
            SQUAD SIZE
          </span>

          <span className="champions-detail-value">
            {champion.squadSize} Players
          </span>
        </div>

      </div>

      {/* CHAMPIONSHIP BADGE */}

      <div className="champions-card-footer">
        <div className="champions-badge">
          <TrophyIcon />

          <span>BPL CHAMPIONS</span>
        </div>

        <span className="champions-title-count">
          {champion.championships}{" "}
          {champion.championships === 1 ? "TITLE" : "TITLES"}
        </span>
      </div>

    </article>
  );
}

// ─────────────────────────────────────────────────────────
// BPL CHAMPIONS LEGACY
// ─────────────────────────────────────────────────────────

export default function Champions() {
  // Preserve chronological season order.
  const sortedChampions = [...champions].sort(
    (a: Champion, b: Champion) => a.season - b.season
  );

  return (
    <section
      className="champions"
      aria-labelledby="champions-section-title"
    >
      <div className="champions-container">

        {/* SECTION HEADER */}

        <header className="champions-header">

          <span className="champions-kicker">
            <span
              className="champions-kicker-dot"
              aria-hidden="true"
            />

            BHALAWANI PREMIER LEAGUE

            <span
              className="champions-kicker-dot"
              aria-hidden="true"
            />
          </span>

          <h2
            id="champions-section-title"
            className="champions-title"
          >
            BPL Champions Legacy
          </h2>

          <p className="champions-summary">
            Every season. Every champion. One legacy.
            Celebrating the teams that made BPL history.
          </p>

          {/* ARCHIVE COUNT */}

          <div className="champions-season-count">
            <TrophyIcon />

            <span>
              {sortedChampions.length}{" "}
              {sortedChampions.length === 1 ? "SEASON" : "SEASONS"}
              {" "}· CHAMPIONS ARCHIVE
            </span>
          </div>

        </header>

        {/* CHAMPIONS GRID */}

        {sortedChampions.length > 0 ? (
          <div className="champions-grid">
            {sortedChampions.map((champion: Champion) => (
              <ChampionCard
                key={champion.id}
                champion={champion}
              />
            ))}
          </div>
        ) : (
          <div className="champions-empty">
            <TrophyIcon />

            <p>
              The BPL Champions Legacy is waiting for its
              first champion.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
