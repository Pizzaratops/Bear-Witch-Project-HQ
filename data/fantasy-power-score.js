// ============================================================
//  FANTASY_POWER_SCORE — "Bootleg Power Score" fürs Fantasy-Team (ESPN)
// ============================================================
//  AUTO-GENERIERT von scripts/sync-fantasy-position-score.js über die
//  GitHub Action ".github/workflows/sync-fantasy-position-score.yml".
//  Nicht von Hand editieren.
//  Zuletzt synchronisiert: 2027-01-02T15:16:23.267Z
//
//  6 Kategorien: Points Scored, Points Allowed, Points by QB/RB/WR/TE
//  (FLEX zaehlt nach echter Spieler-Position, K/DST fliessen in keine
//  der 4 Positions-Kategorien ein). Struktur identisch zu
//  data/nfl-power-score.js, nur mit unseren Team-IDs (data/teams.js)
//  statt NFL-Kuerzeln und Rang 1-12 statt 1-32.
//
//  FANTASY_POWER_SCORE.weeks[week] = { cumulative, weekly }, je ein
//  Array aller 12 Teams: { teamId, values:{<key>:Zahl|null},
//  ranks:{<key>:1-12|null} }.
// ============================================================

const FANTASY_POWER_SCORE = {
  season: 2026,
  categories: [
    {
      "key": "pointsFor",
      "label": "Points Scored",
      "unit": "pro Woche",
      "better": "high"
    },
    {
      "key": "pointsAgainst",
      "label": "Points Allowed",
      "unit": "pro Woche zugelassen",
      "better": "low"
    },
    {
      "key": "qbPts",
      "label": "Points by QB",
      "unit": "pro Woche",
      "better": "high"
    },
    {
      "key": "rbPts",
      "label": "Points by RB",
      "unit": "pro Woche",
      "better": "high"
    },
    {
      "key": "wrPts",
      "label": "Points by WR",
      "unit": "pro Woche",
      "better": "high"
    },
    {
      "key": "tePts",
      "label": "Points by TE",
      "unit": "pro Woche",
      "better": "high"
    }
  ],
  weeks: {
    "1": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 129.68,
            "pointsAgainst": 104.36,
            "qbPts": 19.48,
            "rbPts": 41.9,
            "wrPts": 35.3,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 6,
            "rbPts": 4,
            "wrPts": 6,
            "tePts": 11
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 68.56,
            "pointsAgainst": 93.66,
            "qbPts": 13.26,
            "rbPts": 25.9,
            "wrPts": 12.8,
            "tePts": 2.6
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 4,
            "qbPts": 9,
            "rbPts": 10,
            "wrPts": 11,
            "tePts": 10
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 93.66,
            "pointsAgainst": 68.56,
            "qbPts": 17.66,
            "rbPts": 43.1,
            "wrPts": 19.8,
            "tePts": 10.1
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 2,
            "qbPts": 7,
            "rbPts": 3,
            "wrPts": 10,
            "tePts": 5
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 57.8,
            "pointsAgainst": 155.56,
            "qbPts": 4.1,
            "rbPts": 20.4,
            "wrPts": 8.7,
            "tePts": 15.6
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 12,
            "tePts": 2
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 149,
            "pointsAgainst": 92.82,
            "qbPts": 26.1,
            "rbPts": 59.2,
            "wrPts": 36.5,
            "tePts": 3.2
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 5,
            "tePts": 9
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 155.56,
            "pointsAgainst": 57.8,
            "qbPts": 35.66,
            "rbPts": 41.2,
            "wrPts": 42.2,
            "tePts": 24.5
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 1,
            "qbPts": 1,
            "rbPts": 5,
            "wrPts": 4,
            "tePts": 1
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 107.6,
            "pointsAgainst": 143.46,
            "qbPts": 21.1,
            "rbPts": 18.3,
            "wrPts": 48.6,
            "tePts": 13.6
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 10,
            "qbPts": 5,
            "rbPts": 12,
            "wrPts": 3,
            "tePts": 3
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 137.84,
            "pointsAgainst": 105.12,
            "qbPts": 5.44,
            "rbPts": 47.7,
            "wrPts": 70.7,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 6,
            "qbPts": 11,
            "rbPts": 2,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 104.36,
            "pointsAgainst": 129.68,
            "qbPts": 14.16,
            "rbPts": 38.9,
            "wrPts": 26.5,
            "tePts": 9.8
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 8,
            "qbPts": 8,
            "rbPts": 7,
            "wrPts": 7,
            "tePts": 6
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 143.46,
            "pointsAgainst": 107.6,
            "qbPts": 24.96,
            "rbPts": 39,
            "wrPts": 60.6,
            "tePts": 8.9
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 3,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 92.82,
            "pointsAgainst": 149,
            "qbPts": 9.82,
            "rbPts": 36.4,
            "wrPts": 24.3,
            "tePts": 10.3
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 8,
            "wrPts": 8,
            "tePts": 4
          },
          "gamesPlayed": 1
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 105.12,
            "pointsAgainst": 137.84,
            "qbPts": 24.72,
            "rbPts": 34.3,
            "wrPts": 22,
            "tePts": 4.1
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 9,
            "qbPts": 4,
            "rbPts": 9,
            "wrPts": 9,
            "tePts": 8
          },
          "gamesPlayed": 1
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 129.68,
            "pointsAgainst": 104.36,
            "qbPts": 19.48,
            "rbPts": 41.9,
            "wrPts": 35.3,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 6,
            "rbPts": 4,
            "wrPts": 6,
            "tePts": 11
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 68.56,
            "pointsAgainst": 93.66,
            "qbPts": 13.26,
            "rbPts": 25.9,
            "wrPts": 12.8,
            "tePts": 2.6
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 4,
            "qbPts": 9,
            "rbPts": 10,
            "wrPts": 11,
            "tePts": 10
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 93.66,
            "pointsAgainst": 68.56,
            "qbPts": 17.66,
            "rbPts": 43.1,
            "wrPts": 19.8,
            "tePts": 10.1
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 2,
            "qbPts": 7,
            "rbPts": 3,
            "wrPts": 10,
            "tePts": 5
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 57.8,
            "pointsAgainst": 155.56,
            "qbPts": 4.1,
            "rbPts": 20.4,
            "wrPts": 8.7,
            "tePts": 15.6
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 12,
            "tePts": 2
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 149,
            "pointsAgainst": 92.82,
            "qbPts": 26.1,
            "rbPts": 59.2,
            "wrPts": 36.5,
            "tePts": 3.2
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 5,
            "tePts": 9
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 155.56,
            "pointsAgainst": 57.8,
            "qbPts": 35.66,
            "rbPts": 41.2,
            "wrPts": 42.2,
            "tePts": 24.5
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 1,
            "qbPts": 1,
            "rbPts": 5,
            "wrPts": 4,
            "tePts": 1
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 107.6,
            "pointsAgainst": 143.46,
            "qbPts": 21.1,
            "rbPts": 18.3,
            "wrPts": 48.6,
            "tePts": 13.6
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 10,
            "qbPts": 5,
            "rbPts": 12,
            "wrPts": 3,
            "tePts": 3
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 137.84,
            "pointsAgainst": 105.12,
            "qbPts": 5.44,
            "rbPts": 47.7,
            "wrPts": 70.7,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 6,
            "qbPts": 11,
            "rbPts": 2,
            "wrPts": 1,
            "tePts": 12
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 104.36,
            "pointsAgainst": 129.68,
            "qbPts": 14.16,
            "rbPts": 38.9,
            "wrPts": 26.5,
            "tePts": 9.8
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 8,
            "qbPts": 8,
            "rbPts": 7,
            "wrPts": 7,
            "tePts": 6
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 143.46,
            "pointsAgainst": 107.6,
            "qbPts": 24.96,
            "rbPts": 39,
            "wrPts": 60.6,
            "tePts": 8.9
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 3,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 7
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 92.82,
            "pointsAgainst": 149,
            "qbPts": 9.82,
            "rbPts": 36.4,
            "wrPts": 24.3,
            "tePts": 10.3
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 8,
            "wrPts": 8,
            "tePts": 4
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 105.12,
            "pointsAgainst": 137.84,
            "qbPts": 24.72,
            "rbPts": 34.3,
            "wrPts": 22,
            "tePts": 4.1
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 9,
            "qbPts": 4,
            "rbPts": 9,
            "wrPts": 9,
            "tePts": 8
          }
        }
      ]
    },
    "2": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 112.04,
            "pointsAgainst": 102.48,
            "qbPts": 16.64,
            "rbPts": 26.9,
            "wrPts": 44.85,
            "tePts": 0.65
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 4,
            "qbPts": 7,
            "rbPts": 8,
            "wrPts": 4,
            "tePts": 12
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 86.22,
            "pointsAgainst": 117.11,
            "qbPts": 10.57,
            "rbPts": 23.4,
            "wrPts": 29.8,
            "tePts": 11.45
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 8,
            "qbPts": 10,
            "rbPts": 10,
            "wrPts": 8,
            "tePts": 5
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 111.2,
            "pointsAgainst": 105.39,
            "qbPts": 16.2,
            "rbPts": 34.95,
            "wrPts": 29.45,
            "tePts": 17.6
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 5,
            "qbPts": 8,
            "rbPts": 5,
            "wrPts": 9,
            "tePts": 2
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 87.89,
            "pointsAgainst": 120.34,
            "qbPts": 15.54,
            "rbPts": 19.25,
            "wrPts": 19.1,
            "tePts": 11.5
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 9,
            "qbPts": 9,
            "rbPts": 12,
            "wrPts": 12,
            "tePts": 4
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 149.54,
            "pointsAgainst": 92.24,
            "qbPts": 27.54,
            "rbPts": 48.75,
            "wrPts": 43.15,
            "tePts": 10.6
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 1,
            "qbPts": 2,
            "rbPts": 2,
            "wrPts": 5,
            "tePts": 6
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 148.89,
            "pointsAgainst": 93.27,
            "qbPts": 38.24,
            "rbPts": 36.6,
            "wrPts": 41.25,
            "tePts": 21.3
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 2,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 6,
            "tePts": 1
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 115.89,
            "pointsAgainst": 123.84,
            "qbPts": 24.79,
            "rbPts": 23.15,
            "wrPts": 49.2,
            "tePts": 9.75
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 10,
            "qbPts": 3,
            "rbPts": 11,
            "wrPts": 3,
            "tePts": 8
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 121.03,
            "pointsAgainst": 114.65,
            "qbPts": 9.78,
            "rbPts": 41.95,
            "wrPts": 56.05,
            "tePts": 1.25
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 6,
            "qbPts": 11,
            "rbPts": 3,
            "wrPts": 2,
            "tePts": 11
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 122.46,
            "pointsAgainst": 116.78,
            "qbPts": 21.96,
            "rbPts": 51.85,
            "wrPts": 24.1,
            "tePts": 9.05
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 4,
            "rbPts": 1,
            "wrPts": 11,
            "tePts": 9
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 122.03,
            "pointsAgainst": 101,
            "qbPts": 19.88,
            "rbPts": 26,
            "wrPts": 58.25,
            "tePts": 9.9
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 3,
            "qbPts": 6,
            "rbPts": 9,
            "wrPts": 1,
            "tePts": 7
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 88.97,
            "pointsAgainst": 133.49,
            "qbPts": 8.92,
            "rbPts": 27.25,
            "wrPts": 30.45,
            "tePts": 12.35
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 12,
            "rbPts": 7,
            "wrPts": 7,
            "tePts": 3
          },
          "gamesPlayed": 2
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 98.39,
            "pointsAgainst": 143.96,
            "qbPts": 20.44,
            "rbPts": 30.6,
            "wrPts": 24.6,
            "tePts": 7.25
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 12,
            "qbPts": 5,
            "rbPts": 6,
            "wrPts": 10,
            "tePts": 10
          },
          "gamesPlayed": 2
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 94.4,
            "pointsAgainst": 100.6,
            "qbPts": 13.8,
            "rbPts": 11.9,
            "wrPts": 54.4,
            "tePts": 1.3
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 4,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 2,
            "tePts": 12
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 103.88,
            "pointsAgainst": 140.56,
            "qbPts": 7.88,
            "rbPts": 20.9,
            "wrPts": 46.8,
            "tePts": 20.3
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 10,
            "qbPts": 12,
            "rbPts": 8,
            "wrPts": 5,
            "tePts": 2
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 128.74,
            "pointsAgainst": 142.22,
            "qbPts": 14.74,
            "rbPts": 26.8,
            "wrPts": 39.1,
            "tePts": 25.1
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 11,
            "qbPts": 8,
            "rbPts": 7,
            "wrPts": 8,
            "tePts": 1
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 117.98,
            "pointsAgainst": 85.12,
            "qbPts": 26.98,
            "rbPts": 18.1,
            "wrPts": 29.5,
            "tePts": 7.4
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 1,
            "qbPts": 5,
            "rbPts": 9,
            "wrPts": 10,
            "tePts": 9
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 150.08,
            "pointsAgainst": 91.66,
            "qbPts": 28.98,
            "rbPts": 38.3,
            "wrPts": 49.8,
            "tePts": 18
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 2,
            "qbPts": 3,
            "rbPts": 2,
            "wrPts": 3,
            "tePts": 4
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 142.22,
            "pointsAgainst": 128.74,
            "qbPts": 40.82,
            "rbPts": 32,
            "wrPts": 40.3,
            "tePts": 18.1
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 9,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 7,
            "tePts": 3
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 124.18,
            "pointsAgainst": 104.22,
            "qbPts": 28.48,
            "rbPts": 28,
            "wrPts": 49.8,
            "tePts": 5.9
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 6,
            "qbPts": 4,
            "rbPts": 5,
            "wrPts": 4,
            "tePts": 10
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 104.22,
            "pointsAgainst": 124.18,
            "qbPts": 14.12,
            "rbPts": 36.2,
            "wrPts": 41.4,
            "tePts": 2.5
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 8,
            "qbPts": 9,
            "rbPts": 3,
            "wrPts": 6,
            "tePts": 11
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 140.56,
            "pointsAgainst": 103.88,
            "qbPts": 29.76,
            "rbPts": 64.8,
            "wrPts": 21.7,
            "tePts": 8.3
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 5,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 8
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 100.6,
            "pointsAgainst": 94.4,
            "qbPts": 14.8,
            "rbPts": 13,
            "wrPts": 55.9,
            "tePts": 10.9
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 3,
            "qbPts": 7,
            "rbPts": 11,
            "wrPts": 1,
            "tePts": 6
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 85.12,
            "pointsAgainst": 117.98,
            "qbPts": 8.02,
            "rbPts": 18.1,
            "wrPts": 36.6,
            "tePts": 14.4
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 7,
            "qbPts": 11,
            "rbPts": 10,
            "wrPts": 9,
            "tePts": 5
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 91.66,
            "pointsAgainst": 150.08,
            "qbPts": 16.16,
            "rbPts": 26.9,
            "wrPts": 27.2,
            "tePts": 10.4
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 12,
            "qbPts": 6,
            "rbPts": 6,
            "wrPts": 11,
            "tePts": 7
          }
        }
      ]
    },
    "3": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 114.87,
            "pointsAgainst": 114.79,
            "qbPts": 15.64,
            "rbPts": 27.5,
            "wrPts": 45.6,
            "tePts": 2.8
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 5,
            "qbPts": 8,
            "rbPts": 7,
            "wrPts": 4,
            "tePts": 11
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 87.64,
            "pointsAgainst": 115.49,
            "qbPts": 10.94,
            "rbPts": 25.7,
            "wrPts": 30.93,
            "tePts": 10.73
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 6,
            "qbPts": 11,
            "rbPts": 9,
            "wrPts": 9,
            "tePts": 6
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 113.65,
            "pointsAgainst": 96.07,
            "qbPts": 17.25,
            "rbPts": 33.4,
            "wrPts": 32.97,
            "tePts": 16.37
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 7,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 4
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 84.4,
            "pointsAgainst": 119.75,
            "qbPts": 13.83,
            "rbPts": 15.17,
            "wrPts": 20.2,
            "tePts": 16.87
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 9,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 12,
            "tePts": 3
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 135.11,
            "pointsAgainst": 100.87,
            "qbPts": 23.67,
            "rbPts": 42.63,
            "wrPts": 34,
            "tePts": 17.8
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 4,
            "qbPts": 3,
            "rbPts": 3,
            "wrPts": 7,
            "tePts": 2
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 141.51,
            "pointsAgainst": 95.86,
            "qbPts": 31.31,
            "rbPts": 42.63,
            "wrPts": 37.2,
            "tePts": 19.7
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 1,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 6,
            "tePts": 1
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 116.64,
            "pointsAgainst": 117.97,
            "qbPts": 26.95,
            "rbPts": 27.03,
            "wrPts": 47.12,
            "tePts": 7.53
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 8,
            "qbPts": 2,
            "rbPts": 8,
            "wrPts": 2,
            "tePts": 9
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 127.15,
            "pointsAgainst": 116.61,
            "qbPts": 14.45,
            "rbPts": 49.7,
            "wrPts": 45.67,
            "tePts": 1.33
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 9,
            "rbPts": 1,
            "wrPts": 3,
            "tePts": 12
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 115.32,
            "pointsAgainst": 120.11,
            "qbPts": 20.95,
            "rbPts": 47.43,
            "wrPts": 22.43,
            "tePts": 8.5
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 10,
            "qbPts": 4,
            "rbPts": 2,
            "wrPts": 11,
            "tePts": 7
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 118.77,
            "pointsAgainst": 97.49,
            "qbPts": 20.07,
            "rbPts": 25.53,
            "wrPts": 56.63,
            "tePts": 7.87
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 3,
            "qbPts": 5,
            "rbPts": 10,
            "wrPts": 1,
            "tePts": 8
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 96,
            "pointsAgainst": 122.53,
            "qbPts": 7.2,
            "rbPts": 23.3,
            "wrPts": 42.03,
            "tePts": 13.13
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 5,
            "tePts": 5
          },
          "gamesPlayed": 3
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 99.13,
            "pointsAgainst": 132.66,
            "qbPts": 17.83,
            "rbPts": 30.63,
            "wrPts": 28.83,
            "tePts": 4.83
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 12,
            "qbPts": 6,
            "rbPts": 6,
            "wrPts": 10,
            "tePts": 10
          },
          "gamesPlayed": 3
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 120.54,
            "pointsAgainst": 139.4,
            "qbPts": 13.64,
            "rbPts": 28.7,
            "wrPts": 47.1,
            "tePts": 7.1
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 12,
            "qbPts": 8,
            "rbPts": 9,
            "wrPts": 3,
            "tePts": 8
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 90.48,
            "pointsAgainst": 112.24,
            "qbPts": 11.68,
            "rbPts": 30.3,
            "wrPts": 33.2,
            "tePts": 9.3
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 7,
            "qbPts": 10,
            "rbPts": 7,
            "wrPts": 7,
            "tePts": 6
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 118.56,
            "pointsAgainst": 77.42,
            "qbPts": 19.36,
            "rbPts": 30.3,
            "wrPts": 40,
            "tePts": 13.9
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 1,
            "qbPts": 4,
            "rbPts": 8,
            "wrPts": 5,
            "tePts": 5
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 77.42,
            "pointsAgainst": 118.56,
            "qbPts": 10.42,
            "rbPts": 7,
            "wrPts": 22.4,
            "tePts": 27.6
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 9,
            "qbPts": 11,
            "rbPts": 12,
            "wrPts": 10,
            "tePts": 2
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 106.24,
            "pointsAgainst": 118.14,
            "qbPts": 15.94,
            "rbPts": 30.4,
            "wrPts": 15.7,
            "tePts": 32.2
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 8,
            "qbPts": 7,
            "rbPts": 6,
            "wrPts": 12,
            "tePts": 1
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 126.76,
            "pointsAgainst": 101.04,
            "qbPts": 17.46,
            "rbPts": 54.7,
            "wrPts": 29.1,
            "tePts": 16.5
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 4,
            "qbPts": 6,
            "rbPts": 2,
            "wrPts": 8,
            "tePts": 3
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 118.14,
            "pointsAgainst": 106.24,
            "qbPts": 31.28,
            "rbPts": 34.8,
            "wrPts": 42.96,
            "tePts": 3.1
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 4,
            "tePts": 10
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 139.4,
            "pointsAgainst": 120.54,
            "qbPts": 23.8,
            "rbPts": 65.2,
            "wrPts": 24.9,
            "tePts": 1.5
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 9,
            "tePts": 11
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 101.04,
            "pointsAgainst": 126.76,
            "qbPts": 18.94,
            "rbPts": 38.6,
            "wrPts": 19.1,
            "tePts": 7.4
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 11,
            "qbPts": 5,
            "rbPts": 3,
            "wrPts": 11,
            "tePts": 7
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 112.24,
            "pointsAgainst": 90.48,
            "qbPts": 20.44,
            "rbPts": 24.6,
            "wrPts": 53.4,
            "tePts": 3.8
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 2,
            "qbPts": 3,
            "rbPts": 10,
            "wrPts": 2,
            "tePts": 9
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 110.06,
            "pointsAgainst": 100.62,
            "qbPts": 3.76,
            "rbPts": 15.4,
            "wrPts": 65.2,
            "tePts": 14.7
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 3,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 1,
            "tePts": 4
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.62,
            "pointsAgainst": 110.06,
            "qbPts": 12.62,
            "rbPts": 30.7,
            "wrPts": 37.3,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 6,
            "qbPts": 9,
            "rbPts": 5,
            "wrPts": 6,
            "tePts": 12
          }
        }
      ]
    },
    "4": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 110.9,
            "pointsAgainst": 110.29,
            "qbPts": 17.1,
            "rbPts": 23.33,
            "wrPts": 45.7,
            "tePts": 5.03
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 4,
            "qbPts": 7,
            "rbPts": 10,
            "wrPts": 3,
            "tePts": 11
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 90.93,
            "pointsAgainst": 111.55,
            "qbPts": 13.98,
            "rbPts": 27.45,
            "wrPts": 31.17,
            "tePts": 9.08
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 5,
            "qbPts": 10,
            "rbPts": 9,
            "wrPts": 10,
            "tePts": 8
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 111.49,
            "pointsAgainst": 98.7,
            "qbPts": 18.06,
            "rbPts": 33.28,
            "wrPts": 31.53,
            "tePts": 16.13
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 1,
            "qbPts": 6,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 4
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 92.87,
            "pointsAgainst": 123.34,
            "qbPts": 12.8,
            "rbPts": 17.73,
            "wrPts": 25.8,
            "tePts": 17.8
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 10,
            "qbPts": 11,
            "rbPts": 12,
            "wrPts": 11,
            "tePts": 1
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 125.53,
            "pointsAgainst": 100.4,
            "qbPts": 21.03,
            "rbPts": 35.95,
            "wrPts": 33.95,
            "tePts": 17.6
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 2,
            "qbPts": 3,
            "rbPts": 5,
            "wrPts": 7,
            "tePts": 2
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 146.76,
            "pointsAgainst": 110.12,
            "qbPts": 28.12,
            "rbPts": 42.98,
            "wrPts": 46.63,
            "tePts": 17.3
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 3,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 2,
            "tePts": 3
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 126.56,
            "pointsAgainst": 116.77,
            "qbPts": 25.12,
            "rbPts": 34.28,
            "wrPts": 44.29,
            "tePts": 11.88
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 9,
            "qbPts": 2,
            "rbPts": 6,
            "wrPts": 4,
            "tePts": 7
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 120.3,
            "pointsAgainst": 112.66,
            "qbPts": 14.83,
            "rbPts": 45.45,
            "wrPts": 39.98,
            "tePts": 1.55
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 6,
            "qbPts": 9,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 12
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 113.14,
            "pointsAgainst": 116.33,
            "qbPts": 20.24,
            "rbPts": 46.77,
            "wrPts": 18.65,
            "tePts": 11.98
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 8,
            "qbPts": 4,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 6
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 127.3,
            "pointsAgainst": 113.75,
            "qbPts": 19.77,
            "rbPts": 28.78,
            "wrPts": 61.18,
            "tePts": 6.33
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 5,
            "rbPts": 8,
            "wrPts": 1,
            "tePts": 10
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 100.29,
            "pointsAgainst": 130.98,
            "qbPts": 11.94,
            "rbPts": 22.88,
            "wrPts": 41.85,
            "tePts": 12.13
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 5,
            "tePts": 5
          },
          "gamesPlayed": 4
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 107.88,
            "pointsAgainst": 129.07,
            "qbPts": 16.76,
            "rbPts": 36.92,
            "wrPts": 32.15,
            "tePts": 6.55
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 11,
            "qbPts": 8,
            "rbPts": 4,
            "wrPts": 8,
            "tePts": 9
          },
          "gamesPlayed": 4
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 98.96,
            "pointsAgainst": 96.78,
            "qbPts": 21.46,
            "rbPts": 10.8,
            "wrPts": 46,
            "tePts": 11.7
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 1,
            "qbPts": 3,
            "rbPts": 12,
            "wrPts": 3,
            "tePts": 6
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 100.78,
            "pointsAgainst": 99.74,
            "qbPts": 23.08,
            "rbPts": 32.7,
            "wrPts": 31.9,
            "tePts": 4.1
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 10
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 104.98,
            "pointsAgainst": 106.6,
            "qbPts": 20.48,
            "rbPts": 32.9,
            "wrPts": 27.2,
            "tePts": 15.4
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 6,
            "qbPts": 4,
            "rbPts": 6,
            "wrPts": 10,
            "tePts": 5
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 118.28,
            "pointsAgainst": 134.12,
            "qbPts": 9.68,
            "rbPts": 25.4,
            "wrPts": 42.6,
            "tePts": 20.6
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 9,
            "qbPts": 12,
            "rbPts": 9,
            "wrPts": 4,
            "tePts": 3
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 96.78,
            "pointsAgainst": 98.96,
            "qbPts": 13.08,
            "rbPts": 15.9,
            "wrPts": 33.8,
            "tePts": 17
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 2,
            "qbPts": 11,
            "rbPts": 11,
            "wrPts": 8,
            "tePts": 4
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 162.52,
            "pointsAgainst": 152.88,
            "qbPts": 18.52,
            "rbPts": 44,
            "wrPts": 74.9,
            "tePts": 10.1
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 7,
            "rbPts": 4,
            "wrPts": 1,
            "tePts": 8
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 156.32,
            "pointsAgainst": 113.16,
            "qbPts": 19.62,
            "rbPts": 56,
            "wrPts": 35.8,
            "tePts": 24.9
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 5,
            "rbPts": 1,
            "wrPts": 7,
            "tePts": 1
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 99.74,
            "pointsAgainst": 100.78,
            "qbPts": 15.94,
            "rbPts": 32.7,
            "wrPts": 22.9,
            "tePts": 2.2
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 4,
            "qbPts": 9,
            "rbPts": 8,
            "wrPts": 11,
            "tePts": 11
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 106.6,
            "pointsAgainst": 104.98,
            "qbPts": 18.1,
            "rbPts": 44.8,
            "wrPts": 7.3,
            "tePts": 22.4
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 5,
            "qbPts": 8,
            "rbPts": 3,
            "wrPts": 12,
            "tePts": 2
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 152.88,
            "pointsAgainst": 162.52,
            "qbPts": 18.88,
            "rbPts": 38.5,
            "wrPts": 74.8,
            "tePts": 1.7
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 12,
            "qbPts": 6,
            "rbPts": 5,
            "wrPts": 2,
            "tePts": 12
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 113.16,
            "pointsAgainst": 156.32,
            "qbPts": 26.16,
            "rbPts": 21.6,
            "wrPts": 41.3,
            "tePts": 9.1
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 11,
            "qbPts": 1,
            "rbPts": 10,
            "wrPts": 6,
            "tePts": 9
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 134.12,
            "pointsAgainst": 118.28,
            "qbPts": 13.52,
            "rbPts": 55.8,
            "wrPts": 42.1,
            "tePts": 11.7
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 8,
            "qbPts": 10,
            "rbPts": 2,
            "wrPts": 5,
            "tePts": 7
          }
        }
      ]
    },
    "5": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 112.04,
            "pointsAgainst": 116.46,
            "qbPts": 16.42,
            "rbPts": 22.06,
            "wrPts": 48.96,
            "tePts": 4.8
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 8,
            "qbPts": 8,
            "rbPts": 11,
            "wrPts": 3,
            "tePts": 11
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 91.71,
            "pointsAgainst": 112.93,
            "qbPts": 15.37,
            "rbPts": 24.6,
            "wrPts": 34.1,
            "tePts": 8.24
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 6,
            "qbPts": 11,
            "rbPts": 9,
            "wrPts": 7,
            "tePts": 8
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 108.7,
            "pointsAgainst": 99.66,
            "qbPts": 20.24,
            "rbPts": 27.7,
            "wrPts": 30.34,
            "tePts": 14.02
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 4,
            "rbPts": 8,
            "wrPts": 9,
            "tePts": 4
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 93.64,
            "pointsAgainst": 122.26,
            "qbPts": 15.7,
            "rbPts": 18,
            "wrPts": 25.5,
            "tePts": 18.84
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 9,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 11,
            "tePts": 1
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 124.11,
            "pointsAgainst": 99.28,
            "qbPts": 21.17,
            "rbPts": 35.28,
            "wrPts": 33.7,
            "tePts": 15.56
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 1,
            "qbPts": 3,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 157.07,
            "pointsAgainst": 115.52,
            "qbPts": 28.59,
            "rbPts": 42.1,
            "wrPts": 51.42,
            "tePts": 18.16
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 7,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 2,
            "tePts": 2
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 123.9,
            "pointsAgainst": 107.37,
            "qbPts": 23.33,
            "rbPts": 32.14,
            "wrPts": 47.59,
            "tePts": 9.84
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 6,
            "wrPts": 4,
            "tePts": 7
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 123.67,
            "pointsAgainst": 129.78,
            "qbPts": 11.83,
            "rbPts": 48.78,
            "wrPts": 37.46,
            "tePts": 4
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 12
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 114.1,
            "pointsAgainst": 112.4,
            "qbPts": 18.72,
            "rbPts": 49.42,
            "wrPts": 17.42,
            "tePts": 13.54
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 5,
            "qbPts": 5,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 6
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 122.54,
            "pointsAgainst": 110.51,
            "qbPts": 17.48,
            "rbPts": 28.94,
            "wrPts": 58.9,
            "tePts": 6.02
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 4,
            "qbPts": 6,
            "rbPts": 7,
            "wrPts": 1,
            "tePts": 9
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 108.46,
            "pointsAgainst": 128.11,
            "qbPts": 17.44,
            "rbPts": 22.1,
            "wrPts": 42.14,
            "tePts": 13.98
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 11,
            "qbPts": 7,
            "rbPts": 10,
            "wrPts": 5,
            "tePts": 5
          },
          "gamesPlayed": 5
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.26,
            "pointsAgainst": 125.9,
            "qbPts": 16,
            "rbPts": 37.5,
            "wrPts": 28.24,
            "tePts": 5.52
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 10,
            "qbPts": 9,
            "rbPts": 4,
            "wrPts": 10,
            "tePts": 10
          },
          "gamesPlayed": 5
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 116.62,
            "pointsAgainst": 141.16,
            "qbPts": 13.72,
            "rbPts": 17,
            "wrPts": 62,
            "tePts": 3.9
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 11,
            "qbPts": 8,
            "rbPts": 10,
            "wrPts": 2,
            "tePts": 10
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 94.84,
            "pointsAgainst": 118.44,
            "qbPts": 20.94,
            "rbPts": 13.2,
            "wrPts": 45.8,
            "tePts": 4.9
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 9,
            "qbPts": 6,
            "rbPts": 11,
            "wrPts": 5,
            "tePts": 8
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 97.54,
            "pointsAgainst": 103.5,
            "qbPts": 28.94,
            "rbPts": 5.4,
            "wrPts": 25.6,
            "tePts": 5.6
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 5,
            "qbPts": 3,
            "rbPts": 12,
            "wrPts": 9,
            "tePts": 7
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 96.72,
            "pointsAgainst": 117.94,
            "qbPts": 27.32,
            "rbPts": 19.1,
            "wrPts": 24.3,
            "tePts": 23
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 8,
            "qbPts": 4,
            "rbPts": 8,
            "wrPts": 10,
            "tePts": 1
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 118.44,
            "pointsAgainst": 94.84,
            "qbPts": 21.74,
            "rbPts": 32.6,
            "wrPts": 32.7,
            "tePts": 7.4
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 2,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 7,
            "tePts": 6
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 198.3,
            "pointsAgainst": 137.14,
            "qbPts": 30.5,
            "rbPts": 38.6,
            "wrPts": 70.6,
            "tePts": 21.6
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 2,
            "rbPts": 4,
            "wrPts": 1,
            "tePts": 2
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 113.26,
            "pointsAgainst": 69.78,
            "qbPts": 16.16,
            "rbPts": 23.6,
            "wrPts": 60.8,
            "tePts": 1.7
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 1,
            "qbPts": 7,
            "rbPts": 7,
            "wrPts": 3,
            "tePts": 11
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 137.14,
            "pointsAgainst": 198.3,
            "qbPts": -0.16,
            "rbPts": 62.1,
            "wrPts": 27.4,
            "tePts": 13.8
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 1,
            "wrPts": 8,
            "tePts": 5
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 117.94,
            "pointsAgainst": 96.72,
            "qbPts": 12.64,
            "rbPts": 60,
            "wrPts": 12.5,
            "tePts": 19.8
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 3,
            "qbPts": 10,
            "rbPts": 2,
            "wrPts": 12,
            "tePts": 4
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 103.5,
            "pointsAgainst": 97.54,
            "qbPts": 8.3,
            "rbPts": 29.6,
            "wrPts": 49.8,
            "tePts": 4.8
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 4,
            "qbPts": 11,
            "rbPts": 6,
            "wrPts": 4,
            "tePts": 9
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 141.16,
            "pointsAgainst": 116.62,
            "qbPts": 39.46,
            "rbPts": 19,
            "wrPts": 43.3,
            "tePts": 21.4
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 1,
            "rbPts": 9,
            "wrPts": 6,
            "tePts": 3
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 69.78,
            "pointsAgainst": 113.26,
            "qbPts": 13,
            "rbPts": 39.8,
            "wrPts": 12.58,
            "tePts": 1.4
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 6,
            "qbPts": 9,
            "rbPts": 3,
            "wrPts": 11,
            "tePts": 12
          }
        }
      ]
    },
    "6": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 107.12,
            "pointsAgainst": 111.42,
            "qbPts": 16.99,
            "rbPts": 20.95,
            "wrPts": 46.23,
            "tePts": 5.45
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 6,
            "qbPts": 9,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 9
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 92.1,
            "pointsAgainst": 112.67,
            "qbPts": 13.89,
            "rbPts": 22.33,
            "wrPts": 35.6,
            "tePts": 9.62
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 7,
            "qbPts": 11,
            "rbPts": 10,
            "wrPts": 7,
            "tePts": 8
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 112.01,
            "pointsAgainst": 100.26,
            "qbPts": 20.36,
            "rbPts": 30.35,
            "wrPts": 32.9,
            "tePts": 13.23
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 1,
            "qbPts": 4,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 6
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 94.05,
            "pointsAgainst": 125.14,
            "qbPts": 15.9,
            "rbPts": 17.93,
            "wrPts": 27.68,
            "tePts": 17.53
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 10,
            "tePts": 1
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 123.25,
            "pointsAgainst": 103.44,
            "qbPts": 22.2,
            "rbPts": 34.35,
            "wrPts": 34.25,
            "tePts": 15.95
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 2,
            "qbPts": 3,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 151.59,
            "pointsAgainst": 116.09,
            "qbPts": 26.88,
            "rbPts": 40.35,
            "wrPts": 49.68,
            "tePts": 17.18
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 8,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 2
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 126.51,
            "pointsAgainst": 105.49,
            "qbPts": 22.33,
            "rbPts": 31.28,
            "wrPts": 51.56,
            "tePts": 10.67
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 120.26,
            "pointsAgainst": 129.59,
            "qbPts": 13.23,
            "rbPts": 44.48,
            "wrPts": 36.98,
            "tePts": 4.9
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 12
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 114.04,
            "pointsAgainst": 110.44,
            "qbPts": 17.44,
            "rbPts": 50.97,
            "wrPts": 17.03,
            "tePts": 15.27
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 4,
            "qbPts": 7,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 4
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 118.88,
            "pointsAgainst": 111.04,
            "qbPts": 17.65,
            "rbPts": 28.55,
            "wrPts": 55.43,
            "tePts": 5.25
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 6,
            "rbPts": 8,
            "wrPts": 1,
            "tePts": 10
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 108.95,
            "pointsAgainst": 122.44,
            "qbPts": 18.5,
            "rbPts": 22.9,
            "wrPts": 40.88,
            "tePts": 13.67
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 10,
            "qbPts": 5,
            "rbPts": 9,
            "wrPts": 5,
            "tePts": 5
          },
          "gamesPlayed": 6
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 97.92,
            "pointsAgainst": 118.68,
            "qbPts": 17.19,
            "rbPts": 35.8,
            "wrPts": 25.35,
            "tePts": 4.92
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 9,
            "qbPts": 8,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 11
          },
          "gamesPlayed": 6
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 82.54,
            "pointsAgainst": 86.2,
            "qbPts": 19.84,
            "rbPts": 15.4,
            "wrPts": 32.6,
            "tePts": 8.7
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 11,
            "wrPts": 10,
            "tePts": 10
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 94.08,
            "pointsAgainst": 111.4,
            "qbPts": 6.48,
            "rbPts": 11,
            "wrPts": 43.1,
            "tePts": 16.5
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 7,
            "qbPts": 12,
            "rbPts": 12,
            "wrPts": 3,
            "tePts": 3
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 128.6,
            "pointsAgainst": 103.24,
            "qbPts": 21,
            "rbPts": 43.6,
            "wrPts": 45.7,
            "tePts": 9.3
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 6,
            "qbPts": 4,
            "rbPts": 2,
            "wrPts": 2,
            "tePts": 9
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 96.08,
            "pointsAgainst": 139.56,
            "qbPts": 16.88,
            "rbPts": 17.6,
            "wrPts": 38.6,
            "tePts": 11
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 12,
            "qbPts": 10,
            "rbPts": 10,
            "wrPts": 5,
            "tePts": 7
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 118.94,
            "pointsAgainst": 124.2,
            "qbPts": 27.34,
            "rbPts": 29.7,
            "wrPts": 37,
            "tePts": 17.9
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 10,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 7,
            "tePts": 2
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 124.2,
            "pointsAgainst": 118.94,
            "qbPts": 18.3,
            "rbPts": 31.6,
            "wrPts": 41,
            "tePts": 12.3
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 9,
            "qbPts": 8,
            "rbPts": 3,
            "wrPts": 4,
            "tePts": 5
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 139.56,
            "pointsAgainst": 96.08,
            "qbPts": 17.36,
            "rbPts": 27,
            "wrPts": 71.4,
            "tePts": 14.8
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 4,
            "qbPts": 9,
            "rbPts": 6,
            "wrPts": 1,
            "tePts": 4
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 103.24,
            "pointsAgainst": 128.6,
            "qbPts": 20.24,
            "rbPts": 23,
            "wrPts": 34.6,
            "tePts": 9.4
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 11,
            "qbPts": 5,
            "rbPts": 9,
            "wrPts": 8,
            "tePts": 8
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 113.72,
            "pointsAgainst": 100.62,
            "qbPts": 11.02,
            "rbPts": 58.7,
            "wrPts": 15.1,
            "tePts": 23.9
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 11,
            "rbPts": 1,
            "wrPts": 11,
            "tePts": 1
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 100.62,
            "pointsAgainst": 113.72,
            "qbPts": 18.52,
            "rbPts": 26.6,
            "wrPts": 38.1,
            "tePts": 1.4
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 8,
            "qbPts": 7,
            "rbPts": 8,
            "wrPts": 6,
            "tePts": 12
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 111.4,
            "pointsAgainst": 94.08,
            "qbPts": 23.8,
            "rbPts": 26.9,
            "wrPts": 34.6,
            "tePts": 12.1
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 6
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 86.2,
            "pointsAgainst": 82.54,
            "qbPts": 23.1,
            "rbPts": 27.3,
            "wrPts": 10.9,
            "tePts": 1.9
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 1,
            "qbPts": 3,
            "rbPts": 5,
            "wrPts": 12,
            "tePts": 11
          }
        }
      ]
    },
    "7": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 106.97,
            "pointsAgainst": 113.33,
            "qbPts": 17.72,
            "rbPts": 22.11,
            "wrPts": 42.9,
            "tePts": 7.51
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 7,
            "qbPts": 8,
            "rbPts": 11,
            "wrPts": 5,
            "tePts": 9
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 91.99,
            "pointsAgainst": 110.97,
            "qbPts": 14.26,
            "rbPts": 28.96,
            "wrPts": 30.79,
            "tePts": 9.13
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 5,
            "qbPts": 11,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 8
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 111.81,
            "pointsAgainst": 95.81,
            "qbPts": 20.03,
            "rbPts": 29.56,
            "wrPts": 35.11,
            "tePts": 12.54
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 1,
            "qbPts": 3,
            "rbPts": 6,
            "wrPts": 7,
            "tePts": 6
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 97.37,
            "pointsAgainst": 125.18,
            "qbPts": 16.13,
            "rbPts": 21.03,
            "wrPts": 28,
            "tePts": 16.93
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 10,
            "tePts": 2
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 115.51,
            "pointsAgainst": 104.46,
            "qbPts": 19.88,
            "rbPts": 31.37,
            "wrPts": 34.61,
            "tePts": 15.79
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 2,
            "qbPts": 4,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 147.42,
            "pointsAgainst": 119.4,
            "qbPts": 24.91,
            "rbPts": 40.93,
            "wrPts": 46.84,
            "tePts": 18.6
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 9,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 1
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 126.27,
            "pointsAgainst": 105.57,
            "qbPts": 20.86,
            "rbPts": 28.76,
            "wrPts": 54.64,
            "tePts": 11.16
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 8,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 118.25,
            "pointsAgainst": 128.1,
            "qbPts": 13.76,
            "rbPts": 43.31,
            "wrPts": 35.37,
            "tePts": 6.09
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 10
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 114.77,
            "pointsAgainst": 109.83,
            "qbPts": 19.07,
            "rbPts": 52.64,
            "wrPts": 16.94,
            "tePts": 13.54
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 4,
            "qbPts": 6,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 4
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 119.81,
            "pointsAgainst": 111.94,
            "qbPts": 18.04,
            "rbPts": 28.73,
            "wrPts": 56.49,
            "tePts": 4.99
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 6,
            "qbPts": 7,
            "rbPts": 9,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 113.28,
            "pointsAgainst": 122.43,
            "qbPts": 19.78,
            "rbPts": 24.01,
            "wrPts": 43.09,
            "tePts": 13.11
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 10,
            "qbPts": 5,
            "rbPts": 10,
            "wrPts": 4,
            "tePts": 5
          },
          "gamesPlayed": 7
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 98.32,
            "pointsAgainst": 114.77,
            "qbPts": 17.65,
            "rbPts": 34.67,
            "wrPts": 24.91,
            "tePts": 6.09
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 8,
            "qbPts": 9,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 11
          },
          "gamesPlayed": 7
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 106.02,
            "pointsAgainst": 124.82,
            "qbPts": 22.12,
            "rbPts": 29.1,
            "wrPts": 22.9,
            "tePts": 19.9
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 10,
            "qbPts": 3,
            "rbPts": 8,
            "wrPts": 9,
            "tePts": 2
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 91.32,
            "pointsAgainst": 100.72,
            "qbPts": 16.52,
            "rbPts": 68.7,
            "wrPts": 1.9,
            "tePts": 6.2
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 3,
            "qbPts": 9,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 10
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 110.62,
            "pointsAgainst": 69.1,
            "qbPts": 18.02,
            "rbPts": 24.8,
            "wrPts": 48.4,
            "tePts": 8.4
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 1,
            "qbPts": 6,
            "rbPts": 10,
            "wrPts": 4,
            "tePts": 9
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 117.3,
            "pointsAgainst": 125.4,
            "qbPts": 17.5,
            "rbPts": 39.6,
            "wrPts": 29.9,
            "tePts": 13.3
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 11,
            "qbPts": 7,
            "rbPts": 4,
            "wrPts": 6,
            "tePts": 5
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 69.1,
            "pointsAgainst": 110.62,
            "qbPts": 6,
            "rbPts": 13.5,
            "wrPts": 36.8,
            "tePts": 14.8
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 6,
            "qbPts": 12,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 3
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 122.38,
            "pointsAgainst": 139.24,
            "qbPts": 13.08,
            "rbPts": 44.4,
            "wrPts": 29.8,
            "tePts": 27.1
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 10,
            "rbPts": 3,
            "wrPts": 7,
            "tePts": 1
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 124.82,
            "pointsAgainst": 106.02,
            "qbPts": 12.02,
            "rbPts": 13.6,
            "wrPts": 73.1,
            "tePts": 14.1
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 4,
            "qbPts": 11,
            "rbPts": 11,
            "wrPts": 1,
            "tePts": 4
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 106.16,
            "pointsAgainst": 119.18,
            "qbPts": 16.96,
            "rbPts": 36.3,
            "wrPts": 25.7,
            "tePts": 13.2
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 8,
            "qbPts": 8,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 6
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 119.18,
            "pointsAgainst": 106.16,
            "qbPts": 28.88,
            "rbPts": 62.7,
            "wrPts": 16.4,
            "tePts": 3.2
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 1,
            "rbPts": 2,
            "wrPts": 11,
            "tePts": 12
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 125.4,
            "pointsAgainst": 117.3,
            "qbPts": 20.4,
            "rbPts": 29.8,
            "wrPts": 62.8,
            "tePts": 3.4
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 5,
            "rbPts": 7,
            "wrPts": 2,
            "tePts": 11
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 139.24,
            "pointsAgainst": 122.38,
            "qbPts": 27.44,
            "rbPts": 30.7,
            "wrPts": 56.3,
            "tePts": 9.8
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 9,
            "qbPts": 2,
            "rbPts": 6,
            "wrPts": 3,
            "tePts": 8
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.72,
            "pointsAgainst": 91.32,
            "qbPts": 20.42,
            "rbPts": 27.9,
            "wrPts": 22.3,
            "tePts": 13.1
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 2,
            "qbPts": 4,
            "rbPts": 9,
            "wrPts": 10,
            "tePts": 7
          }
        }
      ]
    },
    "8": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 100.69,
            "pointsAgainst": 114.23,
            "qbPts": 17.26,
            "rbPts": 20.5,
            "wrPts": 40.17,
            "tePts": 8.01
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 7,
            "qbPts": 7,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 10
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 95.53,
            "pointsAgainst": 108.94,
            "qbPts": 14.73,
            "rbPts": 29.79,
            "wrPts": 31.86,
            "tePts": 9.28
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 4,
            "qbPts": 11,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 8
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 111.79,
            "pointsAgainst": 98.21,
            "qbPts": 19.4,
            "rbPts": 30.71,
            "wrPts": 34.61,
            "tePts": 12.44
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 1,
            "qbPts": 5,
            "rbPts": 6,
            "wrPts": 8,
            "tePts": 5
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 100.26,
            "pointsAgainst": 116.63,
            "qbPts": 15.15,
            "rbPts": 21.56,
            "wrPts": 27.14,
            "tePts": 19.79
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 8,
            "qbPts": 10,
            "rbPts": 11,
            "wrPts": 10,
            "tePts": 1
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 116.82,
            "pointsAgainst": 105.44,
            "qbPts": 19.82,
            "rbPts": 32.94,
            "wrPts": 35.45,
            "tePts": 14.36
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 2,
            "qbPts": 4,
            "rbPts": 5,
            "wrPts": 7,
            "tePts": 3
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 145.98,
            "pointsAgainst": 120.47,
            "qbPts": 25.11,
            "rbPts": 39.03,
            "wrPts": 46.04,
            "tePts": 18.8
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 2
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 122.33,
            "pointsAgainst": 107.41,
            "qbPts": 18.69,
            "rbPts": 29.28,
            "wrPts": 53.11,
            "tePts": 10.51
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 6,
            "rbPts": 8,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 118.9,
            "pointsAgainst": 125.29,
            "qbPts": 14.73,
            "rbPts": 44.49,
            "wrPts": 36.03,
            "tePts": 5.65
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 12
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 114.46,
            "pointsAgainst": 111.85,
            "qbPts": 21.62,
            "rbPts": 52.19,
            "wrPts": 16.36,
            "tePts": 12.66
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 5,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 4
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 118.04,
            "pointsAgainst": 113.37,
            "qbPts": 15.79,
            "rbPts": 28.88,
            "wrPts": 53.19,
            "tePts": 6.69
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 6,
            "qbPts": 8,
            "rbPts": 9,
            "wrPts": 1,
            "tePts": 11
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 113.5,
            "pointsAgainst": 121.07,
            "qbPts": 20.12,
            "rbPts": 23.34,
            "wrPts": 45.22,
            "tePts": 12.2
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 11,
            "qbPts": 3,
            "rbPts": 10,
            "wrPts": 4,
            "tePts": 6
          },
          "gamesPlayed": 8
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 102.03,
            "pointsAgainst": 117.4,
            "qbPts": 15.21,
            "rbPts": 36.88,
            "wrPts": 25.32,
            "tePts": 8.25
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 9,
            "qbPts": 9,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 9
          },
          "gamesPlayed": 8
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 56.78,
            "pointsAgainst": 120.48,
            "qbPts": 13.98,
            "rbPts": 9.2,
            "wrPts": 21.1,
            "tePts": 11.5
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 8,
            "qbPts": 8,
            "rbPts": 12,
            "wrPts": 10,
            "tePts": 6
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 120.3,
            "pointsAgainst": 94.76,
            "qbPts": 18,
            "rbPts": 35.6,
            "wrPts": 39.4,
            "tePts": 10.3
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 6,
            "wrPts": 6,
            "tePts": 7
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 111.58,
            "pointsAgainst": 115.06,
            "qbPts": 14.98,
            "rbPts": 38.8,
            "wrPts": 31.1,
            "tePts": 11.7
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 6,
            "qbPts": 7,
            "rbPts": 5,
            "wrPts": 7,
            "tePts": 5
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 120.48,
            "pointsAgainst": 56.78,
            "qbPts": 8.28,
            "rbPts": 25.3,
            "wrPts": 21.1,
            "tePts": 39.8
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 1,
            "qbPts": 9,
            "rbPts": 10,
            "wrPts": 11,
            "tePts": 1
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 126,
            "pointsAgainst": 112.28,
            "qbPts": 19.4,
            "rbPts": 43.9,
            "wrPts": 41.3,
            "tePts": 4.4
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 5,
            "qbPts": 5,
            "rbPts": 4,
            "wrPts": 3,
            "tePts": 11
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 135.86,
            "pointsAgainst": 128,
            "qbPts": 26.56,
            "rbPts": 25.7,
            "wrPts": 40.4,
            "tePts": 20.2
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 11,
            "qbPts": 2,
            "rbPts": 9,
            "wrPts": 5,
            "tePts": 3
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 94.76,
            "pointsAgainst": 120.3,
            "qbPts": 3.46,
            "rbPts": 32.9,
            "wrPts": 42.4,
            "tePts": 6
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 7,
            "qbPts": 10,
            "rbPts": 7,
            "wrPts": 2,
            "tePts": 9
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 123.42,
            "pointsAgainst": 105.6,
            "qbPts": 21.52,
            "rbPts": 52.7,
            "wrPts": 40.6,
            "tePts": 2.6
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 3,
            "qbPts": 4,
            "rbPts": 1,
            "wrPts": 4,
            "tePts": 12
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 112.28,
            "pointsAgainst": 126,
            "qbPts": 39.48,
            "rbPts": 49,
            "wrPts": 12.3,
            "tePts": 6.5
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 10,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 12,
            "tePts": 8
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 105.6,
            "pointsAgainst": 123.42,
            "qbPts": 0,
            "rbPts": 29.9,
            "wrPts": 30.1,
            "tePts": 18.6
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 9,
            "qbPts": 11,
            "rbPts": 8,
            "wrPts": 8,
            "tePts": 4
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 115.06,
            "pointsAgainst": 111.58,
            "qbPts": 22.46,
            "rbPts": 18.6,
            "wrPts": 60.2,
            "tePts": 5.8
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 4,
            "qbPts": 3,
            "rbPts": 11,
            "wrPts": 1,
            "tePts": 10
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 128,
            "pointsAgainst": 135.86,
            "qbPts": -1.9,
            "rbPts": 52.3,
            "wrPts": 28.2,
            "tePts": 23.4
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 9,
            "tePts": 2
          }
        }
      ]
    },
    "9": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 98.96,
            "pointsAgainst": 109.86,
            "qbPts": 16.76,
            "rbPts": 20.29,
            "wrPts": 38.97,
            "tePts": 8.17
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 4,
            "qbPts": 7,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 10
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 93.24,
            "pointsAgainst": 106.29,
            "qbPts": 13.92,
            "rbPts": 28.16,
            "wrPts": 30.51,
            "tePts": 8.77
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 2,
            "qbPts": 12,
            "rbPts": 9,
            "wrPts": 9,
            "tePts": 8
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 113.06,
            "pointsAgainst": 97.55,
            "qbPts": 18.86,
            "rbPts": 33.01,
            "wrPts": 35.32,
            "tePts": 12.98
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 1,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 7,
            "tePts": 4
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 100.52,
            "pointsAgainst": 116.94,
            "qbPts": 14.71,
            "rbPts": 22.12,
            "wrPts": 26.51,
            "tePts": 20.07
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 8,
            "qbPts": 10,
            "rbPts": 11,
            "wrPts": 10,
            "tePts": 1
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 113.64,
            "pointsAgainst": 107.92,
            "qbPts": 19.13,
            "rbPts": 30.89,
            "wrPts": 34.54,
            "tePts": 13.86
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 3,
            "qbPts": 4,
            "rbPts": 6,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 145.72,
            "pointsAgainst": 117.49,
            "qbPts": 23.75,
            "rbPts": 40.39,
            "wrPts": 46.38,
            "tePts": 18.09
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 9,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 4,
            "tePts": 2
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 119.14,
            "pointsAgainst": 111.44,
            "qbPts": 16.61,
            "rbPts": 28.27,
            "wrPts": 51.88,
            "tePts": 10.16
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 6,
            "qbPts": 8,
            "rbPts": 7,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 118.95,
            "pointsAgainst": 122.77,
            "qbPts": 17.12,
            "rbPts": 41.38,
            "wrPts": 36.62,
            "tePts": 6.83
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 6,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 11
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 114.65,
            "pointsAgainst": 113.47,
            "qbPts": 22.5,
            "rbPts": 53.12,
            "wrPts": 15.63,
            "tePts": 12.06
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 7,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 5
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 119.12,
            "pointsAgainst": 110.57,
            "qbPts": 15.44,
            "rbPts": 28.21,
            "wrPts": 54.93,
            "tePts": 6.2
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 5,
            "qbPts": 9,
            "rbPts": 8,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 114.94,
            "pointsAgainst": 120.52,
            "qbPts": 19.91,
            "rbPts": 22.46,
            "wrPts": 47.36,
            "tePts": 11.78
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 11,
            "qbPts": 3,
            "rbPts": 10,
            "wrPts": 3,
            "tePts": 6
          },
          "gamesPlayed": 9
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.94,
            "pointsAgainst": 118.06,
            "qbPts": 13.94,
            "rbPts": 37.04,
            "wrPts": 24.38,
            "tePts": 8.69
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 10,
            "qbPts": 11,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 9
          },
          "gamesPlayed": 9
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 85.06,
            "pointsAgainst": 74.9,
            "qbPts": 12.76,
            "rbPts": 18.6,
            "wrPts": 29.3,
            "tePts": 9.4
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 1,
            "qbPts": 7,
            "rbPts": 8,
            "wrPts": 7,
            "tePts": 7
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 74.9,
            "pointsAgainst": 85.06,
            "qbPts": 7.4,
            "rbPts": 15.1,
            "wrPts": 19.7,
            "tePts": 4.7
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 2,
            "qbPts": 10,
            "rbPts": 11,
            "wrPts": 10,
            "tePts": 11
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 123.26,
            "pointsAgainst": 92.22,
            "qbPts": 14.56,
            "rbPts": 51.4,
            "wrPts": 41,
            "tePts": 17.3
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 4,
            "qbPts": 4,
            "rbPts": 2,
            "wrPts": 6,
            "tePts": 2
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 102.62,
            "pointsAgainst": 119.38,
            "qbPts": 11.22,
            "rbPts": 26.6,
            "wrPts": 21.5,
            "tePts": 22.3
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 8,
            "qbPts": 9,
            "rbPts": 5,
            "wrPts": 9,
            "tePts": 1
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 88.16,
            "pointsAgainst": 127.74,
            "qbPts": 13.58,
            "rbPts": 14.48,
            "wrPts": 27.3,
            "tePts": 9.8
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 5,
            "rbPts": 12,
            "wrPts": 8,
            "tePts": 6
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 143.66,
            "pointsAgainst": 93.6,
            "qbPts": 12.86,
            "rbPts": 51.3,
            "wrPts": 49.1,
            "tePts": 12.4
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 5,
            "qbPts": 6,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 4
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 93.6,
            "pointsAgainst": 143.66,
            "qbPts": 0,
            "rbPts": 20.2,
            "wrPts": 42.1,
            "tePts": 7.3
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 7,
            "wrPts": 4,
            "tePts": 9
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 119.38,
            "pointsAgainst": 102.62,
            "qbPts": 36.18,
            "rbPts": 16.5,
            "wrPts": 41.4,
            "tePts": 16.3
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 6,
            "qbPts": 1,
            "rbPts": 9,
            "wrPts": 5,
            "tePts": 3
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 116.14,
            "pointsAgainst": 126.46,
            "qbPts": 29.54,
            "rbPts": 60.6,
            "wrPts": 9.8,
            "tePts": 7.2
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 10,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 10
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 127.74,
            "pointsAgainst": 88.16,
            "qbPts": 12.64,
            "rbPts": 22.9,
            "wrPts": 68.9,
            "tePts": 2.3
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 8,
            "rbPts": 6,
            "wrPts": 1,
            "tePts": 12
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 126.46,
            "pointsAgainst": 116.14,
            "qbPts": 18.26,
            "rbPts": 15.4,
            "wrPts": 64.4,
            "tePts": 8.4
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 3,
            "rbPts": 10,
            "wrPts": 2,
            "tePts": 8
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 92.22,
            "pointsAgainst": 123.26,
            "qbPts": 3.82,
            "rbPts": 38.4,
            "wrPts": 16.8,
            "tePts": 12.2
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 9,
            "qbPts": 11,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 5
          }
        }
      ]
    },
    "10": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 103.03,
            "pointsAgainst": 113.77,
            "qbPts": 15.89,
            "rbPts": 21.18,
            "wrPts": 43.42,
            "tePts": 7.64
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 6,
            "qbPts": 8,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 11
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 93.63,
            "pointsAgainst": 103.16,
            "qbPts": 14.57,
            "rbPts": 28.67,
            "wrPts": 30.42,
            "tePts": 8.27
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 2,
            "qbPts": 11,
            "rbPts": 8,
            "wrPts": 9,
            "tePts": 10
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 110.52,
            "pointsAgainst": 102.29,
            "qbPts": 19.05,
            "rbPts": 30.52,
            "wrPts": 36.37,
            "tePts": 12.18
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 1,
            "qbPts": 4,
            "rbPts": 7,
            "wrPts": 6,
            "tePts": 4
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 97.97,
            "pointsAgainst": 114.96,
            "qbPts": 15.21,
            "rbPts": 22.15,
            "wrPts": 25.07,
            "tePts": 18.44
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 7,
            "qbPts": 10,
            "rbPts": 10,
            "wrPts": 10,
            "tePts": 1
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 117.35,
            "pointsAgainst": 116.47,
            "qbPts": 19.89,
            "rbPts": 33.21,
            "wrPts": 34.84,
            "tePts": 13.81
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 8,
            "qbPts": 3,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 146.05,
            "pointsAgainst": 119.71,
            "qbPts": 23.61,
            "rbPts": 40.29,
            "wrPts": 47.8,
            "tePts": 17.15
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 2
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 121.72,
            "pointsAgainst": 109.06,
            "qbPts": 18.11,
            "rbPts": 30.7,
            "wrPts": 50.55,
            "tePts": 9.56
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 4,
            "qbPts": 6,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 126.39,
            "pointsAgainst": 125.57,
            "qbPts": 16.48,
            "rbPts": 47.89,
            "wrPts": 35.2,
            "tePts": 8.92
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 12,
            "qbPts": 7,
            "rbPts": 2,
            "wrPts": 7,
            "tePts": 9
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 117.08,
            "pointsAgainst": 111.59,
            "qbPts": 23.57,
            "rbPts": 54.58,
            "wrPts": 16.52,
            "tePts": 11.11
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 5
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 115.26,
            "pointsAgainst": 108.7,
            "qbPts": 15.43,
            "rbPts": 27.3,
            "wrPts": 53.27,
            "tePts": 6.36
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 3,
            "qbPts": 9,
            "rbPts": 9,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 112.63,
            "pointsAgainst": 116.53,
            "qbPts": 18.22,
            "rbPts": 22,
            "wrPts": 46.67,
            "tePts": 10.84
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 9,
            "qbPts": 5,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 6
          },
          "gamesPlayed": 10
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.31,
            "pointsAgainst": 120.15,
            "qbPts": 13.54,
            "rbPts": 37.46,
            "wrPts": 23.48,
            "tePts": 9.43
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 12,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 8
          },
          "gamesPlayed": 10
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 139.7,
            "pointsAgainst": 149.04,
            "qbPts": 8.1,
            "rbPts": 29.2,
            "wrPts": 83.5,
            "tePts": 2.9
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 10,
            "qbPts": 11,
            "rbPts": 8,
            "wrPts": 1,
            "tePts": 10
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 97.14,
            "pointsAgainst": 75.06,
            "qbPts": 20.44,
            "rbPts": 33.3,
            "wrPts": 29.6,
            "tePts": 3.8
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 1,
            "qbPts": 6,
            "rbPts": 7,
            "wrPts": 8,
            "tePts": 8
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 87.66,
            "pointsAgainst": 144.96,
            "qbPts": 20.76,
            "rbPts": 8.1,
            "wrPts": 45.8,
            "tePts": 5
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 9,
            "qbPts": 5,
            "rbPts": 12,
            "wrPts": 3,
            "tePts": 6
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 75.06,
            "pointsAgainst": 97.14,
            "qbPts": 19.76,
            "rbPts": 22.4,
            "wrPts": 12.1,
            "tePts": 3.8
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 6,
            "qbPts": 7,
            "rbPts": 9,
            "wrPts": 12,
            "tePts": 9
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 150.78,
            "pointsAgainst": 193.4,
            "qbPts": 26.78,
            "rbPts": 54.1,
            "wrPts": 37.5,
            "tePts": 13.4
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 12,
            "qbPts": 3,
            "rbPts": 3,
            "wrPts": 7,
            "tePts": 3
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 149.04,
            "pointsAgainst": 139.7,
            "qbPts": 22.34,
            "rbPts": 39.4,
            "wrPts": 60.6,
            "tePts": 8.7
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 8,
            "qbPts": 4,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 4
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 144.96,
            "pointsAgainst": 87.66,
            "qbPts": 31.66,
            "rbPts": 52.6,
            "wrPts": 38.5,
            "tePts": 4.2
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 3,
            "qbPts": 2,
            "rbPts": 4,
            "wrPts": 5,
            "tePts": 7
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 193.4,
            "pointsAgainst": 150.78,
            "qbPts": 10.8,
            "rbPts": 106.5,
            "wrPts": 22.4,
            "tePts": 27.7
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 11,
            "qbPts": 9,
            "rbPts": 1,
            "wrPts": 10,
            "tePts": 1
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 138.96,
            "pointsAgainst": 94.68,
            "qbPts": 33.16,
            "rbPts": 67.7,
            "wrPts": 24.5,
            "tePts": 2.6
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 5,
            "qbPts": 1,
            "rbPts": 2,
            "wrPts": 9,
            "tePts": 11
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 80.58,
            "pointsAgainst": 91.82,
            "qbPts": 15.38,
            "rbPts": 19.1,
            "wrPts": 38.3,
            "tePts": 7.8
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 4,
            "qbPts": 8,
            "rbPts": 10,
            "wrPts": 6,
            "tePts": 5
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 91.82,
            "pointsAgainst": 80.58,
            "qbPts": 3.02,
            "rbPts": 17.9,
            "wrPts": 40.5,
            "tePts": 2.4
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 2,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 12
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 94.68,
            "pointsAgainst": 138.96,
            "qbPts": 9.98,
            "rbPts": 41.2,
            "wrPts": 15.4,
            "tePts": 16.1
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 7,
            "qbPts": 10,
            "rbPts": 5,
            "wrPts": 11,
            "tePts": 2
          }
        }
      ]
    },
    "11": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 101.81,
            "pointsAgainst": 113.39,
            "qbPts": 15.9,
            "rbPts": 20.85,
            "wrPts": 41.85,
            "tePts": 8.03
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 6,
            "qbPts": 8,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 10
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 92.1,
            "pointsAgainst": 104.19,
            "qbPts": 15.1,
            "rbPts": 27.96,
            "wrPts": 30.03,
            "tePts": 7.65
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 2,
            "qbPts": 10,
            "rbPts": 8,
            "wrPts": 9,
            "tePts": 11
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 110.43,
            "pointsAgainst": 101.13,
            "qbPts": 18.87,
            "rbPts": 30.22,
            "wrPts": 35.69,
            "tePts": 13.38
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 1,
            "qbPts": 4,
            "rbPts": 7,
            "wrPts": 6,
            "tePts": 4
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 99.68,
            "pointsAgainst": 116.92,
            "qbPts": 15.28,
            "rbPts": 21.66,
            "wrPts": 27.34,
            "tePts": 17.58
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 10,
            "qbPts": 9,
            "rbPts": 11,
            "wrPts": 10,
            "tePts": 1
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 119.1,
            "pointsAgainst": 116.49,
            "qbPts": 20.35,
            "rbPts": 34.41,
            "wrPts": 33.65,
            "tePts": 14.23
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 9,
            "qbPts": 3,
            "rbPts": 5,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 143.18,
            "pointsAgainst": 115.81,
            "qbPts": 22.57,
            "rbPts": 38.85,
            "wrPts": 47.55,
            "tePts": 16.94
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 8,
            "qbPts": 2,
            "rbPts": 4,
            "wrPts": 3,
            "tePts": 2
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 121.39,
            "pointsAgainst": 110.14,
            "qbPts": 18.49,
            "rbPts": 31.21,
            "wrPts": 49.32,
            "tePts": 9.74
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 4,
            "qbPts": 5,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 7
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 124.55,
            "pointsAgainst": 123.31,
            "qbPts": 16.03,
            "rbPts": 48.8,
            "wrPts": 33.75,
            "tePts": 8.52
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 12,
            "qbPts": 7,
            "rbPts": 2,
            "wrPts": 7,
            "tePts": 9
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 117.43,
            "pointsAgainst": 112.19,
            "qbPts": 23.23,
            "rbPts": 53.25,
            "wrPts": 18.02,
            "tePts": 10.94
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 5,
            "qbPts": 1,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 5
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 114.64,
            "pointsAgainst": 108.16,
            "qbPts": 14.7,
            "rbPts": 27.7,
            "wrPts": 54.55,
            "tePts": 5.78
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 3,
            "qbPts": 11,
            "rbPts": 9,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 111.55,
            "pointsAgainst": 115.58,
            "qbPts": 17.87,
            "rbPts": 23.33,
            "wrPts": 44.75,
            "tePts": 10.15
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 7,
            "qbPts": 6,
            "rbPts": 10,
            "wrPts": 4,
            "tePts": 6
          },
          "gamesPlayed": 11
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.54,
            "pointsAgainst": 119.08,
            "qbPts": 13.61,
            "rbPts": 38.86,
            "wrPts": 22.53,
            "tePts": 9.54
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 12,
            "rbPts": 3,
            "wrPts": 11,
            "tePts": 8
          },
          "gamesPlayed": 11
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 89.56,
            "pointsAgainst": 109.56,
            "qbPts": 15.96,
            "rbPts": 17.5,
            "wrPts": 26.2,
            "tePts": 11.9
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 7,
            "qbPts": 7,
            "rbPts": 11,
            "wrPts": 7,
            "tePts": 4
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 76.86,
            "pointsAgainst": 114.46,
            "qbPts": 20.46,
            "rbPts": 20.9,
            "wrPts": 26.1,
            "tePts": 1.4
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 8,
            "qbPts": 3,
            "rbPts": 10,
            "wrPts": 8,
            "tePts": 11
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 109.56,
            "pointsAgainst": 89.56,
            "qbPts": 17.06,
            "rbPts": 27.2,
            "wrPts": 28.9,
            "tePts": 25.4
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 2,
            "qbPts": 5,
            "rbPts": 8,
            "wrPts": 6,
            "tePts": 1
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 116.78,
            "pointsAgainst": 136.56,
            "qbPts": 15.98,
            "rbPts": 16.8,
            "wrPts": 50,
            "tePts": 9
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 6,
            "rbPts": 12,
            "wrPts": 2,
            "tePts": 8
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 136.56,
            "pointsAgainst": 116.78,
            "qbPts": 24.96,
            "rbPts": 46.4,
            "wrPts": 21.8,
            "tePts": 18.4
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 9,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 10,
            "tePts": 2
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 114.46,
            "pointsAgainst": 76.86,
            "qbPts": 12.16,
            "rbPts": 24.4,
            "wrPts": 45.1,
            "tePts": 14.8
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 1,
            "qbPts": 10,
            "rbPts": 9,
            "wrPts": 3,
            "tePts": 3
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 118.1,
            "pointsAgainst": 121,
            "qbPts": 22.2,
            "rbPts": 36.3,
            "wrPts": 37.1,
            "tePts": 11.5
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 11,
            "qbPts": 2,
            "rbPts": 6,
            "wrPts": 4,
            "tePts": 5
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 106.1,
            "pointsAgainst": 100.74,
            "qbPts": 11.5,
            "rbPts": 57.9,
            "wrPts": 19.2,
            "tePts": 4.5
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 3,
            "qbPts": 11,
            "rbPts": 1,
            "wrPts": 11,
            "tePts": 9
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 121,
            "pointsAgainst": 118.1,
            "qbPts": 19.9,
            "rbPts": 39.9,
            "wrPts": 33,
            "tePts": 9.2
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 10,
            "qbPts": 4,
            "rbPts": 4,
            "wrPts": 5,
            "tePts": 7
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 108.4,
            "pointsAgainst": 102.78,
            "qbPts": 7.4,
            "rbPts": 31.7,
            "wrPts": 67.3,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 4,
            "qbPts": 12,
            "rbPts": 7,
            "wrPts": 1,
            "tePts": 12
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 100.74,
            "pointsAgainst": 106.1,
            "qbPts": 14.34,
            "rbPts": 36.6,
            "wrPts": 25.6,
            "tePts": 3.2
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 5,
            "qbPts": 8,
            "rbPts": 5,
            "wrPts": 9,
            "tePts": 10
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 102.78,
            "pointsAgainst": 108.4,
            "qbPts": 14.28,
            "rbPts": 52.9,
            "wrPts": 13,
            "tePts": 10.6
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 6,
            "qbPts": 9,
            "rbPts": 2,
            "wrPts": 12,
            "tePts": 6
          }
        }
      ]
    },
    "12": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 99.84,
            "pointsAgainst": 113.09,
            "qbPts": 15.57,
            "rbPts": 22.23,
            "wrPts": 40.81,
            "tePts": 7.32
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 5,
            "qbPts": 8,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 10
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 95.77,
            "pointsAgainst": 101.53,
            "qbPts": 15.89,
            "rbPts": 27.53,
            "wrPts": 33.41,
            "tePts": 7.18
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 1,
            "qbPts": 7,
            "rbPts": 10,
            "wrPts": 9,
            "tePts": 11
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 107.26,
            "pointsAgainst": 104.04,
            "qbPts": 17.89,
            "rbPts": 28.29,
            "wrPts": 35.05,
            "tePts": 13.19
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 8,
            "wrPts": 6,
            "tePts": 4
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 104.32,
            "pointsAgainst": 117.3,
            "qbPts": 15.46,
            "rbPts": 28.17,
            "wrPts": 27.32,
            "tePts": 16.21
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 9,
            "qbPts": 9,
            "rbPts": 9,
            "wrPts": 10,
            "tePts": 2
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 117.76,
            "pointsAgainst": 117.05,
            "qbPts": 20.03,
            "rbPts": 32.53,
            "wrPts": 33.87,
            "tePts": 14.17
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 8,
            "qbPts": 3,
            "rbPts": 6,
            "wrPts": 8,
            "tePts": 3
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 141.37,
            "pointsAgainst": 119.1,
            "qbPts": 20.98,
            "rbPts": 39.42,
            "wrPts": 45.23,
            "tePts": 17.98
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 2,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 1
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 125.84,
            "pointsAgainst": 110.35,
            "qbPts": 18,
            "rbPts": 33.93,
            "wrPts": 49.05,
            "tePts": 10.45
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 4,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 2,
            "tePts": 6
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 126.49,
            "pointsAgainst": 120.58,
            "qbPts": 14.82,
            "rbPts": 50.99,
            "wrPts": 34.29,
            "tePts": 8.14
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 2,
            "wrPts": 7,
            "tePts": 9
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 116.79,
            "pointsAgainst": 109.36,
            "qbPts": 22.89,
            "rbPts": 53.34,
            "wrPts": 17,
            "tePts": 11.23
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 3,
            "qbPts": 1,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 5
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 114.47,
            "pointsAgainst": 113.71,
            "qbPts": 14.25,
            "rbPts": 29.16,
            "wrPts": 54.91,
            "tePts": 5.57
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 6,
            "qbPts": 11,
            "rbPts": 7,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 112.52,
            "pointsAgainst": 114.54,
            "qbPts": 18.49,
            "rbPts": 24.06,
            "wrPts": 43.32,
            "tePts": 10.33
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 7,
            "qbPts": 4,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 7
          },
          "gamesPlayed": 12
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 99.7,
            "pointsAgainst": 121.48,
            "qbPts": 13.58,
            "rbPts": 38.6,
            "wrPts": 21.87,
            "tePts": 9.65
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 8
          },
          "gamesPlayed": 12
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 78.26,
            "pointsAgainst": 109.74,
            "qbPts": 11.96,
            "rbPts": 37.5,
            "wrPts": 29.3,
            "tePts": -0.5
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 5,
            "qbPts": 8,
            "rbPts": 7,
            "wrPts": 6,
            "tePts": 12
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 136.04,
            "pointsAgainst": 72.3,
            "qbPts": 24.54,
            "rbPts": 22.8,
            "wrPts": 70.6,
            "tePts": 2.1
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 1,
            "qbPts": 2,
            "rbPts": 10,
            "wrPts": 1,
            "tePts": 10
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 72.3,
            "pointsAgainst": 136.04,
            "qbPts": 7.1,
            "rbPts": 7.1,
            "wrPts": 28,
            "tePts": 11.1
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 9,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 7,
            "tePts": 6
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 155.3,
            "pointsAgainst": 121.44,
            "qbPts": 17.4,
            "rbPts": 99.7,
            "wrPts": 27.1,
            "tePts": 1.1
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 4,
            "rbPts": 1,
            "wrPts": 9,
            "tePts": 11
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 103.02,
            "pointsAgainst": 123.2,
            "qbPts": 16.42,
            "rbPts": 11.9,
            "wrPts": 36.2,
            "tePts": 13.5
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 8,
            "qbPts": 5,
            "rbPts": 11,
            "wrPts": 5,
            "tePts": 4
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 121.44,
            "pointsAgainst": 155.3,
            "qbPts": 3.54,
            "rbPts": 45.8,
            "wrPts": 19.6,
            "tePts": 29.5
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 11,
            "qbPts": 11,
            "rbPts": 5,
            "wrPts": 10,
            "tePts": 1
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 174.82,
            "pointsAgainst": 112.64,
            "qbPts": 12.62,
            "rbPts": 63.9,
            "wrPts": 46,
            "tePts": 18.3
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 6,
            "qbPts": 7,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 2
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 147.86,
            "pointsAgainst": 90.52,
            "qbPts": 1.46,
            "rbPts": 75.1,
            "wrPts": 40.3,
            "tePts": 4
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 3,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 4,
            "tePts": 8
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 109.74,
            "pointsAgainst": 78.26,
            "qbPts": 19.14,
            "rbPts": 54.4,
            "wrPts": 5.8,
            "tePts": 14.4
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 3,
            "rbPts": 4,
            "wrPts": 12,
            "tePts": 3
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 112.64,
            "pointsAgainst": 174.82,
            "qbPts": 9.24,
            "rbPts": 45.2,
            "wrPts": 58.9,
            "tePts": 3.3
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 12,
            "qbPts": 9,
            "rbPts": 6,
            "wrPts": 2,
            "tePts": 9
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 123.2,
            "pointsAgainst": 103.02,
            "qbPts": 25.3,
            "rbPts": 32.1,
            "wrPts": 27.5,
            "tePts": 12.3
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 4,
            "qbPts": 1,
            "rbPts": 9,
            "wrPts": 8,
            "tePts": 5
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 90.52,
            "pointsAgainst": 147.86,
            "qbPts": 13.22,
            "rbPts": 35.7,
            "wrPts": 14.7,
            "tePts": 10.9
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 10,
            "qbPts": 6,
            "rbPts": 8,
            "wrPts": 11,
            "tePts": 7
          }
        }
      ]
    },
    "13": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 101.03,
            "pointsAgainst": 115.04,
            "qbPts": 15.92,
            "rbPts": 20.78,
            "wrPts": 42.28,
            "tePts": 7.04
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 9,
            "qbPts": 7,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 10
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 93.73,
            "pointsAgainst": 101.33,
            "qbPts": 15.42,
            "rbPts": 26.56,
            "wrPts": 32.79,
            "tePts": 6.8
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 1,
            "qbPts": 8,
            "rbPts": 10,
            "wrPts": 9,
            "tePts": 11
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 106.39,
            "pointsAgainst": 105.17,
            "qbPts": 16.54,
            "rbPts": 30.32,
            "wrPts": 34.7,
            "tePts": 12.67
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 7,
            "wrPts": 7,
            "tePts": 4
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 105.46,
            "pointsAgainst": 114.99,
            "qbPts": 15.06,
            "rbPts": 28.47,
            "wrPts": 28.77,
            "tePts": 16.24
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 8,
            "qbPts": 9,
            "rbPts": 9,
            "wrPts": 10,
            "tePts": 2
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 116.01,
            "pointsAgainst": 114.63,
            "qbPts": 19.3,
            "rbPts": 30.05,
            "wrPts": 35.29,
            "tePts": 14.22
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 6,
            "qbPts": 3,
            "rbPts": 8,
            "wrPts": 6,
            "tePts": 3
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 139.63,
            "pointsAgainst": 117.33,
            "qbPts": 21.04,
            "rbPts": 38.66,
            "wrPts": 44.61,
            "tePts": 17.63
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 2,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 1
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 123.5,
            "pointsAgainst": 109.27,
            "qbPts": 17.69,
            "rbPts": 34.39,
            "wrPts": 46.33,
            "tePts": 10.48
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 4,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 2,
            "tePts": 6
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 124.17,
            "pointsAgainst": 118.64,
            "qbPts": 14.16,
            "rbPts": 49.74,
            "wrPts": 33.47,
            "tePts": 8.95
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 11,
            "qbPts": 11,
            "rbPts": 2,
            "wrPts": 8,
            "tePts": 9
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 115.42,
            "pointsAgainst": 106.28,
            "qbPts": 21.92,
            "rbPts": 53.65,
            "wrPts": 17.08,
            "tePts": 10.77
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 3,
            "qbPts": 1,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 5
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 116.32,
            "pointsAgainst": 113.84,
            "qbPts": 14.82,
            "rbPts": 30.36,
            "wrPts": 53.85,
            "tePts": 5.9
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 5,
            "qbPts": 10,
            "rbPts": 6,
            "wrPts": 1,
            "tePts": 12
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 110.58,
            "pointsAgainst": 114.89,
            "qbPts": 18.69,
            "rbPts": 23.24,
            "wrPts": 42.89,
            "tePts": 9.84
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 7,
            "qbPts": 4,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 7
          },
          "gamesPlayed": 13
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 98.61,
            "pointsAgainst": 119.44,
            "qbPts": 14.02,
            "rbPts": 37.87,
            "wrPts": 21.42,
            "tePts": 9.76
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 12,
            "qbPts": 12,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 8
          },
          "gamesPlayed": 13
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 115.3,
            "pointsAgainst": 138.48,
            "qbPts": 20.2,
            "rbPts": 3.4,
            "wrPts": 60,
            "tePts": 3.7
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 12,
            "qbPts": 4,
            "rbPts": 11,
            "wrPts": 1,
            "tePts": 11
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 69.3,
            "pointsAgainst": 98.94,
            "qbPts": 9.8,
            "rbPts": 14.9,
            "wrPts": 25.4,
            "tePts": 2.2
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 8,
            "qbPts": 10,
            "rbPts": 9,
            "wrPts": 8,
            "tePts": 12
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 96,
            "pointsAgainst": 118.78,
            "qbPts": 0.4,
            "rbPts": 54.7,
            "wrPts": 30.5,
            "tePts": 6.4
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 10,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 7,
            "tePts": 8
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 119.14,
            "pointsAgainst": 87.36,
            "qbPts": 10.24,
            "rbPts": 32.1,
            "wrPts": 46.2,
            "tePts": 16.6
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 8,
            "rbPts": 6,
            "wrPts": 3,
            "tePts": 2
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 95.06,
            "pointsAgainst": 85.56,
            "qbPts": 10.56,
            "rbPts": 0.3,
            "wrPts": 52.4,
            "tePts": 14.8
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 2,
            "qbPts": 7,
            "rbPts": 12,
            "wrPts": 2,
            "tePts": 3
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 118.78,
            "pointsAgainst": 96,
            "qbPts": 21.68,
            "rbPts": 29.5,
            "wrPts": 37.2,
            "tePts": 13.4
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 6,
            "qbPts": 1,
            "rbPts": 7,
            "wrPts": 6,
            "tePts": 4
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 95.42,
            "pointsAgainst": 96.28,
            "qbPts": 14.02,
            "rbPts": 39.9,
            "wrPts": 13.7,
            "tePts": 10.8
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 7,
            "qbPts": 6,
            "rbPts": 4,
            "wrPts": 12,
            "tePts": 6
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 96.28,
            "pointsAgainst": 95.42,
            "qbPts": 6.28,
            "rbPts": 34.7,
            "wrPts": 23.6,
            "tePts": 18.7
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 5,
            "qbPts": 11,
            "rbPts": 5,
            "wrPts": 9,
            "tePts": 1
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 98.94,
            "pointsAgainst": 69.3,
            "qbPts": 10.24,
            "rbPts": 57.3,
            "wrPts": 18.1,
            "tePts": 5.3
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 1,
            "qbPts": 9,
            "rbPts": 1,
            "wrPts": 10,
            "tePts": 9
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 138.48,
            "pointsAgainst": 115.3,
            "qbPts": 21.68,
            "rbPts": 44.8,
            "wrPts": 41.2,
            "tePts": 9.8
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 9,
            "qbPts": 2,
            "rbPts": 3,
            "wrPts": 4,
            "tePts": 7
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 87.36,
            "pointsAgainst": 119.14,
            "qbPts": 21.16,
            "rbPts": 13.4,
            "wrPts": 37.8,
            "tePts": 4
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 3,
            "rbPts": 10,
            "wrPts": 5,
            "tePts": 10
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 85.56,
            "pointsAgainst": 95.06,
            "qbPts": 19.36,
            "rbPts": 29.1,
            "wrPts": 16,
            "tePts": 11.1
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 4,
            "qbPts": 5,
            "rbPts": 8,
            "wrPts": 11,
            "tePts": 5
          }
        }
      ]
    },
    "14": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 98.48,
            "pointsAgainst": 113.62,
            "qbPts": 14.99,
            "rbPts": 20.99,
            "wrPts": 41.06,
            "tePts": 7.16
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 6,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 10
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 94.57,
            "pointsAgainst": 102.92,
            "qbPts": 15.27,
            "rbPts": 26.44,
            "wrPts": 33.91,
            "tePts": 6.74
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 1,
            "qbPts": 7,
            "rbPts": 10,
            "wrPts": 7,
            "tePts": 12
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 107.86,
            "pointsAgainst": 103.83,
            "qbPts": 17.21,
            "rbPts": 30.37,
            "wrPts": 33.8,
            "tePts": 13.41
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 7,
            "wrPts": 9,
            "tePts": 4
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 104.09,
            "pointsAgainst": 115.85,
            "qbPts": 15.21,
            "rbPts": 28.76,
            "wrPts": 28.48,
            "tePts": 15.22
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 9,
            "qbPts": 8,
            "rbPts": 9,
            "wrPts": 10,
            "tePts": 2
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 115.66,
            "pointsAgainst": 117.91,
            "qbPts": 18.91,
            "rbPts": 29.13,
            "wrPts": 36.2,
            "tePts": 13.99
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 11,
            "qbPts": 3,
            "rbPts": 8,
            "wrPts": 6,
            "tePts": 3
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 140.85,
            "pointsAgainst": 116.95,
            "qbPts": 22.04,
            "rbPts": 38.84,
            "wrPts": 44.61,
            "tePts": 16.86
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 10,
            "qbPts": 1,
            "rbPts": 3,
            "wrPts": 3,
            "tePts": 1
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 126.14,
            "pointsAgainst": 109.4,
            "qbPts": 17.82,
            "rbPts": 35.68,
            "wrPts": 48,
            "tePts": 10.43
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 2,
            "tePts": 5
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 122.09,
            "pointsAgainst": 114.84,
            "qbPts": 13.89,
            "rbPts": 47.09,
            "wrPts": 33.91,
            "tePts": 8.92
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 12,
            "rbPts": 2,
            "wrPts": 8,
            "tePts": 9
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 115.18,
            "pointsAgainst": 109.88,
            "qbPts": 21.4,
            "rbPts": 53.16,
            "wrPts": 17.56,
            "tePts": 10.41
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 4,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 6
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 116.83,
            "pointsAgainst": 113.24,
            "qbPts": 14.08,
            "rbPts": 31.76,
            "wrPts": 52.55,
            "tePts": 7.01
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 5,
            "qbPts": 11,
            "rbPts": 6,
            "wrPts": 1,
            "tePts": 11
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 110.6,
            "pointsAgainst": 115.67,
            "qbPts": 18.56,
            "rbPts": 23.63,
            "wrPts": 43.1,
            "tePts": 9.59
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 8,
            "qbPts": 4,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 8
          },
          "gamesPlayed": 14
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.56,
            "pointsAgainst": 118.83,
            "qbPts": 15.04,
            "rbPts": 38.59,
            "wrPts": 21.47,
            "tePts": 10.24
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 12,
            "qbPts": 9,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 7
          },
          "gamesPlayed": 14
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 65.32,
            "pointsAgainst": 95.14,
            "qbPts": 2.82,
            "rbPts": 23.6,
            "wrPts": 25.2,
            "tePts": 8.7
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 3,
            "qbPts": 12,
            "rbPts": 10,
            "wrPts": 8,
            "tePts": 6
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 105.46,
            "pointsAgainst": 123.54,
            "qbPts": 13.26,
            "rbPts": 24.8,
            "wrPts": 48.5,
            "tePts": 5.9
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 8,
            "qbPts": 9,
            "rbPts": 9,
            "wrPts": 2,
            "tePts": 10
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 126.94,
            "pointsAgainst": 86.36,
            "qbPts": 25.84,
            "rbPts": 31,
            "wrPts": 22.1,
            "tePts": 23
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 2,
            "qbPts": 3,
            "rbPts": 7,
            "wrPts": 11,
            "tePts": 1
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 86.36,
            "pointsAgainst": 126.94,
            "qbPts": 17.16,
            "rbPts": 32.5,
            "wrPts": 24.7,
            "tePts": 2
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 10,
            "qbPts": 5,
            "rbPts": 6,
            "wrPts": 9,
            "tePts": 12
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 111.12,
            "pointsAgainst": 160.48,
            "qbPts": 13.92,
            "rbPts": 17.2,
            "wrPts": 48,
            "tePts": 11
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 12,
            "qbPts": 8,
            "rbPts": 11,
            "wrPts": 3,
            "tePts": 4
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 156.74,
            "pointsAgainst": 112.08,
            "qbPts": 35.14,
            "rbPts": 41.1,
            "wrPts": 44.7,
            "tePts": 6.8
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 1,
            "rbPts": 5,
            "wrPts": 5,
            "tePts": 8
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 160.48,
            "pointsAgainst": 111.12,
            "qbPts": 19.48,
            "rbPts": 52.4,
            "wrPts": 69.8,
            "tePts": 9.8
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 6,
            "qbPts": 4,
            "rbPts": 1,
            "wrPts": 1,
            "tePts": 5
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 95.14,
            "pointsAgainst": 65.32,
            "qbPts": 10.34,
            "rbPts": 12.6,
            "wrPts": 39.7,
            "tePts": 8.5
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 1,
            "qbPts": 10,
            "rbPts": 12,
            "wrPts": 6,
            "tePts": 7
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 112.08,
            "pointsAgainst": 156.74,
            "qbPts": 14.68,
            "rbPts": 46.9,
            "wrPts": 23.7,
            "tePts": 5.8
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 11,
            "qbPts": 7,
            "rbPts": 4,
            "wrPts": 10,
            "tePts": 11
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 123.54,
            "pointsAgainst": 105.46,
            "qbPts": 4.54,
            "rbPts": 49.9,
            "wrPts": 35.6,
            "tePts": 21.5
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 4,
            "qbPts": 11,
            "rbPts": 2,
            "wrPts": 7,
            "tePts": 2
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 110.78,
            "pointsAgainst": 125.84,
            "qbPts": 16.88,
            "rbPts": 28.7,
            "wrPts": 45.8,
            "tePts": 6.4
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 9,
            "qbPts": 6,
            "rbPts": 8,
            "wrPts": 4,
            "tePts": 9
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 125.84,
            "pointsAgainst": 110.78,
            "qbPts": 28.24,
            "rbPts": 48,
            "wrPts": 22.1,
            "tePts": 16.5
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 5,
            "qbPts": 2,
            "rbPts": 3,
            "wrPts": 12,
            "tePts": 3
          }
        }
      ]
    },
    "15": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 96.04,
            "pointsAgainst": 114.43,
            "qbPts": 13.99,
            "rbPts": 21.31,
            "wrPts": 40.26,
            "tePts": 6.68
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 7,
            "qbPts": 12,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 11
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 94.45,
            "pointsAgainst": 103.31,
            "qbPts": 14.84,
            "rbPts": 25.99,
            "wrPts": 33.93,
            "tePts": 6.29
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 1,
            "qbPts": 8,
            "rbPts": 10,
            "wrPts": 7,
            "tePts": 12
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 108.12,
            "pointsAgainst": 104.58,
            "qbPts": 16.98,
            "rbPts": 30.6,
            "wrPts": 33.81,
            "tePts": 13.26
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 7,
            "wrPts": 8,
            "tePts": 4
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 105.54,
            "pointsAgainst": 112.24,
            "qbPts": 15.6,
            "rbPts": 30.59,
            "wrPts": 28.81,
            "tePts": 14.74
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 5,
            "qbPts": 7,
            "rbPts": 8,
            "wrPts": 10,
            "tePts": 2
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 113.14,
            "pointsAgainst": 119.85,
            "qbPts": 18.08,
            "rbPts": 29.01,
            "wrPts": 34.81,
            "tePts": 13.97
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 12,
            "qbPts": 5,
            "rbPts": 9,
            "wrPts": 6,
            "tePts": 3
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 141.26,
            "pointsAgainst": 114.35,
            "qbPts": 22.74,
            "rbPts": 38.56,
            "wrPts": 44.95,
            "tePts": 16.61
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 6,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 3,
            "tePts": 1
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 127.78,
            "pointsAgainst": 108.33,
            "qbPts": 18.14,
            "rbPts": 35.61,
            "wrPts": 48.82,
            "tePts": 10.75
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 4,
            "rbPts": 5,
            "wrPts": 2,
            "tePts": 6
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 122.23,
            "pointsAgainst": 114.44,
            "qbPts": 14.78,
            "rbPts": 46.77,
            "wrPts": 33.22,
            "tePts": 9.93
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 8,
            "qbPts": 9,
            "rbPts": 2,
            "wrPts": 9,
            "tePts": 8
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 115.17,
            "pointsAgainst": 110.01,
            "qbPts": 21.05,
            "rbPts": 52.47,
            "wrPts": 18.45,
            "tePts": 10.14
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 4,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 7
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 115.27,
            "pointsAgainst": 115.73,
            "qbPts": 14.24,
            "rbPts": 31.97,
            "wrPts": 50.49,
            "tePts": 6.89
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 9,
            "qbPts": 11,
            "rbPts": 6,
            "wrPts": 1,
            "tePts": 10
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 110.49,
            "pointsAgainst": 116.24,
            "qbPts": 18.58,
            "rbPts": 24.41,
            "wrPts": 41.85,
            "tePts": 9.79
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 10,
            "qbPts": 3,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 9
          },
          "gamesPlayed": 15
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 101.11,
            "pointsAgainst": 117.09,
            "qbPts": 14.29,
            "rbPts": 38.9,
            "wrPts": 22.46,
            "tePts": 10.79
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 3,
            "wrPts": 11,
            "tePts": 5
          },
          "gamesPlayed": 15
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 61.8,
            "pointsAgainst": 125.74,
            "qbPts": 0,
            "rbPts": 25.8,
            "wrPts": 29,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 10,
            "qbPts": 12,
            "rbPts": 11,
            "wrPts": 8,
            "tePts": 11
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 92.8,
            "pointsAgainst": 108.78,
            "qbPts": 8.9,
            "rbPts": 19.7,
            "wrPts": 34.2,
            "tePts": 0
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 5,
            "qbPts": 9,
            "rbPts": 12,
            "wrPts": 4,
            "tePts": 12
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 111.78,
            "pointsAgainst": 115.08,
            "qbPts": 13.78,
            "rbPts": 33.8,
            "wrPts": 34,
            "tePts": 11.2
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 8,
            "qbPts": 8,
            "rbPts": 9,
            "wrPts": 5,
            "tePts": 7
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 125.74,
            "pointsAgainst": 61.8,
            "qbPts": 21.04,
            "rbPts": 56.3,
            "wrPts": 33.4,
            "tePts": 8
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 1,
            "qbPts": 4,
            "rbPts": 1,
            "wrPts": 6,
            "tePts": 8
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 77.86,
            "pointsAgainst": 147.04,
            "qbPts": 6.46,
            "rbPts": 27.3,
            "wrPts": 15.3,
            "tePts": 13.8
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 10,
            "wrPts": 12,
            "tePts": 4
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 147.04,
            "pointsAgainst": 77.86,
            "qbPts": 32.54,
            "rbPts": 34.7,
            "wrPts": 49.7,
            "tePts": 13.1
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 2,
            "qbPts": 1,
            "rbPts": 7,
            "wrPts": 2,
            "tePts": 5
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 150.68,
            "pointsAgainst": 93.3,
            "qbPts": 22.58,
            "rbPts": 34.6,
            "wrPts": 60.3,
            "tePts": 15.2
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 4,
            "qbPts": 3,
            "rbPts": 8,
            "wrPts": 1,
            "tePts": 3
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 124.2,
            "pointsAgainst": 108.96,
            "qbPts": 27.3,
            "rbPts": 42.4,
            "wrPts": 23.5,
            "tePts": 24
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 6,
            "qbPts": 2,
            "rbPts": 4,
            "wrPts": 10,
            "tePts": 1
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 115.08,
            "pointsAgainst": 111.78,
            "qbPts": 16.18,
            "rbPts": 42.7,
            "wrPts": 30.9,
            "tePts": 6.3
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 7,
            "qbPts": 7,
            "rbPts": 3,
            "wrPts": 7,
            "tePts": 9
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 93.3,
            "pointsAgainst": 150.68,
            "qbPts": 16.4,
            "rbPts": 35,
            "wrPts": 21.7,
            "tePts": 5.2
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 12,
            "qbPts": 6,
            "rbPts": 6,
            "wrPts": 11,
            "tePts": 10
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 108.96,
            "pointsAgainst": 124.2,
            "qbPts": 18.76,
            "rbPts": 35.4,
            "wrPts": 24.3,
            "tePts": 12.5
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 9,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 9,
            "tePts": 6
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 108.78,
            "pointsAgainst": 92.8,
            "qbPts": 3.88,
            "rbPts": 43.2,
            "wrPts": 36.3,
            "tePts": 18.4
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 3,
            "qbPts": 11,
            "rbPts": 2,
            "wrPts": 3,
            "tePts": 2
          }
        }
      ]
    },
    "16": {
      "cumulative": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 93.78,
            "pointsAgainst": 112.84,
            "qbPts": 13.11,
            "rbPts": 21.5,
            "wrPts": 39.64,
            "tePts": 6.59
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 6,
            "qbPts": 12,
            "rbPts": 12,
            "wrPts": 5,
            "tePts": 11
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 94.11,
            "pointsAgainst": 100.6,
            "qbPts": 14.79,
            "rbPts": 26.29,
            "wrPts": 33.38,
            "tePts": 6.4
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 1,
            "qbPts": 8,
            "rbPts": 10,
            "wrPts": 7,
            "tePts": 12
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 106.87,
            "pointsAgainst": 102.69,
            "qbPts": 16.73,
            "rbPts": 31.08,
            "wrPts": 32.69,
            "tePts": 13.18
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 2,
            "qbPts": 6,
            "rbPts": 8,
            "wrPts": 8,
            "tePts": 4
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 105.57,
            "pointsAgainst": 111.08,
            "qbPts": 15.77,
            "rbPts": 31.55,
            "wrPts": 28.76,
            "tePts": 13.93
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 4,
            "qbPts": 7,
            "rbPts": 6,
            "wrPts": 10,
            "tePts": 2
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 110.72,
            "pointsAgainst": 117.86,
            "qbPts": 17.82,
            "rbPts": 28.44,
            "wrPts": 33.94,
            "tePts": 13.39
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 12,
            "qbPts": 4,
            "rbPts": 9,
            "wrPts": 6,
            "tePts": 3
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 139.3,
            "pointsAgainst": 114.54,
            "qbPts": 22.96,
            "rbPts": 37.82,
            "wrPts": 43.59,
            "tePts": 16.24
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 9,
            "qbPts": 1,
            "rbPts": 4,
            "wrPts": 3,
            "tePts": 1
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 127.13,
            "pointsAgainst": 108.42,
            "qbPts": 17.17,
            "rbPts": 35.16,
            "wrPts": 49.58,
            "tePts": 10.66
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 3,
            "qbPts": 5,
            "rbPts": 5,
            "wrPts": 1,
            "tePts": 7
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 122.85,
            "pointsAgainst": 113.55,
            "qbPts": 14.56,
            "rbPts": 46.23,
            "wrPts": 32.65,
            "tePts": 11.91
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 7,
            "qbPts": 9,
            "rbPts": 2,
            "wrPts": 9,
            "tePts": 5
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 114.24,
            "pointsAgainst": 111.39,
            "qbPts": 21.08,
            "rbPts": 50.89,
            "wrPts": 18.79,
            "tePts": 9.85
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 5,
            "qbPts": 2,
            "rbPts": 1,
            "wrPts": 12,
            "tePts": 9
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 113.59,
            "pointsAgainst": 117.08,
            "qbPts": 14.38,
            "rbPts": 31.11,
            "wrPts": 48.67,
            "tePts": 6.75
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 11,
            "qbPts": 10,
            "rbPts": 7,
            "wrPts": 2,
            "tePts": 10
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 112.17,
            "pointsAgainst": 114.51,
            "qbPts": 17.95,
            "rbPts": 25.01,
            "wrPts": 41.82,
            "tePts": 10.51
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 8,
            "qbPts": 3,
            "rbPts": 11,
            "wrPts": 4,
            "tePts": 8
          },
          "gamesPlayed": 16
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 100.64,
            "pointsAgainst": 116.4,
            "qbPts": 14.28,
            "rbPts": 38.77,
            "wrPts": 22.05,
            "tePts": 10.79
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 10,
            "qbPts": 11,
            "rbPts": 3,
            "wrPts": 11,
            "tePts": 6
          },
          "gamesPlayed": 16
        }
      ],
      "weekly": [
        {
          "teamId": "bear-witch-project",
          "values": {
            "pointsFor": 60,
            "pointsAgainst": 89.06,
            "qbPts": 0,
            "rbPts": 24.4,
            "wrPts": 30.4,
            "tePts": 5.2
          },
          "ranks": {
            "pointsFor": 12,
            "pointsAgainst": 5,
            "qbPts": 12,
            "rbPts": 10,
            "wrPts": 3,
            "tePts": 9
          }
        },
        {
          "teamId": "burrowhead-dancers",
          "values": {
            "pointsFor": 89.06,
            "pointsAgainst": 60,
            "qbPts": 14.06,
            "rbPts": 30.8,
            "wrPts": 25.1,
            "tePts": 8.1
          },
          "ranks": {
            "pointsFor": 8,
            "pointsAgainst": 1,
            "qbPts": 6,
            "rbPts": 6,
            "wrPts": 5,
            "tePts": 7
          }
        },
        {
          "teamId": "fred-bulls",
          "values": {
            "pointsFor": 88.1,
            "pointsAgainst": 74.34,
            "qbPts": 13,
            "rbPts": 38.3,
            "wrPts": 15.8,
            "tePts": 12
          },
          "ranks": {
            "pointsFor": 10,
            "pointsAgainst": 2,
            "qbPts": 8,
            "rbPts": 2,
            "wrPts": 12,
            "tePts": 3
          }
        },
        {
          "teamId": "lion-cereals",
          "values": {
            "pointsFor": 106.04,
            "pointsAgainst": 93.68,
            "qbPts": 18.44,
            "rbPts": 45.9,
            "wrPts": 28,
            "tePts": 1.7
          },
          "ranks": {
            "pointsFor": 5,
            "pointsAgainst": 6,
            "qbPts": 3,
            "rbPts": 1,
            "wrPts": 4,
            "tePts": 12
          }
        },
        {
          "teamId": "vice-city-crackheads",
          "values": {
            "pointsFor": 74.34,
            "pointsAgainst": 88.1,
            "qbPts": 13.84,
            "rbPts": 19.9,
            "wrPts": 20.9,
            "tePts": 4.7
          },
          "ranks": {
            "pointsFor": 11,
            "pointsAgainst": 3,
            "qbPts": 7,
            "rbPts": 11,
            "wrPts": 10,
            "tePts": 10
          }
        },
        {
          "teamId": "beastmode",
          "values": {
            "pointsFor": 109.84,
            "pointsAgainst": 117.44,
            "qbPts": 26.14,
            "rbPts": 26.8,
            "wrPts": 23.1,
            "tePts": 10.8
          },
          "ranks": {
            "pointsFor": 4,
            "pointsAgainst": 10,
            "qbPts": 1,
            "rbPts": 9,
            "wrPts": 8,
            "tePts": 5
          }
        },
        {
          "teamId": "angry-ducks",
          "values": {
            "pointsFor": 117.44,
            "pointsAgainst": 109.84,
            "qbPts": 2.64,
            "rbPts": 28.5,
            "wrPts": 60.9,
            "tePts": 9.4
          },
          "ranks": {
            "pointsFor": 3,
            "pointsAgainst": 9,
            "qbPts": 11,
            "rbPts": 7,
            "wrPts": 1,
            "tePts": 6
          }
        },
        {
          "teamId": "team-beermode",
          "values": {
            "pointsFor": 132.04,
            "pointsAgainst": 100.18,
            "qbPts": 11.24,
            "rbPts": 38.1,
            "wrPts": 24.1,
            "tePts": 41.6
          },
          "ranks": {
            "pointsFor": 2,
            "pointsAgainst": 7,
            "qbPts": 9,
            "rbPts": 3,
            "wrPts": 6,
            "tePts": 1
          }
        },
        {
          "teamId": "running-bisons",
          "values": {
            "pointsFor": 100.18,
            "pointsAgainst": 132.04,
            "qbPts": 21.48,
            "rbPts": 27.3,
            "wrPts": 23.9,
            "tePts": 5.5
          },
          "ranks": {
            "pointsFor": 6,
            "pointsAgainst": 11,
            "qbPts": 2,
            "rbPts": 8,
            "wrPts": 7,
            "tePts": 8
          }
        },
        {
          "teamId": "the-lamartrix",
          "values": {
            "pointsFor": 88.48,
            "pointsAgainst": 137.3,
            "qbPts": 16.42,
            "rbPts": 18.2,
            "wrPts": 21.26,
            "tePts": 4.6
          },
          "ranks": {
            "pointsFor": 9,
            "pointsAgainst": 12,
            "qbPts": 4,
            "rbPts": 12,
            "wrPts": 9,
            "tePts": 11
          }
        },
        {
          "teamId": "charged-up",
          "values": {
            "pointsFor": 137.3,
            "pointsAgainst": 88.48,
            "qbPts": 8.5,
            "rbPts": 34,
            "wrPts": 41.5,
            "tePts": 21.3
          },
          "ranks": {
            "pointsFor": 1,
            "pointsAgainst": 4,
            "qbPts": 10,
            "rbPts": 5,
            "wrPts": 2,
            "tePts": 2
          }
        },
        {
          "teamId": "london-nopunts",
          "values": {
            "pointsFor": 93.68,
            "pointsAgainst": 106.04,
            "qbPts": 14.08,
            "rbPts": 36.8,
            "wrPts": 15.9,
            "tePts": 10.9
          },
          "ranks": {
            "pointsFor": 7,
            "pointsAgainst": 8,
            "qbPts": 5,
            "rbPts": 4,
            "wrPts": 11,
            "tePts": 4
          }
        }
      ]
    }
  }
};
