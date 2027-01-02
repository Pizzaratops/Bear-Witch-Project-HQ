// ============================================================
//  NFL_STANDINGS / NFL_OFFDEF — automatisch synchronisiert (nflverse)
// ============================================================
//  AUTO-GENERIERT von scripts/sync-espn-nfl-standings.js über die
//  GitHub Action ".github/workflows/sync-espn-nfl-standings.yml".
//  Nicht von Hand editieren — Änderungen werden beim nächsten Sync
//  überschrieben.
//  Zuletzt synchronisiert: 2027-01-02T00:30:51.172Z
//
//  Quelle: nflverse/nfldata (GitHub-gehostet, MIT-lizenziert), NICHT
//  ESPN -- ESPNs öffentliche Sport-API blockt GitHub-Actions-Server
//  generell (HTTP 403, IP-Sperre gegen Cloud-CI). Aus demselben Grund
//  gibt es kein ESPN-FPI mehr (NFL_FPI bleibt leer, nur noch für
//  Abwärtskompatibilität mit js/app.js vorhanden).
//
//  Jede Wochen-Momentaufnahme ist bereits kumulativ -- beim Rendern
//  NICHT nochmal über die Wochen aufsummieren, einfach
//  NFL_STANDINGS[season][week] direkt anzeigen.
//
//  NFL_STANDINGS[season][week] = flaches Array aller 32 NFL-Teams:
//    { name, abbr, conference: "AFC"|"NFC", division: "East"|"North"|
//      "South"|"West", wins, losses, ties, winPct, pf, pa }
//
//  NFL_OFFDEF[season][week] = flaches Array, EPA/Play (Expected Points
//  Added pro Spielzug, aus nflverse's Team-Wochen-Stats -- kein
//  ESPN-FPI-Ersatz, aber eine in der Analytics-Community etablierte,
//  praezisere Kennzahl als simple Punkteschnitte). Nur befüllt, wenn
//  nflverse die Stats-Datei für die Season schon veröffentlicht hat
//  (best effort, optional):
//    { abbr, off: Offense-EPA/Play, offRank,
//      def: Defense-EPA/Play zugelassen (WENIGER ist besser), defRank }
// ============================================================

const NFL_STANDINGS = {
  "2026": {
    "1": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 36,
        "pa": 31
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 13,
        "pa": 27
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 10,
        "pa": 13
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 23,
        "pa": 10
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 41,
        "pa": 23
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 33,
        "pa": 27
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 10,
        "pa": 34
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 20,
        "pa": 13
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 31,
        "pa": 36
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 23,
        "pa": 41
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 34,
        "pa": 10
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 10,
        "pa": 23
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 10,
        "pa": 31
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 31,
        "pa": 10
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 27,
        "pa": 13
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 14,
        "pa": 26
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 20,
        "pa": 28
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 28,
        "pa": 20
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 24,
        "pa": 22
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 22,
        "pa": 24
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 59,
        "pa": 37
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 31,
        "pa": 30
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 22,
        "pa": 39
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 39,
        "pa": 22
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 13,
        "pa": 20
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 37,
        "pa": 59
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 30,
        "pa": 31
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 27,
        "pa": 33
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 26,
        "pa": 14
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 0,
        "losses": 1,
        "ties": 0,
        "winPct": 0,
        "pf": 7,
        "pa": 27
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 27,
        "pa": 7
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 13,
        "pa": 10
      }
    ],
    "2": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 77,
        "pa": 62
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 26,
        "pa": 62
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 30,
        "pa": 16
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 40,
        "pa": 30
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 58,
        "pa": 47
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 53,
        "pa": 33
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 33,
        "pa": 53
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 23,
        "pa": 33
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 37,
        "pa": 56
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 53,
        "pa": 74
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 47,
        "pa": 30
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 30,
        "pa": 47
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 30,
        "pa": 44
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 64,
        "pa": 40
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 53,
        "pa": 27
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 28,
        "pa": 52
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 57,
        "pa": 48
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 34,
        "pa": 48
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 48,
        "pa": 42
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 42,
        "pa": 61
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 62,
        "pa": 46
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 62,
        "pa": 71
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 42,
        "pa": 56
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 48,
        "pa": 25
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 16,
        "pa": 54
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 71,
        "pa": 62
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 54,
        "pa": 48
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 2,
        "ties": 0,
        "winPct": 0,
        "pf": 46,
        "pa": 56
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 33,
        "pa": 45
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 1,
        "ties": 0,
        "winPct": 0.5,
        "pf": 35,
        "pa": 33
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 62,
        "pa": 20
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 44,
        "pa": 17
      }
    ],
    "3": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 3,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 101,
        "pa": 78
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 3,
        "ties": 0,
        "winPct": 0,
        "pf": 36,
        "pa": 86
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 36,
        "pa": 51
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 64,
        "pa": 61
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 92,
        "pa": 78
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 80,
        "pa": 63
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 54,
        "pa": 71
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 53,
        "pa": 60
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 3,
        "ties": 0,
        "winPct": 0,
        "pf": 54,
        "pa": 75
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 72,
        "pa": 91
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 82,
        "pa": 36
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 3,
        "ties": 0,
        "winPct": 0,
        "pf": 37,
        "pa": 59
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 60,
        "pa": 70
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 88,
        "pa": 50
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 88,
        "pa": 54
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 3,
        "ties": 0,
        "winPct": 0,
        "pf": 44,
        "pa": 76
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 88,
        "pa": 82
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 46,
        "pa": 55
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 55,
        "pa": 69
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 75,
        "pa": 92
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 89,
        "pa": 53
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 93,
        "pa": 95
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 56,
        "pa": 91
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 3,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 71,
        "pa": 41
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 51,
        "pa": 68
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 89,
        "pa": 83
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 81,
        "pa": 83
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 3,
        "ties": 0,
        "winPct": 0,
        "pf": 62,
        "pa": 79
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 63,
        "pa": 81
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 2,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 61,
        "pa": 63
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 98,
        "pa": 50
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 1,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 75,
        "pa": 50
      }
    ],
    "4": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 127,
        "pa": 107
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 4,
        "ties": 0,
        "winPct": 0,
        "pf": 46,
        "pa": 101
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 65,
        "pa": 77
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 3,
        "ties": 0,
        "winPct": 0.25,
        "pf": 76,
        "pa": 84
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 116,
        "pa": 96
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 97,
        "pa": 85
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 81,
        "pa": 95
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 77,
        "pa": 87
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 4,
        "ties": 0,
        "winPct": 0,
        "pf": 84,
        "pa": 109
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 102,
        "pa": 104
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 104,
        "pa": 53
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 4,
        "ties": 0,
        "winPct": 0,
        "pf": 55,
        "pa": 83
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 74,
        "pa": 94
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 118,
        "pa": 77
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 115,
        "pa": 84
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 4,
        "ties": 0,
        "winPct": 0,
        "pf": 67,
        "pa": 106
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 122,
        "pa": 112
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 82,
        "pa": 79
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 75,
        "pa": 93
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 3,
        "ties": 0,
        "winPct": 0.25,
        "pf": 88,
        "pa": 122
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 112,
        "pa": 65
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 119,
        "pa": 127
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 73,
        "pa": 105
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 4,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 86,
        "pa": 51
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 96,
        "pa": 92
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 121,
        "pa": 109
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 3,
        "ties": 0,
        "winPct": 0.25,
        "pf": 105,
        "pa": 128
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 0,
        "losses": 4,
        "ties": 0,
        "winPct": 0,
        "pf": 76,
        "pa": 96
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 3,
        "ties": 0,
        "winPct": 0.25,
        "pf": 87,
        "pa": 117
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 85,
        "pa": 83
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 122,
        "pa": 64
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 1,
        "ties": 0,
        "winPct": 0.75,
        "pf": 105,
        "pa": 73
      }
    ],
    "5": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 4,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8,
        "pf": 164,
        "pa": 141
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 5,
        "ties": 0,
        "winPct": 0,
        "pf": 70,
        "pa": 132
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 110,
        "pa": 94
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 3,
        "ties": 0,
        "winPct": 0.4,
        "pf": 93,
        "pa": 96
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8,
        "pf": 146,
        "pa": 119
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 128,
        "pa": 109
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 93,
        "pa": 112
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 111,
        "pa": 109
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 4,
        "ties": 0,
        "winPct": 0.2,
        "pf": 110,
        "pa": 112
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 3,
        "ties": 0,
        "winPct": 0.4,
        "pf": 124,
        "pa": 138
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8,
        "pf": 123,
        "pa": 70
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 0,
        "losses": 5,
        "ties": 0,
        "winPct": 0,
        "pf": 58,
        "pa": 109
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 97,
        "pa": 111
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 118,
        "pa": 77
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 132,
        "pa": 129
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 5,
        "ties": 0,
        "winPct": 0,
        "pf": 84,
        "pa": 129
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 3,
        "ties": 0,
        "winPct": 0.4,
        "pf": 138,
        "pa": 136
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 1,
        "ties": 1,
        "winPct": 0.7,
        "pf": 109,
        "pa": 106
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 3,
        "ties": 0,
        "winPct": 0.4,
        "pf": 92,
        "pa": 112
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 3,
        "ties": 1,
        "winPct": 0.3,
        "pf": 115,
        "pa": 149
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 119,
        "pa": 96
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 164,
        "pa": 148
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 104,
        "pa": 112
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 5,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 109,
        "pa": 64
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 3,
        "ties": 0,
        "winPct": 0.4,
        "pf": 119,
        "pa": 122
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 2,
        "ties": 0,
        "winPct": 0.5,
        "pf": 121,
        "pa": 109
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 4,
        "ties": 0,
        "winPct": 0.2,
        "pf": 118,
        "pa": 151
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 4,
        "ties": 0,
        "winPct": 0.2,
        "pf": 100,
        "pa": 112
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 1,
        "losses": 4,
        "ties": 0,
        "winPct": 0.2,
        "pf": 108,
        "pa": 162
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 3,
        "ties": 0,
        "winPct": 0.4,
        "pf": 119,
        "pa": 120
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 5,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 154,
        "pa": 93
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 134,
        "pa": 105
      }
    ],
    "6": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8333333333333334,
        "pf": 197,
        "pa": 171
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 0,
        "losses": 5,
        "ties": 0,
        "winPct": 0,
        "pf": 70,
        "pa": 132
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 136,
        "pa": 113
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 112,
        "pa": 122
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 156,
        "pa": 132
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 128,
        "pa": 109
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 106,
        "pa": 122
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 137,
        "pa": 128
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 144,
        "pa": 143
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 144,
        "pa": 164
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 154,
        "pa": 104
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 5,
        "ties": 0,
        "winPct": 0.16666666666666666,
        "pf": 84,
        "pa": 129
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 114,
        "pa": 125
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 140,
        "pa": 83
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5,
        "pf": 162,
        "pa": 162
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 6,
        "ties": 0,
        "winPct": 0,
        "pf": 90,
        "pa": 151
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 151,
        "pa": 159
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 2,
        "ties": 1,
        "winPct": 0.5833333333333334,
        "pf": 136,
        "pa": 140
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 106,
        "pa": 137
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 4,
        "ties": 1,
        "winPct": 0.25,
        "pf": 132,
        "pa": 172
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 150,
        "pa": 119
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 164,
        "pa": 148
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 127,
        "pa": 125
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 5,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 109,
        "pa": 64
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 142,
        "pa": 153
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6,
        "pf": 146,
        "pa": 123
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 152,
        "pa": 178
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 1,
        "losses": 5,
        "ties": 0,
        "winPct": 0.16666666666666666,
        "pf": 119,
        "pa": 138
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 126,
        "pa": 178
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 4,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 135,
        "pa": 138
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 177,
        "pa": 110
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5,
        "pf": 148,
        "pa": 122
      }
    ],
    "7": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8333333333333334,
        "pf": 197,
        "pa": 171
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 5,
        "ties": 0,
        "winPct": 0.16666666666666666,
        "pf": 98,
        "pa": 157
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 4,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 160,
        "pa": 143
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 137,
        "pa": 150
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 169,
        "pa": 167
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 163,
        "pa": 122
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 133,
        "pa": 146
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 153,
        "pa": 138
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 165,
        "pa": 170
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 154,
        "pa": 180
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 154,
        "pa": 104
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 6,
        "ties": 0,
        "winPct": 0.14285714285714285,
        "pf": 108,
        "pa": 156
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 144,
        "pa": 141
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8333333333333334,
        "pf": 143,
        "pa": 103
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 4,
        "ties": 0,
        "winPct": 0.42857142857142855,
        "pf": 183,
        "pa": 197
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 6,
        "ties": 0,
        "winPct": 0,
        "pf": 90,
        "pa": 151
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 4,
        "ties": 0,
        "winPct": 0.42857142857142855,
        "pf": 189,
        "pa": 180
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 2,
        "ties": 1,
        "winPct": 0.6428571428571429,
        "pf": 163,
        "pa": 161
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 127,
        "pa": 175
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 1,
        "losses": 4,
        "ties": 1,
        "winPct": 0.25,
        "pf": 132,
        "pa": 172
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 180,
        "pa": 143
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 4,
        "losses": 2,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 184,
        "pa": 165
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 4,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 144,
        "pa": 145
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 0,
        "ties": 0,
        "winPct": 1,
        "pf": 125,
        "pa": 74
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 4,
        "ties": 0,
        "winPct": 0.42857142857142855,
        "pf": 171,
        "pa": 173
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5,
        "pf": 159,
        "pa": 166
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 162,
        "pa": 194
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 162,
        "pa": 151
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 142,
        "pa": 208
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 4,
        "ties": 0,
        "winPct": 0.42857142857142855,
        "pf": 170,
        "pa": 159
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8571428571428571,
        "pf": 197,
        "pa": 139
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 3,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 168,
        "pa": 125
      }
    ],
    "8": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 6,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8571428571428571,
        "pf": 233,
        "pa": 181
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 6,
        "ties": 0,
        "winPct": 0.14285714285714285,
        "pf": 117,
        "pa": 181
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 3,
        "ties": 0,
        "winPct": 0.625,
        "pf": 184,
        "pa": 162
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 6,
        "ties": 0,
        "winPct": 0.25,
        "pf": 170,
        "pa": 188
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5,
        "pf": 179,
        "pa": 203
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 206,
        "pa": 158
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 3,
        "ties": 0,
        "winPct": 0.625,
        "pf": 139,
        "pa": 173
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 180,
        "pa": 144
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 165,
        "pa": 170
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 6,
        "ties": 0,
        "winPct": 0.25,
        "pf": 161,
        "pa": 222
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 196,
        "pa": 111
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 7,
        "ties": 0,
        "winPct": 0.125,
        "pf": 144,
        "pa": 199
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 172,
        "pa": 165
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 167,
        "pa": 131
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5,
        "pf": 221,
        "pa": 230
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 7,
        "ties": 0,
        "winPct": 0,
        "pf": 99,
        "pa": 175
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 219,
        "pa": 213
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 2,
        "ties": 1,
        "winPct": 0.6428571428571429,
        "pf": 163,
        "pa": 161
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 6,
        "ties": 0,
        "winPct": 0.25,
        "pf": 137,
        "pa": 202
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 4,
        "ties": 1,
        "winPct": 0.35714285714285715,
        "pf": 159,
        "pa": 182
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 214,
        "pa": 160
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 5,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 203,
        "pa": 180
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 5,
        "losses": 3,
        "ties": 0,
        "winPct": 0.625,
        "pf": 171,
        "pa": 164
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8571428571428571,
        "pf": 140,
        "pa": 93
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 171,
        "pa": 189
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 4,
        "ties": 0,
        "winPct": 0.42857142857142855,
        "pf": 178,
        "pa": 193
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 2,
        "losses": 5,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 162,
        "pa": 194
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 178,
        "pa": 151
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 175,
        "pa": 238
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5,
        "pf": 194,
        "pa": 168
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8571428571428571,
        "pf": 197,
        "pa": 139
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5,
        "pf": 185,
        "pa": 159
      }
    ],
    "9": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 7,
        "losses": 1,
        "ties": 0,
        "winPct": 0.875,
        "pf": 256,
        "pa": 187
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 7,
        "ties": 0,
        "winPct": 0.125,
        "pf": 126,
        "pa": 200
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5555555555555556,
        "pf": 211,
        "pa": 207
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 7,
        "ties": 0,
        "winPct": 0.2222222222222222,
        "pf": 182,
        "pa": 223
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 5,
        "ties": 0,
        "winPct": 0.4444444444444444,
        "pf": 189,
        "pa": 236
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 240,
        "pa": 175
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5555555555555556,
        "pf": 161,
        "pa": 196
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 180,
        "pa": 144
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 209,
        "pa": 192
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 7,
        "ties": 0,
        "winPct": 0.2222222222222222,
        "pf": 184,
        "pa": 249
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 229,
        "pa": 121
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 7,
        "ties": 0,
        "winPct": 0.125,
        "pf": 144,
        "pa": 199
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 198,
        "pa": 186
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 202,
        "pa": 143
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 5,
        "ties": 0,
        "winPct": 0.4444444444444444,
        "pf": 238,
        "pa": 268
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 0,
        "losses": 8,
        "ties": 0,
        "winPct": 0,
        "pf": 121,
        "pa": 219
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 5,
        "ties": 0,
        "winPct": 0.4444444444444444,
        "pf": 246,
        "pa": 236
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 2,
        "ties": 1,
        "winPct": 0.6875,
        "pf": 182,
        "pa": 172
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 7,
        "ties": 0,
        "winPct": 0.2222222222222222,
        "pf": 148,
        "pa": 221
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 5,
        "ties": 1,
        "winPct": 0.3125,
        "pf": 172,
        "pa": 202
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 241,
        "pa": 184
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 222,
        "pa": 189
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 3,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 216,
        "pa": 191
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 2,
        "ties": 0,
        "winPct": 0.75,
        "pf": 146,
        "pa": 116
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 6,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 188,
        "pa": 223
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 199,
        "pa": 219
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 5,
        "ties": 0,
        "winPct": 0.375,
        "pf": 185,
        "pa": 216
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 6,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 202,
        "pa": 178
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 6,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 178,
        "pa": 255
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 5,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5555555555555556,
        "pf": 214,
        "pa": 181
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 7,
        "losses": 1,
        "ties": 0,
        "winPct": 0.875,
        "pf": 235,
        "pa": 156
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 5,
        "losses": 4,
        "ties": 0,
        "winPct": 0.5555555555555556,
        "pf": 202,
        "pa": 162
      }
    ],
    "10": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 8,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8888888888888888,
        "pf": 287,
        "pa": 199
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 8,
        "ties": 0,
        "winPct": 0.1111111111111111,
        "pf": 148,
        "pa": 224
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5,
        "pf": 221,
        "pa": 242
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 2,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2,
        "pf": 194,
        "pa": 254
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 6,
        "ties": 0,
        "winPct": 0.4,
        "pf": 209,
        "pa": 259
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 278,
        "pa": 193
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 188,
        "pa": 220
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 3,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 198,
        "pa": 182
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 6,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 233,
        "pa": 219
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 208,
        "pa": 271
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 269,
        "pa": 144
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 8,
        "ties": 0,
        "winPct": 0.1111111111111111,
        "pf": 167,
        "pa": 239
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 198,
        "pa": 186
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 237,
        "pa": 156
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 6,
        "ties": 0,
        "winPct": 0.4,
        "pf": 251,
        "pa": 289
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 8,
        "ties": 0,
        "winPct": 0.1111111111111111,
        "pf": 144,
        "pa": 239
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 6,
        "ties": 0,
        "winPct": 0.4,
        "pf": 286,
        "pa": 282
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 3,
        "ties": 1,
        "winPct": 0.6111111111111112,
        "pf": 203,
        "pa": 196
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 2,
        "losses": 7,
        "ties": 0,
        "winPct": 0.2222222222222222,
        "pf": 148,
        "pa": 221
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 5,
        "ties": 1,
        "winPct": 0.3888888888888889,
        "pf": 196,
        "pa": 223
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 241,
        "pa": 184
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 257,
        "pa": 199
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 226,
        "pa": 221
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 2,
        "ties": 0,
        "winPct": 0.7777777777777778,
        "pf": 176,
        "pa": 126
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 201,
        "pa": 258
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 4,
        "losses": 5,
        "ties": 0,
        "winPct": 0.4444444444444444,
        "pf": 219,
        "pa": 236
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 6,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 202,
        "pa": 236
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 6,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 202,
        "pa": 178
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 184,
        "pa": 289
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 248,
        "pa": 187
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 8,
        "losses": 1,
        "ties": 0,
        "winPct": 0.8888888888888888,
        "pf": 281,
        "pa": 196
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 223,
        "pa": 175
      }
    ],
    "11": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 9,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9,
        "pf": 313,
        "pa": 208
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 9,
        "ties": 0,
        "winPct": 0.1,
        "pf": 157,
        "pa": 250
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5,
        "pf": 221,
        "pa": 242
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 3,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2727272727272727,
        "pf": 221,
        "pa": 278
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 7,
        "ties": 0,
        "winPct": 0.36363636363636365,
        "pf": 242,
        "pa": 294
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 7,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7,
        "pf": 298,
        "pa": 215
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 188,
        "pa": 220
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 214,
        "pa": 201
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 6,
        "ties": 0,
        "winPct": 0.4,
        "pf": 259,
        "pa": 222
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2727272727272727,
        "pf": 211,
        "pa": 297
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 7,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7,
        "pf": 287,
        "pa": 167
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 9,
        "ties": 0,
        "winPct": 0.1,
        "pf": 197,
        "pa": 290
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 8,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8,
        "pf": 236,
        "pa": 210
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 8,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8,
        "pf": 271,
        "pa": 163
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 4,
        "losses": 7,
        "ties": 0,
        "winPct": 0.36363636363636365,
        "pf": 275,
        "pa": 327
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 9,
        "ties": 0,
        "winPct": 0.1,
        "pf": 168,
        "pa": 266
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 6,
        "ties": 0,
        "winPct": 0.45454545454545453,
        "pf": 337,
        "pa": 312
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 6,
        "losses": 3,
        "ties": 1,
        "winPct": 0.65,
        "pf": 226,
        "pa": 214
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 167,
        "pa": 237
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 5,
        "ties": 1,
        "winPct": 0.45,
        "pf": 218,
        "pa": 243
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8,
        "pf": 262,
        "pa": 197
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8,
        "pf": 288,
        "pa": 220
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 226,
        "pa": 221
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7,
        "pf": 186,
        "pa": 161
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 201,
        "pa": 258
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 5,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5,
        "pf": 254,
        "pa": 269
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 215,
        "pa": 257
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 7,
        "ties": 0,
        "winPct": 0.3,
        "pf": 223,
        "pa": 209
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2727272727272727,
        "pf": 191,
        "pa": 323
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 248,
        "pa": 187
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 9,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9,
        "pf": 316,
        "pa": 206
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6,
        "pf": 223,
        "pa": 175
      }
    ],
    "12": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 10,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9090909090909091,
        "pf": 326,
        "pa": 218
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 10,
        "ties": 0,
        "winPct": 0.09090909090909091,
        "pf": 169,
        "pa": 273
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 6,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5454545454545454,
        "pf": 256,
        "pa": 252
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 4,
        "losses": 8,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 244,
        "pa": 290
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 8,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 265,
        "pa": 320
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7272727272727273,
        "pf": 317,
        "pa": 224
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 6,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5454545454545454,
        "pf": 201,
        "pa": 236
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 7,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6363636363636364,
        "pf": 241,
        "pa": 206
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 5,
        "losses": 6,
        "ties": 0,
        "winPct": 0.45454545454545453,
        "pf": 285,
        "pa": 245
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 9,
        "ties": 0,
        "winPct": 0.25,
        "pf": 241,
        "pa": 331
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 8,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7272727272727273,
        "pf": 324,
        "pa": 187
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 1,
        "losses": 10,
        "ties": 0,
        "winPct": 0.09090909090909091,
        "pf": 217,
        "pa": 327
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 8,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7272727272727273,
        "pf": 241,
        "pa": 237
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 8,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7272727272727273,
        "pf": 281,
        "pa": 176
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 7,
        "ties": 0,
        "winPct": 0.4166666666666667,
        "pf": 291,
        "pa": 340
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 10,
        "ties": 0,
        "winPct": 0.09090909090909091,
        "pf": 178,
        "pa": 301
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 7,
        "ties": 0,
        "winPct": 0.4166666666666667,
        "pf": 375,
        "pa": 351
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 7,
        "losses": 3,
        "ties": 1,
        "winPct": 0.6818181818181818,
        "pf": 260,
        "pa": 244
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 7,
        "ties": 0,
        "winPct": 0.36363636363636365,
        "pf": 206,
        "pa": 275
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 5,
        "ties": 1,
        "winPct": 0.5,
        "pf": 245,
        "pa": 260
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 9,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8181818181818182,
        "pf": 301,
        "pa": 232
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7272727272727273,
        "pf": 323,
        "pa": 259
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 6,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5454545454545454,
        "pf": 239,
        "pa": 247
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7272727272727273,
        "pf": 214,
        "pa": 175
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2727272727272727,
        "pf": 215,
        "pa": 286
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 6,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5454545454545454,
        "pf": 292,
        "pa": 289
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2727272727272727,
        "pf": 224,
        "pa": 276
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 8,
        "ties": 0,
        "winPct": 0.2727272727272727,
        "pf": 243,
        "pa": 247
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 3,
        "losses": 9,
        "ties": 0,
        "winPct": 0.25,
        "pf": 208,
        "pa": 350
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 7,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6363636363636364,
        "pf": 274,
        "pa": 200
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 10,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9090909090909091,
        "pf": 336,
        "pa": 223
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 6,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5454545454545454,
        "pf": 240,
        "pa": 195
      }
    ],
    "13": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 10,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8333333333333334,
        "pf": 350,
        "pa": 244
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 11,
        "ties": 0,
        "winPct": 0.08333333333333333,
        "pf": 179,
        "pa": 314
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 7,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5833333333333334,
        "pf": 282,
        "pa": 276
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 4,
        "losses": 8,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 244,
        "pa": 290
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 8,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 265,
        "pa": 320
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 327,
        "pa": 251
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 7,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5833333333333334,
        "pf": 228,
        "pa": 246
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 254,
        "pa": 216
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 5,
        "losses": 7,
        "ties": 0,
        "winPct": 0.4166666666666667,
        "pf": 295,
        "pa": 258
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 9,
        "ties": 0,
        "winPct": 0.25,
        "pf": 241,
        "pa": 331
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 8,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 333,
        "pa": 214
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 10,
        "ties": 0,
        "winPct": 0.16666666666666666,
        "pf": 244,
        "pa": 347
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 9,
        "losses": 3,
        "ties": 0,
        "winPct": 0.75,
        "pf": 282,
        "pa": 247
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 9,
        "losses": 3,
        "ties": 0,
        "winPct": 0.75,
        "pf": 298,
        "pa": 186
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 7,
        "ties": 0,
        "winPct": 0.4166666666666667,
        "pf": 291,
        "pa": 340
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 1,
        "losses": 11,
        "ties": 0,
        "winPct": 0.08333333333333333,
        "pf": 190,
        "pa": 321
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 8,
        "ties": 0,
        "winPct": 0.38461538461538464,
        "pf": 385,
        "pa": 387
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 7,
        "losses": 4,
        "ties": 1,
        "winPct": 0.625,
        "pf": 283,
        "pa": 277
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 8,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 244,
        "pa": 314
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 6,
        "ties": 1,
        "winPct": 0.4583333333333333,
        "pf": 265,
        "pa": 287
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 10,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8333333333333334,
        "pf": 328,
        "pa": 241
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 9,
        "losses": 3,
        "ties": 0,
        "winPct": 0.75,
        "pf": 343,
        "pa": 271
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5833333333333334,
        "pf": 272,
        "pa": 267
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 9,
        "losses": 3,
        "ties": 0,
        "winPct": 0.75,
        "pf": 244,
        "pa": 192
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 9,
        "ties": 0,
        "winPct": 0.25,
        "pf": 227,
        "pa": 306
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 6,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5,
        "pf": 309,
        "pa": 319
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 9,
        "ties": 0,
        "winPct": 0.25,
        "pf": 244,
        "pa": 309
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 4,
        "losses": 8,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 263,
        "pa": 259
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 9,
        "ties": 0,
        "winPct": 0.3076923076923077,
        "pf": 247,
        "pa": 388
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 7,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5833333333333334,
        "pf": 284,
        "pa": 217
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 11,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9166666666666666,
        "pf": 369,
        "pa": 246
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 7,
        "losses": 5,
        "ties": 0,
        "winPct": 0.5833333333333334,
        "pf": 276,
        "pa": 205
      }
    ],
    "14": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 11,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8461538461538461,
        "pf": 390,
        "pa": 281
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 12,
        "ties": 0,
        "winPct": 0.07692307692307693,
        "pf": 202,
        "pa": 343
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 7,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5384615384615384,
        "pf": 291,
        "pa": 286
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 4,
        "losses": 9,
        "ties": 0,
        "winPct": 0.3076923076923077,
        "pf": 266,
        "pa": 314
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 9,
        "ties": 0,
        "winPct": 0.3076923076923077,
        "pf": 297,
        "pa": 353
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 9,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6923076923076923,
        "pf": 357,
        "pa": 271
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6153846153846154,
        "pf": 255,
        "pa": 259
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6153846153846154,
        "pf": 263,
        "pa": 243
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 5,
        "losses": 8,
        "ties": 0,
        "winPct": 0.38461538461538464,
        "pf": 314,
        "pa": 280
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 9,
        "ties": 0,
        "winPct": 0.3076923076923077,
        "pf": 268,
        "pa": 331
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 9,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6923076923076923,
        "pf": 360,
        "pa": 223
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 2,
        "losses": 11,
        "ties": 0,
        "winPct": 0.15384615384615385,
        "pf": 268,
        "pa": 378
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 10,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7692307692307693,
        "pf": 306,
        "pa": 269
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 9,
        "losses": 4,
        "ties": 0,
        "winPct": 0.6923076923076923,
        "pf": 318,
        "pa": 216
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 8,
        "ties": 0,
        "winPct": 0.38461538461538464,
        "pf": 309,
        "pa": 381
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 2,
        "losses": 11,
        "ties": 0,
        "winPct": 0.15384615384615385,
        "pf": 231,
        "pa": 339
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 8,
        "ties": 0,
        "winPct": 0.38461538461538464,
        "pf": 385,
        "pa": 387
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 7,
        "losses": 5,
        "ties": 1,
        "winPct": 0.5769230769230769,
        "pf": 293,
        "pa": 315
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 9,
        "ties": 0,
        "winPct": 0.3076923076923077,
        "pf": 244,
        "pa": 341
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 6,
        "losses": 6,
        "ties": 1,
        "winPct": 0.5,
        "pf": 287,
        "pa": 306
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 11,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8461538461538461,
        "pf": 357,
        "pa": 264
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 10,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7692307692307693,
        "pf": 374,
        "pa": 295
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 7,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5384615384615384,
        "pf": 309,
        "pa": 307
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 10,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7692307692307693,
        "pf": 254,
        "pa": 201
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 10,
        "ties": 0,
        "winPct": 0.23076923076923078,
        "pf": 240,
        "pa": 333
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 7,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5384615384615384,
        "pf": 361,
        "pa": 354
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 3,
        "losses": 10,
        "ties": 0,
        "winPct": 0.23076923076923078,
        "pf": 279,
        "pa": 361
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 5,
        "losses": 8,
        "ties": 0,
        "winPct": 0.38461538461538464,
        "pf": 296,
        "pa": 291
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 9,
        "ties": 0,
        "winPct": 0.3076923076923077,
        "pf": 247,
        "pa": 388
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 7,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5384615384615384,
        "pf": 296,
        "pa": 244
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 12,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9230769230769231,
        "pf": 396,
        "pa": 258
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 8,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6153846153846154,
        "pf": 314,
        "pa": 215
      }
    ],
    "15": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 12,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8571428571428571,
        "pf": 424,
        "pa": 309
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 13,
        "ties": 0,
        "winPct": 0.07142857142857142,
        "pf": 209,
        "pa": 371
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 8,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 314,
        "pa": 306
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 5,
        "losses": 9,
        "ties": 0,
        "winPct": 0.35714285714285715,
        "pf": 301,
        "pa": 328
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 4,
        "losses": 9,
        "ties": 1,
        "winPct": 0.32142857142857145,
        "pf": 310,
        "pa": 366
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 9,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6428571428571429,
        "pf": 377,
        "pa": 316
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 268,
        "pa": 280
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 5,
        "ties": 1,
        "winPct": 0.6071428571428571,
        "pf": 276,
        "pa": 256
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 5,
        "losses": 9,
        "ties": 0,
        "winPct": 0.35714285714285715,
        "pf": 324,
        "pa": 296
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 10,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 282,
        "pa": 351
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 10,
        "losses": 4,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 376,
        "pa": 233
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 11,
        "ties": 0,
        "winPct": 0.21428571428571427,
        "pf": 288,
        "pa": 392
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 11,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7857142857142857,
        "pf": 337,
        "pa": 299
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 9,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6428571428571429,
        "pf": 338,
        "pa": 239
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 5,
        "losses": 9,
        "ties": 0,
        "winPct": 0.35714285714285715,
        "pf": 339,
        "pa": 412
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 2,
        "losses": 12,
        "ties": 0,
        "winPct": 0.14285714285714285,
        "pf": 252,
        "pa": 370
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 9,
        "ties": 0,
        "winPct": 0.35714285714285715,
        "pf": 408,
        "pa": 417
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 8,
        "losses": 5,
        "ties": 1,
        "winPct": 0.6071428571428571,
        "pf": 314,
        "pa": 328
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 10,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 261,
        "pa": 366
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 6,
        "losses": 7,
        "ties": 1,
        "winPct": 0.4642857142857143,
        "pf": 308,
        "pa": 328
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 11,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7857142857142857,
        "pf": 385,
        "pa": 298
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 11,
        "losses": 3,
        "ties": 0,
        "winPct": 0.7857142857142857,
        "pf": 401,
        "pa": 319
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 337,
        "pa": 314
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 10,
        "losses": 4,
        "ties": 0,
        "winPct": 0.7142857142857143,
        "pf": 278,
        "pa": 228
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 4,
        "losses": 10,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 262,
        "pa": 354
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 8,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 406,
        "pa": 374
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 4,
        "losses": 10,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 311,
        "pa": 381
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 5,
        "losses": 9,
        "ties": 0,
        "winPct": 0.35714285714285715,
        "pf": 316,
        "pa": 323
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 10,
        "ties": 0,
        "winPct": 0.2857142857142857,
        "pf": 261,
        "pa": 423
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 8,
        "losses": 6,
        "ties": 0,
        "winPct": 0.5714285714285714,
        "pf": 326,
        "pa": 267
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 13,
        "losses": 1,
        "ties": 0,
        "winPct": 0.9285714285714286,
        "pf": 427,
        "pa": 279
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 9,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6428571428571429,
        "pf": 339,
        "pa": 232
      }
    ],
    "16": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 13,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8666666666666667,
        "pf": 448,
        "pa": 329
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 14,
        "ties": 0,
        "winPct": 0.06666666666666667,
        "pf": 229,
        "pa": 393
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 314,
        "pa": 340
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 335,
        "pa": 328
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 9,
        "ties": 1,
        "winPct": 0.36666666666666664,
        "pf": 333,
        "pa": 386
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 418,
        "pa": 339
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 288,
        "pa": 303
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 6,
        "ties": 1,
        "winPct": 0.5666666666666667,
        "pf": 282,
        "pa": 272
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 341,
        "pa": 309
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 305,
        "pa": 392
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 11,
        "losses": 4,
        "ties": 0,
        "winPct": 0.7333333333333333,
        "pf": 406,
        "pa": 257
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 12,
        "ties": 0,
        "winPct": 0.2,
        "pf": 298,
        "pa": 408
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 11,
        "losses": 4,
        "ties": 0,
        "winPct": 0.7333333333333333,
        "pf": 357,
        "pa": 323
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 358,
        "pa": 248
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 355,
        "pa": 422
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 12,
        "ties": 0,
        "winPct": 0.2,
        "pf": 274,
        "pa": 390
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 10,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 432,
        "pa": 447
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 8,
        "losses": 6,
        "ties": 1,
        "winPct": 0.5666666666666667,
        "pf": 324,
        "pa": 345
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 274,
        "pa": 383
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 7,
        "losses": 7,
        "ties": 1,
        "winPct": 0.5,
        "pf": 325,
        "pa": 338
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 12,
        "losses": 3,
        "ties": 0,
        "winPct": 0.8,
        "pf": 406,
        "pa": 317
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 12,
        "losses": 3,
        "ties": 0,
        "winPct": 0.8,
        "pf": 418,
        "pa": 329
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 356,
        "pa": 335
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 288,
        "pa": 245
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 271,
        "pa": 380
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 9,
        "losses": 6,
        "ties": 0,
        "winPct": 0.6,
        "pf": 422,
        "pa": 380
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 5,
        "losses": 10,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 352,
        "pa": 397
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 342,
        "pa": 332
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 277,
        "pa": 464
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 339,
        "pa": 287
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 13,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8666666666666667,
        "pf": 436,
        "pa": 299
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 359,
        "pa": 245
      }
    ],
    "17": [
      {
        "name": "Buffalo Bills",
        "abbr": "BUF",
        "conference": "AFC",
        "division": "East",
        "wins": 13,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8666666666666667,
        "pf": 448,
        "pa": 329
      },
      {
        "name": "Miami Dolphins",
        "abbr": "MIA",
        "conference": "AFC",
        "division": "East",
        "wins": 1,
        "losses": 14,
        "ties": 0,
        "winPct": 0.06666666666666667,
        "pf": 229,
        "pa": 393
      },
      {
        "name": "New England Patriots",
        "abbr": "NE",
        "conference": "AFC",
        "division": "East",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 314,
        "pa": 340
      },
      {
        "name": "New York Jets",
        "abbr": "NYJ",
        "conference": "AFC",
        "division": "East",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 335,
        "pa": 328
      },
      {
        "name": "Baltimore Ravens",
        "abbr": "BAL",
        "conference": "AFC",
        "division": "North",
        "wins": 5,
        "losses": 10,
        "ties": 1,
        "winPct": 0.34375,
        "pf": 363,
        "pa": 423
      },
      {
        "name": "Cincinnati Bengals",
        "abbr": "CIN",
        "conference": "AFC",
        "division": "North",
        "wins": 11,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6875,
        "pf": 455,
        "pa": 369
      },
      {
        "name": "Cleveland Browns",
        "abbr": "CLE",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 288,
        "pa": 303
      },
      {
        "name": "Pittsburgh Steelers",
        "abbr": "PIT",
        "conference": "AFC",
        "division": "North",
        "wins": 8,
        "losses": 6,
        "ties": 1,
        "winPct": 0.5666666666666667,
        "pf": 282,
        "pa": 272
      },
      {
        "name": "Houston Texans",
        "abbr": "HOU",
        "conference": "AFC",
        "division": "South",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 341,
        "pa": 309
      },
      {
        "name": "Indianapolis Colts",
        "abbr": "IND",
        "conference": "AFC",
        "division": "South",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 305,
        "pa": 392
      },
      {
        "name": "Jacksonville Jaguars",
        "abbr": "JAX",
        "conference": "AFC",
        "division": "South",
        "wins": 11,
        "losses": 4,
        "ties": 0,
        "winPct": 0.7333333333333333,
        "pf": 406,
        "pa": 257
      },
      {
        "name": "Tennessee Titans",
        "abbr": "TEN",
        "conference": "AFC",
        "division": "South",
        "wins": 3,
        "losses": 12,
        "ties": 0,
        "winPct": 0.2,
        "pf": 298,
        "pa": 408
      },
      {
        "name": "Denver Broncos",
        "abbr": "DEN",
        "conference": "AFC",
        "division": "West",
        "wins": 11,
        "losses": 4,
        "ties": 0,
        "winPct": 0.7333333333333333,
        "pf": 357,
        "pa": 323
      },
      {
        "name": "Kansas City Chiefs",
        "abbr": "KC",
        "conference": "AFC",
        "division": "West",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 358,
        "pa": 248
      },
      {
        "name": "Las Vegas Raiders",
        "abbr": "LV",
        "conference": "AFC",
        "division": "West",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 355,
        "pa": 422
      },
      {
        "name": "Los Angeles Chargers",
        "abbr": "LAC",
        "conference": "AFC",
        "division": "West",
        "wins": 3,
        "losses": 12,
        "ties": 0,
        "winPct": 0.2,
        "pf": 274,
        "pa": 390
      },
      {
        "name": "Dallas Cowboys",
        "abbr": "DAL",
        "conference": "NFC",
        "division": "East",
        "wins": 5,
        "losses": 10,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 432,
        "pa": 447
      },
      {
        "name": "New York Giants",
        "abbr": "NYG",
        "conference": "NFC",
        "division": "East",
        "wins": 8,
        "losses": 6,
        "ties": 1,
        "winPct": 0.5666666666666667,
        "pf": 324,
        "pa": 345
      },
      {
        "name": "Philadelphia Eagles",
        "abbr": "PHI",
        "conference": "NFC",
        "division": "East",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 274,
        "pa": 383
      },
      {
        "name": "Washington Commanders",
        "abbr": "WSH",
        "conference": "NFC",
        "division": "East",
        "wins": 7,
        "losses": 7,
        "ties": 1,
        "winPct": 0.5,
        "pf": 325,
        "pa": 338
      },
      {
        "name": "Chicago Bears",
        "abbr": "CHI",
        "conference": "NFC",
        "division": "North",
        "wins": 12,
        "losses": 3,
        "ties": 0,
        "winPct": 0.8,
        "pf": 406,
        "pa": 317
      },
      {
        "name": "Detroit Lions",
        "abbr": "DET",
        "conference": "NFC",
        "division": "North",
        "wins": 12,
        "losses": 3,
        "ties": 0,
        "winPct": 0.8,
        "pf": 418,
        "pa": 329
      },
      {
        "name": "Green Bay Packers",
        "abbr": "GB",
        "conference": "NFC",
        "division": "North",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 356,
        "pa": 335
      },
      {
        "name": "Minnesota Vikings",
        "abbr": "MIN",
        "conference": "NFC",
        "division": "North",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 288,
        "pa": 245
      },
      {
        "name": "Atlanta Falcons",
        "abbr": "ATL",
        "conference": "NFC",
        "division": "South",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 271,
        "pa": 380
      },
      {
        "name": "Carolina Panthers",
        "abbr": "CAR",
        "conference": "NFC",
        "division": "South",
        "wins": 9,
        "losses": 6,
        "ties": 0,
        "winPct": 0.6,
        "pf": 422,
        "pa": 380
      },
      {
        "name": "New Orleans Saints",
        "abbr": "NO",
        "conference": "NFC",
        "division": "South",
        "wins": 5,
        "losses": 10,
        "ties": 0,
        "winPct": 0.3333333333333333,
        "pf": 352,
        "pa": 397
      },
      {
        "name": "Tampa Bay Buccaneers",
        "abbr": "TB",
        "conference": "NFC",
        "division": "South",
        "wins": 6,
        "losses": 9,
        "ties": 0,
        "winPct": 0.4,
        "pf": 342,
        "pa": 332
      },
      {
        "name": "Arizona Cardinals",
        "abbr": "ARI",
        "conference": "NFC",
        "division": "West",
        "wins": 4,
        "losses": 11,
        "ties": 0,
        "winPct": 0.26666666666666666,
        "pf": 277,
        "pa": 464
      },
      {
        "name": "Los Angeles Rams",
        "abbr": "LAR",
        "conference": "NFC",
        "division": "West",
        "wins": 8,
        "losses": 7,
        "ties": 0,
        "winPct": 0.5333333333333333,
        "pf": 339,
        "pa": 287
      },
      {
        "name": "San Francisco 49ers",
        "abbr": "SF",
        "conference": "NFC",
        "division": "West",
        "wins": 13,
        "losses": 2,
        "ties": 0,
        "winPct": 0.8666666666666667,
        "pf": 436,
        "pa": 299
      },
      {
        "name": "Seattle Seahawks",
        "abbr": "SEA",
        "conference": "NFC",
        "division": "West",
        "wins": 10,
        "losses": 5,
        "ties": 0,
        "winPct": 0.6666666666666666,
        "pf": 359,
        "pa": 245
      }
    ]
  }
};

const NFL_FPI = {};

const NFL_OFFDEF = {
  "2026": {
    "1": [
      {
        "abbr": "BUF",
        "off": 0.1861969456864954,
        "def": 0.07213586032793814,
        "offRank": 6,
        "defRank": 19
      },
      {
        "abbr": "MIA",
        "off": -0.1054702181606995,
        "def": -0.032921224138647315,
        "offRank": 26,
        "defRank": 13
      },
      {
        "abbr": "NE",
        "off": -0.09605312669165063,
        "def": 0.03777926740730063,
        "offRank": 24,
        "defRank": 17
      },
      {
        "abbr": "NYJ",
        "off": 0.11504495211901732,
        "def": -0.10016516317879716,
        "offRank": 9,
        "defRank": 8
      },
      {
        "abbr": "BAL",
        "off": 0.26284340498547515,
        "def": -0.08633004016155686,
        "offRank": 3,
        "defRank": 10
      },
      {
        "abbr": "CIN",
        "off": -0.030618321580433986,
        "def": -0.11336819284564749,
        "offRank": 19,
        "defRank": 6
      },
      {
        "abbr": "CLE",
        "off": -0.07793804265997659,
        "def": 0.25538203204429055,
        "offRank": 21,
        "defRank": 29
      },
      {
        "abbr": "PIT",
        "off": -0.2045174435447016,
        "def": -0.2821815493139366,
        "offRank": 30,
        "defRank": 2
      },
      {
        "abbr": "HOU",
        "off": 0.07213586032793814,
        "def": 0.1861969456864954,
        "offRank": 14,
        "defRank": 27
      },
      {
        "abbr": "IND",
        "off": -0.08633004016155686,
        "def": 0.26284340498547515,
        "offRank": 23,
        "defRank": 30
      },
      {
        "abbr": "JAX",
        "off": 0.25538203204429055,
        "def": -0.07793804265997659,
        "offRank": 4,
        "defRank": 12
      },
      {
        "abbr": "TEN",
        "off": -0.10016516317879716,
        "def": 0.11504495211901732,
        "offRank": 25,
        "defRank": 24
      },
      {
        "abbr": "DEN",
        "off": -0.30215686648883167,
        "def": 0.0886340402380323,
        "offRank": 32,
        "defRank": 21
      },
      {
        "abbr": "KC",
        "off": 0.0886340402380323,
        "def": -0.30215686648883167,
        "offRank": 12,
        "defRank": 1
      },
      {
        "abbr": "LV",
        "off": -0.032921224138647315,
        "def": -0.1054702181606995,
        "offRank": 20,
        "defRank": 7
      },
      {
        "abbr": "LAC",
        "off": -0.16045571285900165,
        "def": 0.09974316112479681,
        "offRank": 29,
        "defRank": 23
      },
      {
        "abbr": "DAL",
        "off": 0.1792281620141916,
        "def": 0.2654794036858223,
        "offRank": 7,
        "defRank": 31
      },
      {
        "abbr": "NYG",
        "off": 0.2654794036858223,
        "def": 0.1792281620141916,
        "offRank": 2,
        "defRank": 26
      },
      {
        "abbr": "PHI",
        "off": 0.0802678718355422,
        "def": 0.065741062252447,
        "offRank": 13,
        "defRank": 18
      },
      {
        "abbr": "WSH",
        "off": 0.065741062252447,
        "def": 0.0802678718355422,
        "offRank": 15,
        "defRank": 20
      },
      {
        "abbr": "CHI",
        "off": 0.4306675573969206,
        "def": 0.2242434398647598,
        "offRank": 1,
        "defRank": 28
      },
      {
        "abbr": "DET",
        "off": 0.09359503003227737,
        "def": 0.004256995159416777,
        "offRank": 11,
        "defRank": 15
      },
      {
        "abbr": "GB",
        "off": -0.1226214005714416,
        "def": 0.03055519837292238,
        "offRank": 28,
        "defRank": 16
      },
      {
        "abbr": "MIN",
        "off": 0.03055519837292238,
        "def": -0.1226214005714416,
        "offRank": 17,
        "defRank": 5
      },
      {
        "abbr": "ATL",
        "off": -0.2821815493139366,
        "def": -0.2045174435447016,
        "offRank": 31,
        "defRank": 3
      },
      {
        "abbr": "CAR",
        "off": 0.2242434398647598,
        "def": 0.4306675573969206,
        "offRank": 5,
        "defRank": 32
      },
      {
        "abbr": "NO",
        "off": 0.004256995159416777,
        "def": 0.09359503003227737,
        "offRank": 18,
        "defRank": 22
      },
      {
        "abbr": "TB",
        "off": -0.11336819284564749,
        "def": -0.030618321580433986,
        "offRank": 27,
        "defRank": 14
      },
      {
        "abbr": "ARI",
        "off": 0.09974316112479681,
        "def": -0.16045571285900165,
        "offRank": 10,
        "defRank": 4
      },
      {
        "abbr": "LAR",
        "off": -0.0848085564982935,
        "def": 0.16302898668275734,
        "offRank": 22,
        "defRank": 25
      },
      {
        "abbr": "SF",
        "off": 0.16302898668275734,
        "def": -0.0848085564982935,
        "offRank": 8,
        "defRank": 11
      },
      {
        "abbr": "SEA",
        "off": 0.03777926740730063,
        "def": -0.09605312669165063,
        "offRank": 16,
        "defRank": 9
      }
    ],
    "2": [
      {
        "abbr": "BUF",
        "off": 0.2577408349919637,
        "def": 0.13995047847470893,
        "offRank": 2,
        "defRank": 27
      },
      {
        "abbr": "MIA",
        "off": -0.04371391772120059,
        "def": 0.14219941087370924,
        "offRank": 24,
        "defRank": 28
      },
      {
        "abbr": "NE",
        "off": -0.06329540649703166,
        "def": -0.15758656960254808,
        "offRank": 25,
        "defRank": 2
      },
      {
        "abbr": "NYJ",
        "off": 0.021184061232432227,
        "def": -0.1331302684257074,
        "offRank": 16,
        "defRank": 6
      },
      {
        "abbr": "BAL",
        "off": 0.1910365688849108,
        "def": 0.037387438107939604,
        "offRank": 3,
        "defRank": 18
      },
      {
        "abbr": "CIN",
        "off": -0.041240478109627624,
        "def": -0.16459538318017164,
        "offRank": 23,
        "defRank": 1
      },
      {
        "abbr": "CLE",
        "off": -0.032413811184206394,
        "def": 0.06854185970689167,
        "offRank": 21,
        "defRank": 21
      },
      {
        "abbr": "PIT",
        "off": -0.25275891109748055,
        "def": -0.15557182860227778,
        "offRank": 31,
        "defRank": 3
      },
      {
        "abbr": "HOU",
        "off": -0.06659342547523742,
        "def": 0.061771997707643,
        "offRank": 26,
        "defRank": 20
      },
      {
        "abbr": "IND",
        "off": 0.03028648909439886,
        "def": 0.2190573840397485,
        "offRank": 15,
        "defRank": 32
      },
      {
        "abbr": "JAX",
        "off": 0.11839014900162909,
        "def": -0.0106560306654299,
        "offRank": 9,
        "defRank": 14
      },
      {
        "abbr": "TEN",
        "off": 0.0019309585557745809,
        "def": 0.08857672168940257,
        "offRank": 18,
        "defRank": 24
      },
      {
        "abbr": "DEN",
        "off": -0.10452002490705953,
        "def": 0.03814692326450898,
        "offRank": 27,
        "defRank": 19
      },
      {
        "abbr": "KC",
        "off": 0.13967971988551722,
        "def": -0.048464655226593316,
        "offRank": 8,
        "defRank": 10
      },
      {
        "abbr": "LV",
        "off": -0.03841328529356264,
        "def": -0.14809487176979905,
        "offRank": 22,
        "defRank": 5
      },
      {
        "abbr": "LAC",
        "off": -0.17156617816878225,
        "def": 0.03477384337561717,
        "offRank": 30,
        "defRank": 17
      },
      {
        "abbr": "DAL",
        "off": 0.1862077803093633,
        "def": 0.18200657686181376,
        "offRank": 4,
        "defRank": 30
      },
      {
        "abbr": "NYG",
        "off": 0.0074886491389746955,
        "def": 0.18857963689909343,
        "offRank": 17,
        "defRank": 31
      },
      {
        "abbr": "PHI",
        "off": 0.07107301572504336,
        "def": 0.07939085806682396,
        "offRank": 12,
        "defRank": 22
      },
      {
        "abbr": "WSH",
        "off": 0.08288830216555233,
        "def": 0.13783468940404833,
        "offRank": 11,
        "defRank": 26
      },
      {
        "abbr": "CHI",
        "off": 0.1619001148816382,
        "def": 0.08749712028702702,
        "offRank": 6,
        "defRank": 23
      },
      {
        "abbr": "DET",
        "off": 0.15079225526254647,
        "def": 0.1431800474165388,
        "offRank": 7,
        "defRank": 29
      },
      {
        "abbr": "GB",
        "off": -0.1408969608487904,
        "def": -0.02143268616206326,
        "offRank": 29,
        "defRank": 12
      },
      {
        "abbr": "MIN",
        "off": -0.021063357502426154,
        "def": -0.11872811430117752,
        "offRank": 19,
        "defRank": 7
      },
      {
        "abbr": "ATL",
        "off": -0.3439543804502825,
        "def": -0.05482335541762909,
        "offRank": 32,
        "defRank": 8
      },
      {
        "abbr": "CAR",
        "off": 0.16572784103001356,
        "def": 0.030290556848077205,
        "offRank": 5,
        "defRank": 16
      },
      {
        "abbr": "NO",
        "off": 0.06292282904395348,
        "def": 0.099294051799914,
        "offRank": 13,
        "defRank": 25
      },
      {
        "abbr": "TB",
        "off": -0.10910199077048047,
        "def": -0.014027841267964847,
        "offRank": 28,
        "defRank": 13
      },
      {
        "abbr": "ARI",
        "off": -0.031921327188215394,
        "def": 0.01041124495007956,
        "offRank": 20,
        "defRank": 15
      },
      {
        "abbr": "LAR",
        "off": 0.05843437543671276,
        "def": -0.05296270297461377,
        "offRank": 14,
        "defRank": 9
      },
      {
        "abbr": "SF",
        "off": 0.25782928164899216,
        "def": -0.039708054331446876,
        "offRank": 1,
        "defRank": 11
      },
      {
        "abbr": "SEA",
        "off": 0.09488037894890158,
        "def": -0.15533980277026788,
        "offRank": 10,
        "defRank": 4
      }
    ],
    "3": [
      {
        "abbr": "BUF",
        "off": 0.18516283533089692,
        "def": 0.0711683348201227,
        "offRank": 2,
        "defRank": 22
      },
      {
        "abbr": "MIA",
        "off": -0.07716083768082523,
        "def": 0.1377420995966385,
        "offRank": 25,
        "defRank": 30
      },
      {
        "abbr": "NE",
        "off": -0.12173371722774734,
        "def": -0.03154542735630519,
        "offRank": 29,
        "defRank": 10
      },
      {
        "abbr": "NYJ",
        "off": 0.046558989109181714,
        "def": -0.01824542725033271,
        "offRank": 12,
        "defRank": 11
      },
      {
        "abbr": "BAL",
        "off": 0.17366583378490216,
        "def": 0.08708430203593717,
        "offRank": 4,
        "defRank": 25
      },
      {
        "abbr": "CIN",
        "off": 0.05440118120196694,
        "def": -0.07106282877728497,
        "offRank": 11,
        "defRank": 7
      },
      {
        "abbr": "CLE",
        "off": -0.02648194261079905,
        "def": -0.0021555644253625963,
        "offRank": 20,
        "defRank": 13
      },
      {
        "abbr": "PIT",
        "off": -0.13315644774911065,
        "def": -0.012262031011275053,
        "offRank": 30,
        "defRank": 12
      },
      {
        "abbr": "HOU",
        "off": -0.06328726296008835,
        "def": 0.002507599262690468,
        "offRank": 24,
        "defRank": 14
      },
      {
        "abbr": "IND",
        "off": -0.014048776413885812,
        "def": 0.14875385901926083,
        "offRank": 19,
        "defRank": 31
      },
      {
        "abbr": "JAX",
        "off": 0.14768527175445753,
        "def": -0.09186475289889041,
        "offRank": 6,
        "defRank": 3
      },
      {
        "abbr": "TEN",
        "off": -0.038041633188505376,
        "def": 0.029569320067219643,
        "offRank": 22,
        "defRank": 17
      },
      {
        "abbr": "DEN",
        "off": -0.062424892728284935,
        "def": 0.032993630773867015,
        "offRank": 23,
        "defRank": 19
      },
      {
        "abbr": "KC",
        "off": 0.13645871197870005,
        "def": -0.07833168100992931,
        "offRank": 7,
        "defRank": 5
      },
      {
        "abbr": "LV",
        "off": -0.0025374914282165905,
        "def": -0.08481862440652103,
        "offRank": 18,
        "defRank": 4
      },
      {
        "abbr": "LAC",
        "off": -0.1346109981834268,
        "def": 0.03680216552996126,
        "offRank": 31,
        "defRank": 20
      },
      {
        "abbr": "DAL",
        "off": 0.17831930491163858,
        "def": 0.16901496620756315,
        "offRank": 3,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.030296064154557923,
        "def": 0.08908672850207124,
        "offRank": 21,
        "defRank": 26
      },
      {
        "abbr": "PHI",
        "off": 0.010364875614563297,
        "def": 0.061569712394204924,
        "offRank": 17,
        "defRank": 21
      },
      {
        "abbr": "WSH",
        "off": 0.03685946047426771,
        "def": 0.08120182746506441,
        "offRank": 15,
        "defRank": 23
      },
      {
        "abbr": "CHI",
        "off": 0.11770193988664271,
        "def": 0.017593723663445353,
        "offRank": 8,
        "defRank": 16
      },
      {
        "abbr": "DET",
        "off": 0.15185451522875135,
        "def": 0.13295130372360836,
        "offRank": 5,
        "defRank": 29
      },
      {
        "abbr": "GB",
        "off": -0.08622676191234646,
        "def": 0.08634565919188271,
        "offRank": 27,
        "defRank": 24
      },
      {
        "abbr": "MIN",
        "off": -0.08282129678795672,
        "def": -0.14644212846861748,
        "offRank": 26,
        "defRank": 1
      },
      {
        "abbr": "ATL",
        "off": -0.11455616115530927,
        "def": -0.03247879123995682,
        "offRank": 28,
        "defRank": 8
      },
      {
        "abbr": "CAR",
        "off": 0.06001763923949137,
        "def": 0.015328218944600836,
        "offRank": 9,
        "defRank": 15
      },
      {
        "abbr": "NO",
        "off": 0.04518145161115959,
        "def": 0.09050800660791629,
        "offRank": 13,
        "defRank": 27
      },
      {
        "abbr": "TB",
        "off": -0.14389493509830897,
        "def": -0.07464820804225118,
        "offRank": 32,
        "defRank": 6
      },
      {
        "abbr": "ARI",
        "off": 0.03293379907383556,
        "def": 0.12713337761580024,
        "offRank": 16,
        "defRank": 28
      },
      {
        "abbr": "LAR",
        "off": 0.04507114555218842,
        "def": -0.03173864452706599,
        "offRank": 14,
        "defRank": 9
      },
      {
        "abbr": "SF",
        "off": 0.29937239773630847,
        "def": 0.03083397261225112,
        "offRank": 1,
        "defRank": 18
      },
      {
        "abbr": "SEA",
        "off": 0.05708504251286783,
        "def": -0.12053330486640226,
        "offRank": 10,
        "defRank": 2
      }
    ],
    "4": [
      {
        "abbr": "BUF",
        "off": 0.17126173213649257,
        "def": 0.09276795163845682,
        "offRank": 2,
        "defRank": 29
      },
      {
        "abbr": "MIA",
        "off": -0.0932950175519652,
        "def": 0.07076095377913046,
        "offRank": 30,
        "defRank": 27
      },
      {
        "abbr": "NE",
        "off": -0.041289077911491466,
        "def": 0.006021021923799407,
        "offRank": 24,
        "defRank": 12
      },
      {
        "abbr": "NYJ",
        "off": 0.023406104765940346,
        "def": -0.006822610696049631,
        "offRank": 12,
        "defRank": 10
      },
      {
        "abbr": "BAL",
        "off": 0.16174626653293195,
        "def": 0.05608021315750015,
        "offRank": 3,
        "defRank": 25
      },
      {
        "abbr": "CIN",
        "off": 0.04673497241084903,
        "def": -0.014558475345543753,
        "offRank": 10,
        "defRank": 9
      },
      {
        "abbr": "CLE",
        "off": 0.0042031316030910525,
        "def": 0.016036302466953603,
        "offRank": 16,
        "defRank": 16
      },
      {
        "abbr": "PIT",
        "off": -0.08266737041373186,
        "def": 0.01450930606513138,
        "offRank": 28,
        "defRank": 15
      },
      {
        "abbr": "HOU",
        "off": -0.010635467129149525,
        "def": 0.03495347035840789,
        "offRank": 18,
        "defRank": 17
      },
      {
        "abbr": "IND",
        "off": -0.021772557270133355,
        "def": 0.06268454567240754,
        "offRank": 20,
        "defRank": 26
      },
      {
        "abbr": "JAX",
        "off": 0.156911501751147,
        "def": -0.05582781253604823,
        "offRank": 5,
        "defRank": 4
      },
      {
        "abbr": "TEN",
        "off": -0.03937081469163084,
        "def": 0.052887835135862656,
        "offRank": 23,
        "defRank": 23
      },
      {
        "abbr": "DEN",
        "off": -0.02589248378932438,
        "def": 0.05216569583207808,
        "offRank": 22,
        "defRank": 22
      },
      {
        "abbr": "KC",
        "off": 0.13706600153871573,
        "def": -0.036533885532871194,
        "offRank": 7,
        "defRank": 6
      },
      {
        "abbr": "LV",
        "off": 0.014874295177745368,
        "def": -0.030292867583320005,
        "offRank": 15,
        "defRank": 8
      },
      {
        "abbr": "LAC",
        "off": -0.12019951566160104,
        "def": 0.006285400555533979,
        "offRank": 32,
        "defRank": 13
      },
      {
        "abbr": "DAL",
        "off": 0.1599284669552514,
        "def": 0.17368975099056985,
        "offRank": 4,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.04269647069510731,
        "def": 0.010952253451921088,
        "offRank": 25,
        "defRank": 14
      },
      {
        "abbr": "PHI",
        "off": -0.05205032641399656,
        "def": 0.05024937518945383,
        "offRank": 26,
        "defRank": 21
      },
      {
        "abbr": "WSH",
        "off": -0.019945293470141956,
        "def": 0.04646980590839718,
        "offRank": 19,
        "defRank": 20
      },
      {
        "abbr": "CHI",
        "off": 0.08612934921529203,
        "def": -0.005269080293773225,
        "offRank": 9,
        "defRank": 11
      },
      {
        "abbr": "DET",
        "off": 0.14718857678586622,
        "def": 0.15029645712271855,
        "offRank": 6,
        "defRank": 30
      },
      {
        "abbr": "GB",
        "off": -0.06171891077540383,
        "def": 0.05595280643701005,
        "offRank": 27,
        "defRank": 24
      },
      {
        "abbr": "MIN",
        "off": -0.08551287210356248,
        "def": -0.14998202313881626,
        "offRank": 29,
        "defRank": 1
      },
      {
        "abbr": "ATL",
        "off": -0.006547640012147836,
        "def": -0.03636708916753651,
        "offRank": 17,
        "defRank": 7
      },
      {
        "abbr": "CAR",
        "off": 0.09787674670988344,
        "def": 0.04586200276895018,
        "offRank": 8,
        "defRank": 19
      },
      {
        "abbr": "NO",
        "off": 0.023061657865668043,
        "def": 0.15062258496247882,
        "offRank": 13,
        "defRank": 31
      },
      {
        "abbr": "TB",
        "off": -0.11808443608434956,
        "def": -0.05245693891959021,
        "offRank": 31,
        "defRank": 5
      },
      {
        "abbr": "ARI",
        "off": -0.023579740345547284,
        "def": 0.0735678930376223,
        "offRank": 21,
        "defRank": 28
      },
      {
        "abbr": "LAR",
        "off": 0.038814121132773494,
        "def": -0.08101222693827499,
        "offRank": 11,
        "defRank": 3
      },
      {
        "abbr": "SF",
        "off": 0.24537805180488037,
        "def": 0.03976740368158373,
        "offRank": 1,
        "defRank": 18
      },
      {
        "abbr": "SEA",
        "off": 0.02015373462176094,
        "def": -0.1101226986998945,
        "offRank": 14,
        "defRank": 2
      }
    ],
    "5": [
      {
        "abbr": "BUF",
        "off": 0.19421220039684953,
        "def": 0.12005768697571817,
        "offRank": 1,
        "defRank": 28
      },
      {
        "abbr": "MIA",
        "off": -0.07767414446431305,
        "def": 0.09309552199363988,
        "offRank": 30,
        "defRank": 27
      },
      {
        "abbr": "NE",
        "off": 0.04086117955271426,
        "def": 0.01675678791171505,
        "offRank": 11,
        "defRank": 17
      },
      {
        "abbr": "NYJ",
        "off": -0.01434112120148284,
        "def": -0.0580346852623385,
        "offRank": 19,
        "defRank": 4
      },
      {
        "abbr": "BAL",
        "off": 0.15769393251928868,
        "def": 0.03593401029437712,
        "offRank": 4,
        "defRank": 20
      },
      {
        "abbr": "CIN",
        "off": 0.07354906157816428,
        "def": -0.01711537904141324,
        "offRank": 10,
        "defRank": 10
      },
      {
        "abbr": "CLE",
        "off": -0.05394992178213688,
        "def": -0.01676370105071459,
        "offRank": 24,
        "defRank": 11
      },
      {
        "abbr": "PIT",
        "off": -0.032695776090148565,
        "def": 0.005594821042071364,
        "offRank": 23,
        "defRank": 16
      },
      {
        "abbr": "HOU",
        "off": 0.004814805094745066,
        "def": -0.03423059749901681,
        "offRank": 14,
        "defRank": 8
      },
      {
        "abbr": "IND",
        "off": -0.022035739410060394,
        "def": 0.08613420063404546,
        "offRank": 22,
        "defRank": 26
      },
      {
        "abbr": "JAX",
        "off": 0.13736145588872323,
        "def": -0.07488253380081634,
        "offRank": 5,
        "defRank": 3
      },
      {
        "abbr": "TEN",
        "off": -0.1017122163085061,
        "def": 0.05551490694587673,
        "offRank": 31,
        "defRank": 25
      },
      {
        "abbr": "DEN",
        "off": -0.05649868832086515,
        "def": 0.0021514234925081475,
        "offRank": 25,
        "defRank": 15
      },
      {
        "abbr": "KC",
        "off": 0.13706600153871573,
        "def": -0.036533885532871194,
        "offRank": 6,
        "defRank": 7
      },
      {
        "abbr": "LV",
        "off": 0.022679528272268143,
        "def": 0.05305467691716887,
        "offRank": 13,
        "defRank": 23
      },
      {
        "abbr": "LAC",
        "off": -0.14067157961242377,
        "def": -0.02850491715909821,
        "offRank": 32,
        "defRank": 9
      },
      {
        "abbr": "DAL",
        "off": 0.12393545635862388,
        "def": 0.16392780098569856,
        "offRank": 7,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.01738725374196354,
        "def": 0.024940262700574433,
        "offRank": 20,
        "defRank": 18
      },
      {
        "abbr": "PHI",
        "off": -0.07265829452293658,
        "def": 0.05487218922014653,
        "offRank": 29,
        "defRank": 24
      },
      {
        "abbr": "WSH",
        "off": -0.0016486492529451246,
        "def": 0.04842541560341843,
        "offRank": 15,
        "defRank": 22
      },
      {
        "abbr": "CHI",
        "off": 0.02889277396335054,
        "def": 0.033365033137005874,
        "offRank": 12,
        "defRank": 19
      },
      {
        "abbr": "DET",
        "off": 0.1806096884160311,
        "def": 0.1259258390648379,
        "offRank": 3,
        "defRank": 30
      },
      {
        "abbr": "GB",
        "off": -0.01787668032678007,
        "def": -0.002606701450344038,
        "offRank": 21,
        "defRank": 13
      },
      {
        "abbr": "MIN",
        "off": -0.05883164455580263,
        "def": -0.163010241084722,
        "offRank": 27,
        "defRank": 1
      },
      {
        "abbr": "ATL",
        "off": -0.01398430160274443,
        "def": 0.0018036290661725273,
        "offRank": 18,
        "defRank": 14
      },
      {
        "abbr": "CAR",
        "off": 0.09787674670988344,
        "def": 0.04586200276895018,
        "offRank": 8,
        "defRank": 21
      },
      {
        "abbr": "NO",
        "off": -0.010294367492299117,
        "def": 0.1251519257389074,
        "offRank": 16,
        "defRank": 29
      },
      {
        "abbr": "TB",
        "off": -0.06339400674180913,
        "def": -0.049138212729248475,
        "offRank": 28,
        "defRank": 5
      },
      {
        "abbr": "ARI",
        "off": -0.013597785341559704,
        "def": 0.12760555814601118,
        "offRank": 17,
        "defRank": 31
      },
      {
        "abbr": "LAR",
        "off": 0.07744716213643116,
        "def": -0.008745705391461278,
        "offRank": 9,
        "defRank": 12
      },
      {
        "abbr": "SF",
        "off": 0.1867185218249787,
        "def": -0.0372486299275512,
        "offRank": 2,
        "defRank": 6
      },
      {
        "abbr": "SEA",
        "off": -0.05874546299961728,
        "def": -0.10196279609643188,
        "offRank": 26,
        "defRank": 2
      }
    ],
    "6": [
      {
        "abbr": "BUF",
        "off": 0.18690974887612,
        "def": 0.11814479526667362,
        "offRank": 2,
        "defRank": 30
      },
      {
        "abbr": "MIA",
        "off": -0.07767414446431305,
        "def": 0.09309552199363988,
        "offRank": 28,
        "defRank": 28
      },
      {
        "abbr": "NE",
        "off": 0.04999515719949825,
        "def": 0.00466173458352319,
        "offRank": 11,
        "defRank": 18
      },
      {
        "abbr": "NYJ",
        "off": -0.02103657459105722,
        "def": -0.03042790699436467,
        "offRank": 19,
        "defRank": 7
      },
      {
        "abbr": "BAL",
        "off": 0.1181899990322049,
        "def": 0.015202813288099335,
        "offRank": 6,
        "defRank": 20
      },
      {
        "abbr": "CIN",
        "off": 0.07354906157816428,
        "def": -0.01711537904141324,
        "offRank": 9,
        "defRank": 11
      },
      {
        "abbr": "CLE",
        "off": -0.06127100867007732,
        "def": -0.029330857462271265,
        "offRank": 26,
        "defRank": 8
      },
      {
        "abbr": "PIT",
        "off": -0.05237071806116258,
        "def": -0.04744946203008033,
        "offRank": 23,
        "defRank": 5
      },
      {
        "abbr": "HOU",
        "off": 0.03684496775995763,
        "def": 0.0037154069941786505,
        "offRank": 12,
        "defRank": 17
      },
      {
        "abbr": "IND",
        "off": -0.03301829773211159,
        "def": 0.0604082070221141,
        "offRank": 21,
        "defRank": 24
      },
      {
        "abbr": "JAX",
        "off": 0.14336185475101276,
        "def": -0.02778119888854735,
        "offRank": 4,
        "defRank": 9
      },
      {
        "abbr": "TEN",
        "off": -0.10291652490096596,
        "def": 0.029625905648733762,
        "offRank": 30,
        "defRank": 22
      },
      {
        "abbr": "DEN",
        "off": -0.0634928681694259,
        "def": -0.011531601193930903,
        "offRank": 27,
        "defRank": 14
      },
      {
        "abbr": "KC",
        "off": 0.1238707877558733,
        "def": -0.07335799389675292,
        "offRank": 5,
        "defRank": 3
      },
      {
        "abbr": "LV",
        "off": 0.036369769005846535,
        "def": 0.07047152783606818,
        "offRank": 13,
        "defRank": 25
      },
      {
        "abbr": "LAC",
        "off": -0.15573257858988016,
        "def": -0.013225724491755127,
        "offRank": 32,
        "defRank": 12
      },
      {
        "abbr": "DAL",
        "off": 0.08173552063483046,
        "def": 0.13807565198499208,
        "offRank": 8,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.027975583410436048,
        "def": 0.020616319968719172,
        "offRank": 20,
        "defRank": 21
      },
      {
        "abbr": "PHI",
        "off": -0.08188702515437761,
        "def": 0.05232846468365306,
        "offRank": 29,
        "defRank": 23
      },
      {
        "abbr": "WSH",
        "off": -0.0020799914735797243,
        "def": 0.07944052971501725,
        "offRank": 15,
        "defRank": 26
      },
      {
        "abbr": "CHI",
        "off": 0.02282442479581137,
        "def": -0.0024314514775925227,
        "offRank": 14,
        "defRank": 15
      },
      {
        "abbr": "DET",
        "off": 0.1806096884160311,
        "def": 0.1259258390648379,
        "offRank": 3,
        "defRank": 31
      },
      {
        "abbr": "GB",
        "off": -0.010572119586970227,
        "def": -0.02035648593477535,
        "offRank": 17,
        "defRank": 10
      },
      {
        "abbr": "MIN",
        "off": -0.05883164455580263,
        "def": -0.163010241084722,
        "offRank": 24,
        "defRank": 1
      },
      {
        "abbr": "ATL",
        "off": -0.0373432596470967,
        "def": -0.000024498334168574412,
        "offRank": 22,
        "defRank": 16
      },
      {
        "abbr": "CAR",
        "off": 0.08542604821053357,
        "def": 0.014552023920425839,
        "offRank": 7,
        "defRank": 19
      },
      {
        "abbr": "NO",
        "off": -0.00804776849100773,
        "def": 0.08876133512432857,
        "offRank": 16,
        "defRank": 27
      },
      {
        "abbr": "TB",
        "off": -0.10307410791994384,
        "def": -0.06641965186155889,
        "offRank": 31,
        "defRank": 4
      },
      {
        "abbr": "ARI",
        "off": -0.015910840781405092,
        "def": 0.09917921237378827,
        "offRank": 18,
        "defRank": 29
      },
      {
        "abbr": "LAR",
        "off": 0.06021501915903325,
        "def": -0.012246725978332857,
        "offRank": 10,
        "defRank": 13
      },
      {
        "abbr": "SF",
        "off": 0.19690905887642726,
        "def": -0.032108804917991736,
        "offRank": 1,
        "defRank": 6
      },
      {
        "abbr": "SEA",
        "off": -0.06075487764406964,
        "def": -0.10152534987974653,
        "offRank": 25,
        "defRank": 2
      }
    ],
    "7": [
      {
        "abbr": "BUF",
        "off": 0.18690974887612,
        "def": 0.11814479526667362,
        "offRank": 1,
        "defRank": 32
      },
      {
        "abbr": "MIA",
        "off": -0.01796762377462054,
        "def": 0.11137044702888284,
        "offRank": 20,
        "defRank": 29
      },
      {
        "abbr": "NE",
        "off": 0.06444473421079781,
        "def": 0.026252946425245317,
        "offRank": 10,
        "defRank": 18
      },
      {
        "abbr": "NYJ",
        "off": 0.01047154953601236,
        "def": 0.007470309142714837,
        "offRank": 15,
        "defRank": 14
      },
      {
        "abbr": "BAL",
        "off": 0.09180820211513886,
        "def": 0.05069949520730134,
        "offRank": 8,
        "defRank": 22
      },
      {
        "abbr": "CIN",
        "off": 0.10601037535372679,
        "def": -0.02471776041228114,
        "offRank": 6,
        "defRank": 8
      },
      {
        "abbr": "CLE",
        "off": -0.02175352678349776,
        "def": -0.019420746683866286,
        "offRank": 21,
        "defRank": 12
      },
      {
        "abbr": "PIT",
        "off": -0.03640781372559369,
        "def": -0.03325792174172546,
        "offRank": 27,
        "defRank": 5
      },
      {
        "abbr": "HOU",
        "off": 0.03111659518317993,
        "def": 0.03567037518388548,
        "offRank": 13,
        "defRank": 19
      },
      {
        "abbr": "IND",
        "off": -0.03547111556758346,
        "def": 0.038211696639075025,
        "offRank": 26,
        "defRank": 20
      },
      {
        "abbr": "JAX",
        "off": 0.14336185475101276,
        "def": -0.02778119888854735,
        "offRank": 3,
        "defRank": 6
      },
      {
        "abbr": "TEN",
        "off": -0.07944529901622646,
        "def": 0.051475243293950444,
        "offRank": 31,
        "defRank": 23
      },
      {
        "abbr": "DEN",
        "off": -0.031823898567519285,
        "def": -0.024140492036916514,
        "offRank": 24,
        "defRank": 9
      },
      {
        "abbr": "KC",
        "off": 0.09265614378373473,
        "def": -0.041487309000830745,
        "offRank": 7,
        "defRank": 4
      },
      {
        "abbr": "LV",
        "off": 0.016596747242158275,
        "def": 0.08614267575354426,
        "offRank": 14,
        "defRank": 27
      },
      {
        "abbr": "LAC",
        "off": -0.15573257858988016,
        "def": -0.013225724491755127,
        "offRank": 32,
        "defRank": 13
      },
      {
        "abbr": "DAL",
        "off": 0.11140969819581877,
        "def": 0.11610769906168857,
        "offRank": 5,
        "defRank": 31
      },
      {
        "abbr": "NYG",
        "off": 0.007195690086648827,
        "def": 0.016870255063960886,
        "offRank": 16,
        "defRank": 16
      },
      {
        "abbr": "PHI",
        "off": -0.07247686026733433,
        "def": 0.08420832973923509,
        "offRank": 30,
        "defRank": 25
      },
      {
        "abbr": "WSH",
        "off": -0.0020799914735797243,
        "def": 0.07944052971501725,
        "offRank": 18,
        "defRank": 24
      },
      {
        "abbr": "CHI",
        "off": 0.03798721574880128,
        "def": 0.023601975839550163,
        "offRank": 12,
        "defRank": 17
      },
      {
        "abbr": "DET",
        "off": 0.14258880803072393,
        "def": 0.1119501704936097,
        "offRank": 4,
        "defRank": 30
      },
      {
        "abbr": "GB",
        "off": -0.00309338484116118,
        "def": -0.023957509363181917,
        "offRank": 19,
        "defRank": 10
      },
      {
        "abbr": "MIN",
        "off": -0.0659913720284226,
        "def": -0.14398103407285381,
        "offRank": 29,
        "defRank": 1
      },
      {
        "abbr": "ATL",
        "off": -0.02355002266727571,
        "def": 0.011421609409323144,
        "offRank": 22,
        "defRank": 15
      },
      {
        "abbr": "CAR",
        "off": 0.04677895785931788,
        "def": 0.042398674458174065,
        "offRank": 11,
        "defRank": 21
      },
      {
        "abbr": "NO",
        "off": 0.0001442288812628695,
        "def": 0.08487290822245168,
        "offRank": 17,
        "defRank": 26
      },
      {
        "abbr": "TB",
        "off": -0.06070398306767635,
        "def": -0.08457282047510602,
        "offRank": 28,
        "defRank": 3
      },
      {
        "abbr": "ARI",
        "off": -0.027948891781877344,
        "def": 0.10796592000670056,
        "offRank": 23,
        "defRank": 28
      },
      {
        "abbr": "LAR",
        "off": 0.07591470395211934,
        "def": -0.025849374033365666,
        "offRank": 9,
        "defRank": 7
      },
      {
        "abbr": "SF",
        "off": 0.17880219858990176,
        "def": -0.019733917791871055,
        "offRank": 2,
        "defRank": 11
      },
      {
        "abbr": "SEA",
        "off": -0.03480725136138594,
        "def": -0.10138067795620302,
        "offRank": 25,
        "defRank": 2
      }
    ],
    "8": [
      {
        "abbr": "BUF",
        "off": 0.16434298705030598,
        "def": 0.060424197315026525,
        "offRank": 2,
        "defRank": 24
      },
      {
        "abbr": "MIA",
        "off": -0.021545060602928684,
        "def": 0.11582806889186913,
        "offRank": 23,
        "defRank": 31
      },
      {
        "abbr": "NE",
        "off": 0.07366194572870664,
        "def": 0.017851112991323557,
        "offRank": 8,
        "defRank": 17
      },
      {
        "abbr": "NYJ",
        "off": 0.03414393634343795,
        "def": 0.029935461722856258,
        "offRank": 13,
        "defRank": 18
      },
      {
        "abbr": "BAL",
        "off": 0.03843016421391032,
        "def": 0.05214240257119276,
        "offRank": 11,
        "defRank": 21
      },
      {
        "abbr": "CIN",
        "off": 0.1138635793791028,
        "def": 0.0029369802602066592,
        "offRank": 5,
        "defRank": 15
      },
      {
        "abbr": "CLE",
        "off": -0.043696577641775286,
        "def": -0.002782382244411451,
        "offRank": 24,
        "defRank": 13
      },
      {
        "abbr": "PIT",
        "off": -0.017867386282697097,
        "def": -0.053154846084569364,
        "offRank": 22,
        "defRank": 6
      },
      {
        "abbr": "HOU",
        "off": 0.03111659518317993,
        "def": 0.03567037518388548,
        "offRank": 14,
        "defRank": 19
      },
      {
        "abbr": "IND",
        "off": -0.07778310382934568,
        "def": 0.0550478936396939,
        "offRank": 30,
        "defRank": 23
      },
      {
        "abbr": "JAX",
        "off": 0.14897640825894076,
        "def": -0.08105826732601026,
        "offRank": 3,
        "defRank": 3
      },
      {
        "abbr": "TEN",
        "off": -0.04441369954977185,
        "def": 0.06508033045376051,
        "offRank": 25,
        "defRank": 25
      },
      {
        "abbr": "DEN",
        "off": -0.012536300207257187,
        "def": -0.0029728176517035882,
        "offRank": 21,
        "defRank": 12
      },
      {
        "abbr": "KC",
        "off": 0.1015064774023826,
        "def": -0.02044178724389751,
        "offRank": 6,
        "defRank": 8
      },
      {
        "abbr": "LV",
        "off": 0.03753261851234263,
        "def": 0.09870916784975546,
        "offRank": 12,
        "defRank": 30
      },
      {
        "abbr": "LAC",
        "off": -0.18182989156657997,
        "def": -0.011733851271769572,
        "offRank": 32,
        "defRank": 10
      },
      {
        "abbr": "DAL",
        "off": 0.09000691942710065,
        "def": 0.11684786364139466,
        "offRank": 7,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": 0.007195690086648827,
        "def": 0.016870255063960886,
        "offRank": 18,
        "defRank": 16
      },
      {
        "abbr": "PHI",
        "off": -0.08638304469530729,
        "def": 0.08502806039323334,
        "offRank": 31,
        "defRank": 27
      },
      {
        "abbr": "WSH",
        "off": 0.010172326406694954,
        "def": 0.0426601097324034,
        "offRank": 17,
        "defRank": 20
      },
      {
        "abbr": "CHI",
        "off": 0.0536526438857226,
        "def": 0.0010306490913863761,
        "offRank": 10,
        "defRank": 14
      },
      {
        "abbr": "DET",
        "off": 0.11706228481952487,
        "def": 0.09425928731806471,
        "offRank": 4,
        "defRank": 29
      },
      {
        "abbr": "GB",
        "off": 0.014284780370508569,
        "def": -0.037476900257656875,
        "offRank": 16,
        "defRank": 7
      },
      {
        "abbr": "MIN",
        "off": -0.06496495603469742,
        "def": -0.12608668825147157,
        "offRank": 27,
        "defRank": 1
      },
      {
        "abbr": "ATL",
        "off": -0.06857786555402588,
        "def": -0.00850588974684164,
        "offRank": 28,
        "defRank": 11
      },
      {
        "abbr": "CAR",
        "off": 0.020934574021369428,
        "def": 0.0543723995345097,
        "offRank": 15,
        "defRank": 22
      },
      {
        "abbr": "NO",
        "off": 0.0001442288812628695,
        "def": 0.08487290822245168,
        "offRank": 19,
        "defRank": 26
      },
      {
        "abbr": "TB",
        "off": -0.07304118162470709,
        "def": -0.12353628238827118,
        "offRank": 29,
        "defRank": 2
      },
      {
        "abbr": "ARI",
        "off": -0.007669721866920386,
        "def": 0.08511490639827411,
        "offRank": 20,
        "defRank": 28
      },
      {
        "abbr": "LAR",
        "off": 0.06815628775688357,
        "def": -0.06379663517281439,
        "offRank": 9,
        "defRank": 4
      },
      {
        "abbr": "SF",
        "off": 0.17880219858990176,
        "def": -0.019733917791871055,
        "offRank": 1,
        "defRank": 9
      },
      {
        "abbr": "SEA",
        "off": -0.04634183230240335,
        "def": -0.06171322620344642,
        "offRank": 26,
        "defRank": 5
      }
    ],
    "9": [
      {
        "abbr": "BUF",
        "off": 0.13614252713313496,
        "def": 0.006196133444841759,
        "offRank": 3,
        "defRank": 13
      },
      {
        "abbr": "MIA",
        "off": -0.03828380337836732,
        "def": 0.09518795419652729,
        "offRank": 24,
        "defRank": 31
      },
      {
        "abbr": "NE",
        "off": 0.0637057955567503,
        "def": 0.04526009800937953,
        "offRank": 9,
        "defRank": 21
      },
      {
        "abbr": "NYJ",
        "off": -0.0012658053312242633,
        "def": 0.042229882035135925,
        "offRank": 17,
        "defRank": 19
      },
      {
        "abbr": "BAL",
        "off": 0.007572188633681344,
        "def": 0.05612273912903871,
        "offRank": 15,
        "defRank": 23
      },
      {
        "abbr": "CIN",
        "off": 0.12989120959494657,
        "def": 0.013384956270959283,
        "offRank": 4,
        "defRank": 16
      },
      {
        "abbr": "CLE",
        "off": -0.04591948073878001,
        "def": 0.0019336321291940693,
        "offRank": 26,
        "defRank": 12
      },
      {
        "abbr": "PIT",
        "off": -0.017867386282697097,
        "def": -0.053154846084569364,
        "offRank": 21,
        "defRank": 6
      },
      {
        "abbr": "HOU",
        "off": 0.05711575391952886,
        "def": 0.010726179155680908,
        "offRank": 10,
        "defRank": 15
      },
      {
        "abbr": "IND",
        "off": -0.08648798409946848,
        "def": 0.06947820832169148,
        "offRank": 29,
        "defRank": 28
      },
      {
        "abbr": "JAX",
        "off": 0.14177893796679972,
        "def": -0.10186353463471673,
        "offRank": 2,
        "defRank": 3
      },
      {
        "abbr": "TEN",
        "off": -0.04441369954977185,
        "def": 0.06508033045376051,
        "offRank": 25,
        "defRank": 24
      },
      {
        "abbr": "DEN",
        "off": -0.006425822142689031,
        "def": 0.00836800333845393,
        "offRank": 20,
        "defRank": 14
      },
      {
        "abbr": "KC",
        "off": 0.10625136495356638,
        "def": -0.050307986991763726,
        "offRank": 5,
        "defRank": 7
      },
      {
        "abbr": "LV",
        "off": 0.02992774505581873,
        "def": 0.10566003378538555,
        "offRank": 14,
        "defRank": 32
      },
      {
        "abbr": "LAC",
        "off": -0.17979117436883116,
        "def": 0.02053861218070232,
        "offRank": 32,
        "defRank": 18
      },
      {
        "abbr": "DAL",
        "off": 0.09886450816700064,
        "def": 0.08854223386344073,
        "offRank": 6,
        "defRank": 30
      },
      {
        "abbr": "NYG",
        "off": -0.002253647316332138,
        "def": -0.017163391863505087,
        "offRank": 18,
        "defRank": 11
      },
      {
        "abbr": "PHI",
        "off": -0.10518084990567046,
        "def": 0.068988223276441,
        "offRank": 30,
        "defRank": 26
      },
      {
        "abbr": "WSH",
        "off": -0.003685727042675208,
        "def": 0.04320983987012987,
        "offRank": 19,
        "defRank": 20
      },
      {
        "abbr": "CHI",
        "off": 0.03517785955936087,
        "def": -0.0231944315462488,
        "offRank": 12,
        "defRank": 9
      },
      {
        "abbr": "DET",
        "off": 0.09821470530392044,
        "def": 0.0690278360322042,
        "offRank": 7,
        "defRank": 27
      },
      {
        "abbr": "GB",
        "off": 0.040479140654295524,
        "def": -0.03573970943361089,
        "offRank": 11,
        "defRank": 8
      },
      {
        "abbr": "MIN",
        "off": -0.11313101219325818,
        "def": -0.10912905273007568,
        "offRank": 31,
        "defRank": 2
      },
      {
        "abbr": "ATL",
        "off": -0.051290594836361426,
        "def": 0.016613129817031856,
        "offRank": 27,
        "defRank": 17
      },
      {
        "abbr": "CAR",
        "off": 0.03149877704420198,
        "def": 0.052082000771163296,
        "offRank": 13,
        "defRank": 22
      },
      {
        "abbr": "NO",
        "off": 0.004799533974351782,
        "def": 0.0657885014368509,
        "offRank": 16,
        "defRank": 25
      },
      {
        "abbr": "TB",
        "off": -0.08490607121418658,
        "def": -0.12532338024367834,
        "offRank": 28,
        "defRank": 1
      },
      {
        "abbr": "ARI",
        "off": -0.020158351114648507,
        "def": 0.08386100877373406,
        "offRank": 22,
        "defRank": 29
      },
      {
        "abbr": "LAR",
        "off": 0.06551988995957272,
        "def": -0.06871555675430152,
        "offRank": 8,
        "defRank": 5
      },
      {
        "abbr": "SF",
        "off": 0.17536305186692777,
        "def": -0.022815634460571485,
        "offRank": 1,
        "defRank": 10
      },
      {
        "abbr": "SEA",
        "off": -0.03284946179694455,
        "def": -0.07095197110887329,
        "offRank": 23,
        "defRank": 4
      }
    ],
    "10": [
      {
        "abbr": "BUF",
        "off": 0.14902223417431584,
        "def": -0.0004792711745632366,
        "offRank": 4,
        "defRank": 12
      },
      {
        "abbr": "MIA",
        "off": -0.05912200812160763,
        "def": 0.060717975261339485,
        "offRank": 26,
        "defRank": 25
      },
      {
        "abbr": "NE",
        "off": 0.03655137162902531,
        "def": 0.06857780057625534,
        "offRank": 10,
        "defRank": 27
      },
      {
        "abbr": "NYJ",
        "off": -0.0069441351419358135,
        "def": 0.06216576478363747,
        "offRank": 19,
        "defRank": 26
      },
      {
        "abbr": "BAL",
        "off": 0.007457087214854646,
        "def": 0.051895503954906066,
        "offRank": 16,
        "defRank": 23
      },
      {
        "abbr": "CIN",
        "off": 0.15482683975582626,
        "def": 0.015246456880976107,
        "offRank": 2,
        "defRank": 16
      },
      {
        "abbr": "CLE",
        "off": -0.04489187005691851,
        "def": -0.00417868054370952,
        "offRank": 24,
        "defRank": 11
      },
      {
        "abbr": "PIT",
        "off": -0.012842083934834641,
        "def": -0.00569665901485024,
        "offRank": 20,
        "defRank": 10
      },
      {
        "abbr": "HOU",
        "off": 0.043946791454351486,
        "def": 0.005299737570729751,
        "offRank": 9,
        "defRank": 13
      },
      {
        "abbr": "IND",
        "off": -0.09881843836740867,
        "def": 0.04081710608558583,
        "offRank": 30,
        "defRank": 21
      },
      {
        "abbr": "JAX",
        "off": 0.15069195786613693,
        "def": -0.0943527186172121,
        "offRank": 3,
        "defRank": 4
      },
      {
        "abbr": "TEN",
        "off": -0.04315439687190584,
        "def": 0.08252307210371898,
        "offRank": 23,
        "defRank": 29
      },
      {
        "abbr": "DEN",
        "off": -0.006425822142689031,
        "def": 0.00836800333845393,
        "offRank": 18,
        "defRank": 15
      },
      {
        "abbr": "KC",
        "off": 0.11736019982299316,
        "def": -0.06778972797688684,
        "offRank": 5,
        "defRank": 6
      },
      {
        "abbr": "LV",
        "off": 0.011149200035144852,
        "def": 0.10646363633044124,
        "offRank": 15,
        "defRank": 31
      },
      {
        "abbr": "LAC",
        "off": -0.16094356508270544,
        "def": 0.018869804872967643,
        "offRank": 32,
        "defRank": 17
      },
      {
        "abbr": "DAL",
        "off": 0.10879358486062624,
        "def": 0.12711182120236678,
        "offRank": 7,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": 0.01119249823787485,
        "def": -0.010338635380775101,
        "offRank": 14,
        "defRank": 9
      },
      {
        "abbr": "PHI",
        "off": -0.10518084990567046,
        "def": 0.068988223276441,
        "offRank": 31,
        "defRank": 28
      },
      {
        "abbr": "WSH",
        "off": 0.001346736163361915,
        "def": 0.051495016374128864,
        "offRank": 17,
        "defRank": 22
      },
      {
        "abbr": "CHI",
        "off": 0.03517785955936087,
        "def": -0.0231944315462488,
        "offRank": 11,
        "defRank": 8
      },
      {
        "abbr": "DET",
        "off": 0.11568717951382858,
        "def": 0.03940123846484176,
        "offRank": 6,
        "defRank": 20
      },
      {
        "abbr": "GB",
        "off": 0.021188431988597146,
        "def": -0.025718177765251708,
        "offRank": 13,
        "defRank": 7
      },
      {
        "abbr": "MIN",
        "off": -0.09079798557913614,
        "def": -0.11801843865947105,
        "offRank": 29,
        "defRank": 2
      },
      {
        "abbr": "ATL",
        "off": -0.06796820352188751,
        "def": 0.03522817656573676,
        "offRank": 27,
        "defRank": 19
      },
      {
        "abbr": "CAR",
        "off": 0.022204606848196428,
        "def": 0.022540491791509784,
        "offRank": 12,
        "defRank": 18
      },
      {
        "abbr": "NO",
        "off": -0.019818484509388945,
        "def": 0.05263158196740203,
        "offRank": 21,
        "defRank": 24
      },
      {
        "abbr": "TB",
        "off": -0.08490607121418658,
        "def": -0.12532338024367834,
        "offRank": 28,
        "defRank": 1
      },
      {
        "abbr": "ARI",
        "off": -0.04754356943937676,
        "def": 0.09788065080273367,
        "offRank": 25,
        "defRank": 30
      },
      {
        "abbr": "LAR",
        "off": 0.08002997839967434,
        "def": -0.09632553002998827,
        "offRank": 8,
        "defRank": 3
      },
      {
        "abbr": "SF",
        "off": 0.21127536294206337,
        "def": 0.0054545587776121205,
        "offRank": 1,
        "defRank": 14
      },
      {
        "abbr": "SEA",
        "off": -0.019994836203383104,
        "def": -0.08143460611891765,
        "offRank": 22,
        "defRank": 5
      }
    ],
    "11": [
      {
        "abbr": "BUF",
        "off": 0.13506278773167973,
        "def": -0.02499587481864293,
        "offRank": 4,
        "defRank": 9
      },
      {
        "abbr": "MIA",
        "off": -0.08104177817779967,
        "def": 0.05687749022189407,
        "offRank": 28,
        "defRank": 26
      },
      {
        "abbr": "NE",
        "off": 0.03655137162902531,
        "def": 0.06857780057625534,
        "offRank": 10,
        "defRank": 27
      },
      {
        "abbr": "NYJ",
        "off": 0.01583997339971144,
        "def": 0.06914897360960276,
        "offRank": 15,
        "defRank": 28
      },
      {
        "abbr": "BAL",
        "off": 0.016870026397104637,
        "def": 0.050318164826514765,
        "offRank": 14,
        "defRank": 24
      },
      {
        "abbr": "CIN",
        "off": 0.14425562251440804,
        "def": 0.02023007512244817,
        "offRank": 2,
        "defRank": 16
      },
      {
        "abbr": "CLE",
        "off": -0.04489187005691851,
        "def": -0.00417868054370952,
        "offRank": 24,
        "defRank": 13
      },
      {
        "abbr": "PIT",
        "off": -0.02617788640935719,
        "def": -0.01755983885788305,
        "offRank": 21,
        "defRank": 12
      },
      {
        "abbr": "HOU",
        "off": 0.0415208427865695,
        "def": -0.019862655952025684,
        "offRank": 9,
        "defRank": 11
      },
      {
        "abbr": "IND",
        "off": -0.11432534777101533,
        "def": 0.03882366020006795,
        "offRank": 31,
        "defRank": 20
      },
      {
        "abbr": "JAX",
        "off": 0.12325650394284425,
        "def": -0.10183266339211655,
        "offRank": 7,
        "defRank": 1
      },
      {
        "abbr": "TEN",
        "off": -0.033168674523669575,
        "def": 0.11754310408944772,
        "offRank": 23,
        "defRank": 31
      },
      {
        "abbr": "DEN",
        "off": 0.0015708235969765347,
        "def": 0.005460867535454612,
        "offRank": 18,
        "defRank": 15
      },
      {
        "abbr": "KC",
        "off": 0.12919814979267022,
        "def": -0.07345658854707288,
        "offRank": 5,
        "defRank": 6
      },
      {
        "abbr": "LV",
        "off": 0.008015847492937728,
        "def": 0.10176227509326917,
        "offRank": 16,
        "defRank": 29
      },
      {
        "abbr": "LAC",
        "off": -0.13294433558618488,
        "def": 0.04024808253536005,
        "offRank": 32,
        "defRank": 21
      },
      {
        "abbr": "DAL",
        "off": 0.13840161644069676,
        "def": 0.1206519871780985,
        "offRank": 3,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.006440455708370158,
        "def": -0.020090291877352024,
        "offRank": 19,
        "defRank": 10
      },
      {
        "abbr": "PHI",
        "off": -0.10901288297444195,
        "def": 0.048261203352715665,
        "offRank": 30,
        "defRank": 23
      },
      {
        "abbr": "WSH",
        "off": 0.0076290209498345255,
        "def": 0.05042159044636922,
        "offRank": 17,
        "defRank": 25
      },
      {
        "abbr": "CHI",
        "off": 0.021766232660311375,
        "def": -0.031903913208521505,
        "offRank": 12,
        "defRank": 7
      },
      {
        "abbr": "DET",
        "off": 0.12916315947086013,
        "def": 0.04166885811487362,
        "offRank": 6,
        "defRank": 22
      },
      {
        "abbr": "GB",
        "off": 0.021188431988597146,
        "def": -0.025718177765251708,
        "offRank": 13,
        "defRank": 8
      },
      {
        "abbr": "MIN",
        "off": -0.08594816638029223,
        "def": -0.0774023002323649,
        "offRank": 29,
        "defRank": 5
      },
      {
        "abbr": "ATL",
        "off": -0.06796820352188751,
        "def": 0.03522817656573676,
        "offRank": 26,
        "defRank": 18
      },
      {
        "abbr": "CAR",
        "off": 0.02363529979111631,
        "def": 0.030667161936407693,
        "offRank": 11,
        "defRank": 17
      },
      {
        "abbr": "NO",
        "off": -0.02717064887083211,
        "def": 0.03643578634384276,
        "offRank": 22,
        "defRank": 19
      },
      {
        "abbr": "TB",
        "off": -0.06984479619294272,
        "def": -0.08605428052821519,
        "offRank": 27,
        "defRank": 3
      },
      {
        "abbr": "ARI",
        "off": -0.054280683177339605,
        "def": 0.11091188958380525,
        "offRank": 25,
        "defRank": 30
      },
      {
        "abbr": "LAR",
        "off": 0.08002997839967434,
        "def": -0.09632553002998827,
        "offRank": 8,
        "defRank": 2
      },
      {
        "abbr": "SF",
        "off": 0.22070419762633148,
        "def": -0.0001483196058815424,
        "offRank": 1,
        "defRank": 14
      },
      {
        "abbr": "SEA",
        "off": -0.019994836203383104,
        "def": -0.08143460611891765,
        "offRank": 20,
        "defRank": 4
      }
    ],
    "12": [
      {
        "abbr": "BUF",
        "off": 0.11116502706249076,
        "def": -0.02495642245178976,
        "offRank": 7,
        "defRank": 8
      },
      {
        "abbr": "MIA",
        "off": -0.09772331022228564,
        "def": 0.051198054954892214,
        "offRank": 30,
        "defRank": 26
      },
      {
        "abbr": "NE",
        "off": 0.04502694802935493,
        "def": 0.03440024776950351,
        "offRank": 10,
        "defRank": 21
      },
      {
        "abbr": "NYJ",
        "off": 0.013580881685416815,
        "def": 0.04248159496303418,
        "offRank": 15,
        "defRank": 22
      },
      {
        "abbr": "BAL",
        "off": 0.019135671891331165,
        "def": 0.04781711176236262,
        "offRank": 13,
        "defRank": 24
      },
      {
        "abbr": "CIN",
        "off": 0.13252263610221798,
        "def": 0.006144729372191573,
        "offRank": 3,
        "defRank": 16
      },
      {
        "abbr": "CLE",
        "off": -0.037901074099059566,
        "def": -0.01031580095637945,
        "offRank": 24,
        "defRank": 13
      },
      {
        "abbr": "PIT",
        "off": -0.0355441999786985,
        "def": -0.05074521167978336,
        "offRank": 22,
        "defRank": 7
      },
      {
        "abbr": "HOU",
        "off": 0.03973294759289381,
        "def": -0.01403428513175299,
        "offRank": 12,
        "defRank": 11
      },
      {
        "abbr": "IND",
        "off": -0.10289479204808719,
        "def": 0.042856811330871304,
        "offRank": 31,
        "defRank": 23
      },
      {
        "abbr": "JAX",
        "off": 0.12750281923114248,
        "def": -0.09370373716585582,
        "offRank": 5,
        "defRank": 2
      },
      {
        "abbr": "TEN",
        "off": -0.03196842532179002,
        "def": 0.12192288880195352,
        "offRank": 20,
        "defRank": 32
      },
      {
        "abbr": "DEN",
        "off": -0.0334177548118308,
        "def": -0.005304159466540397,
        "offRank": 21,
        "defRank": 15
      },
      {
        "abbr": "KC",
        "off": 0.11782403211039602,
        "def": -0.07804244152900221,
        "offRank": 6,
        "defRank": 3
      },
      {
        "abbr": "LV",
        "off": 0.0015027283736290546,
        "def": 0.09602702647118017,
        "offRank": 16,
        "defRank": 30
      },
      {
        "abbr": "LAC",
        "off": -0.14630126005190652,
        "def": 0.04830654553407268,
        "offRank": 32,
        "defRank": 25
      },
      {
        "abbr": "DAL",
        "off": 0.14159410864039274,
        "def": 0.11966031515607906,
        "offRank": 2,
        "defRank": 31
      },
      {
        "abbr": "NYG",
        "off": 0.0009952616066723917,
        "def": -0.016244881208231678,
        "offRank": 17,
        "defRank": 10
      },
      {
        "abbr": "PHI",
        "off": -0.09180107782821913,
        "def": 0.060067913748295905,
        "offRank": 29,
        "defRank": 27
      },
      {
        "abbr": "WSH",
        "off": -0.0010114970987455526,
        "def": 0.027861534201655467,
        "offRank": 18,
        "defRank": 17
      },
      {
        "abbr": "CHI",
        "off": 0.04354737393644215,
        "def": -0.012414030924034905,
        "offRank": 11,
        "defRank": 12
      },
      {
        "abbr": "DET",
        "off": 0.12981758052075953,
        "def": 0.06347785940503696,
        "offRank": 4,
        "defRank": 28
      },
      {
        "abbr": "GB",
        "off": 0.014662443268126827,
        "def": -0.022833185068003834,
        "offRank": 14,
        "defRank": 9
      },
      {
        "abbr": "MIN",
        "off": -0.0767503346838413,
        "def": -0.07616546827730206,
        "offRank": 28,
        "defRank": 5
      },
      {
        "abbr": "ATL",
        "off": -0.06764738599602983,
        "def": 0.03360337536135484,
        "offRank": 27,
        "defRank": 19
      },
      {
        "abbr": "CAR",
        "off": 0.04585521992443381,
        "def": 0.03128032211566062,
        "offRank": 9,
        "defRank": 18
      },
      {
        "abbr": "NO",
        "off": -0.03596157076905079,
        "def": 0.03368303308164478,
        "offRank": 23,
        "defRank": 20
      },
      {
        "abbr": "TB",
        "off": -0.05957926317523095,
        "def": -0.05165289278392364,
        "offRank": 25,
        "defRank": 6
      },
      {
        "abbr": "ARI",
        "off": -0.06669014634665632,
        "def": 0.09441723455718445,
        "offRank": 26,
        "defRank": 29
      },
      {
        "abbr": "LAR",
        "off": 0.07269029074513947,
        "def": -0.09478031289943598,
        "offRank": 8,
        "defRank": 1
      },
      {
        "abbr": "SF",
        "off": 0.19648398768428718,
        "def": -0.006641849671206553,
        "offRank": 1,
        "defRank": 14
      },
      {
        "abbr": "SEA",
        "off": -0.025022218144763863,
        "def": -0.07630268410394957,
        "offRank": 19,
        "defRank": 4
      }
    ],
    "13": [
      {
        "abbr": "BUF",
        "off": 0.1079542318618639,
        "def": -0.02045944773958634,
        "offRank": 5,
        "defRank": 11
      },
      {
        "abbr": "MIA",
        "off": -0.10002750931861737,
        "def": 0.06876784632553949,
        "offRank": 30,
        "defRank": 28
      },
      {
        "abbr": "NE",
        "off": 0.044178173697415876,
        "def": 0.037234428640307904,
        "offRank": 10,
        "defRank": 20
      },
      {
        "abbr": "NYJ",
        "off": 0.013580881685416815,
        "def": 0.04248159496303418,
        "offRank": 15,
        "defRank": 22
      },
      {
        "abbr": "BAL",
        "off": 0.019135671891331165,
        "def": 0.04781711176236262,
        "offRank": 14,
        "defRank": 25
      },
      {
        "abbr": "CIN",
        "off": 0.1048951726167339,
        "def": 0.011969668169574978,
        "offRank": 6,
        "defRank": 16
      },
      {
        "abbr": "CLE",
        "off": -0.028613228432023147,
        "def": -0.024786056756341265,
        "offRank": 23,
        "defRank": 9
      },
      {
        "abbr": "PIT",
        "off": -0.02557033503373723,
        "def": -0.04430191414305617,
        "offRank": 22,
        "defRank": 7
      },
      {
        "abbr": "HOU",
        "off": 0.03872553644247544,
        "def": -0.005880479457705517,
        "offRank": 12,
        "defRank": 13
      },
      {
        "abbr": "IND",
        "off": -0.10289479204808719,
        "def": 0.042856811330871304,
        "offRank": 31,
        "defRank": 23
      },
      {
        "abbr": "JAX",
        "off": 0.09368920138372228,
        "def": -0.08638944926025956,
        "offRank": 7,
        "defRank": 1
      },
      {
        "abbr": "TEN",
        "off": -0.01798304942854574,
        "def": 0.11554365793572148,
        "offRank": 21,
        "defRank": 31
      },
      {
        "abbr": "DEN",
        "off": -0.00786766576199765,
        "def": -0.012647435617685063,
        "offRank": 20,
        "defRank": 12
      },
      {
        "abbr": "KC",
        "off": 0.1118534139803433,
        "def": -0.07991495730133524,
        "offRank": 4,
        "defRank": 3
      },
      {
        "abbr": "LV",
        "off": 0.0015027283736290546,
        "def": 0.09602702647118017,
        "offRank": 17,
        "defRank": 30
      },
      {
        "abbr": "LAC",
        "off": -0.13994632041099295,
        "def": 0.05287695230475133,
        "offRank": 32,
        "defRank": 26
      },
      {
        "abbr": "DAL",
        "off": 0.12157013409065895,
        "def": 0.125986476955937,
        "offRank": 2,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": 0.006579384222064804,
        "def": 0.007341138709969624,
        "offRank": 16,
        "defRank": 15
      },
      {
        "abbr": "PHI",
        "off": -0.07866975987329415,
        "def": 0.059429299857355095,
        "offRank": 28,
        "defRank": 27
      },
      {
        "abbr": "WSH",
        "off": 0.00089915668156429,
        "def": 0.03511115558430785,
        "offRank": 18,
        "defRank": 18
      },
      {
        "abbr": "CHI",
        "off": 0.03949112149217067,
        "def": -0.036409060598600405,
        "offRank": 11,
        "defRank": 8
      },
      {
        "abbr": "DET",
        "off": 0.11554073866203979,
        "def": 0.03738414925819116,
        "offRank": 3,
        "defRank": 21
      },
      {
        "abbr": "GB",
        "off": 0.01983853276890471,
        "def": -0.02476305938487565,
        "offRank": 13,
        "defRank": 10
      },
      {
        "abbr": "MIN",
        "off": -0.04967035836082133,
        "def": -0.06622921898094368,
        "offRank": 26,
        "defRank": 5
      },
      {
        "abbr": "ATL",
        "off": -0.08376277252222823,
        "def": 0.0270790351920183,
        "offRank": 29,
        "defRank": 17
      },
      {
        "abbr": "CAR",
        "off": 0.046391207605257376,
        "def": 0.04536298923540726,
        "offRank": 9,
        "defRank": 24
      },
      {
        "abbr": "NO",
        "off": -0.03677955330328607,
        "def": 0.03710197529468257,
        "offRank": 24,
        "defRank": 19
      },
      {
        "abbr": "TB",
        "off": -0.045089151674403465,
        "def": -0.05219920400611666,
        "offRank": 25,
        "defRank": 6
      },
      {
        "abbr": "ARI",
        "off": -0.057202421893821576,
        "def": 0.09317316085141567,
        "offRank": 27,
        "defRank": 29
      },
      {
        "abbr": "LAR",
        "off": 0.061523739950075026,
        "def": -0.07939945028360033,
        "offRank": 8,
        "defRank": 4
      },
      {
        "abbr": "SF",
        "off": 0.2020553968851255,
        "def": -0.0003899510931890945,
        "offRank": 1,
        "defRank": 14
      },
      {
        "abbr": "SEA",
        "off": -0.006752711491455885,
        "def": -0.08333269319067363,
        "offRank": 19,
        "defRank": 2
      }
    ],
    "14": [
      {
        "abbr": "BUF",
        "off": 0.11965031055663955,
        "def": 0.0038200780775832716,
        "offRank": 3,
        "defRank": 14
      },
      {
        "abbr": "MIA",
        "off": -0.09511875586749989,
        "def": 0.06378463410801574,
        "offRank": 30,
        "defRank": 27
      },
      {
        "abbr": "NE",
        "off": 0.020279492101555847,
        "def": 0.019935926917558664,
        "offRank": 14,
        "defRank": 17
      },
      {
        "abbr": "NYJ",
        "off": 0.0015833960297646033,
        "def": 0.038928072468654616,
        "offRank": 17,
        "defRank": 20
      },
      {
        "abbr": "BAL",
        "off": 0.030684189426695173,
        "def": 0.05471537024487831,
        "offRank": 13,
        "defRank": 25
      },
      {
        "abbr": "CIN",
        "off": 0.09403518313379856,
        "def": 0.009750492171936626,
        "offRank": 6,
        "defRank": 15
      },
      {
        "abbr": "CLE",
        "off": -0.00810935022798066,
        "def": -0.01907029113689337,
        "offRank": 22,
        "defRank": 10
      },
      {
        "abbr": "PIT",
        "off": -0.04607763572515047,
        "def": -0.0407093151668393,
        "offRank": 25,
        "defRank": 6
      },
      {
        "abbr": "HOU",
        "off": 0.0320523176133283,
        "def": 0.001981064738569518,
        "offRank": 12,
        "defRank": 13
      },
      {
        "abbr": "IND",
        "off": -0.07438811497138764,
        "def": 0.014819426528647562,
        "offRank": 29,
        "defRank": 16
      },
      {
        "abbr": "JAX",
        "off": 0.08582526627276087,
        "def": -0.1028811307724348,
        "offRank": 7,
        "defRank": 1
      },
      {
        "abbr": "TEN",
        "off": -0.005103936807490499,
        "def": 0.11649181200578754,
        "offRank": 18,
        "defRank": 31
      },
      {
        "abbr": "DEN",
        "off": -0.007652280802272671,
        "def": -0.021422251195849326,
        "offRank": 21,
        "defRank": 9
      },
      {
        "abbr": "KC",
        "off": 0.10235921005738019,
        "def": -0.07595076248307649,
        "offRank": 5,
        "defRank": 4
      },
      {
        "abbr": "LV",
        "off": -0.005874925573380268,
        "def": 0.10810778951758362,
        "offRank": 20,
        "defRank": 30
      },
      {
        "abbr": "LAC",
        "off": -0.11054192054197143,
        "def": 0.04083610916603461,
        "offRank": 32,
        "defRank": 21
      },
      {
        "abbr": "DAL",
        "off": 0.12157013409065895,
        "def": 0.125986476955937,
        "offRank": 2,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.005753026794605402,
        "def": 0.024265414958908393,
        "offRank": 19,
        "defRank": 18
      },
      {
        "abbr": "PHI",
        "off": -0.10055433677634111,
        "def": 0.07170209700763322,
        "offRank": 31,
        "defRank": 28
      },
      {
        "abbr": "WSH",
        "off": 0.008281350669513509,
        "def": 0.028938401916028197,
        "offRank": 16,
        "defRank": 19
      },
      {
        "abbr": "CHI",
        "off": 0.03697043093249257,
        "def": -0.03809617874892773,
        "offRank": 11,
        "defRank": 7
      },
      {
        "abbr": "DET",
        "off": 0.11648218286514882,
        "def": 0.04500331859304661,
        "offRank": 4,
        "defRank": 23
      },
      {
        "abbr": "GB",
        "off": 0.04148794352650824,
        "def": -0.0034399778809058035,
        "offRank": 10,
        "defRank": 12
      },
      {
        "abbr": "MIN",
        "off": -0.05992340966560183,
        "def": -0.08255746630795006,
        "offRank": 27,
        "defRank": 3
      },
      {
        "abbr": "ATL",
        "off": -0.07399697783873775,
        "def": 0.041443154299255526,
        "offRank": 28,
        "defRank": 22
      },
      {
        "abbr": "CAR",
        "off": 0.07052550667159295,
        "def": 0.05080510905454883,
        "offRank": 8,
        "defRank": 24
      },
      {
        "abbr": "NO",
        "off": -0.026015386195611317,
        "def": 0.06237683540992133,
        "offRank": 23,
        "defRank": 26
      },
      {
        "abbr": "TB",
        "off": -0.03025894756796591,
        "def": -0.035120774319920854,
        "offRank": 24,
        "defRank": 8
      },
      {
        "abbr": "ARI",
        "off": -0.057202421893821576,
        "def": 0.09317316085141567,
        "offRank": 26,
        "defRank": 29
      },
      {
        "abbr": "LAR",
        "off": 0.05143247112432416,
        "def": -0.059024555808879484,
        "offRank": 9,
        "defRank": 5
      },
      {
        "abbr": "SF",
        "off": 0.19941285375707124,
        "def": -0.007112598268385062,
        "offRank": 1,
        "defRank": 11
      },
      {
        "abbr": "SEA",
        "off": 0.011310427568554722,
        "def": -0.08981831064628512,
        "offRank": 15,
        "defRank": 2
      }
    ],
    "15": [
      {
        "abbr": "BUF",
        "off": 0.13013944318411966,
        "def": 0.021698480476020153,
        "offRank": 2,
        "defRank": 17
      },
      {
        "abbr": "MIA",
        "off": -0.09768533336642023,
        "def": 0.07201239329945652,
        "offRank": 31,
        "defRank": 27
      },
      {
        "abbr": "NE",
        "off": 0.020933444940931398,
        "def": 0.012070428888127866,
        "offRank": 13,
        "defRank": 14
      },
      {
        "abbr": "NYJ",
        "off": 0.005534603695959868,
        "def": 0.02254312778540781,
        "offRank": 17,
        "defRank": 18
      },
      {
        "abbr": "BAL",
        "off": 0.014951034693641238,
        "def": 0.036414861796547925,
        "offRank": 14,
        "defRank": 21
      },
      {
        "abbr": "CIN",
        "off": 0.091725821830252,
        "def": 0.03850838839087419,
        "offRank": 6,
        "defRank": 23
      },
      {
        "abbr": "CLE",
        "off": -0.01458082667825848,
        "def": -0.009532460850603266,
        "offRank": 22,
        "defRank": 12
      },
      {
        "abbr": "PIT",
        "off": -0.05578613375223559,
        "def": -0.0510184756754128,
        "offRank": 25,
        "defRank": 5
      },
      {
        "abbr": "HOU",
        "off": 0.007206515925324307,
        "def": -0.012612017049913148,
        "offRank": 15,
        "defRank": 11
      },
      {
        "abbr": "IND",
        "off": -0.07333219894120835,
        "def": 0.017322280983992227,
        "offRank": 29,
        "defRank": 16
      },
      {
        "abbr": "JAX",
        "off": 0.06470873172958798,
        "def": -0.12000115982745452,
        "offRank": 8,
        "defRank": 1
      },
      {
        "abbr": "TEN",
        "off": -0.0010521473378846376,
        "def": 0.1052320752825805,
        "offRank": 21,
        "defRank": 30
      },
      {
        "abbr": "DEN",
        "off": 0.0009588148523983487,
        "def": -0.013756225614274888,
        "offRank": 20,
        "defRank": 9
      },
      {
        "abbr": "KC",
        "off": 0.08880996753289841,
        "def": -0.06750748854488006,
        "offRank": 7,
        "defRank": 4
      },
      {
        "abbr": "LV",
        "off": 0.0010433462500738767,
        "def": 0.10798648980304384,
        "offRank": 19,
        "defRank": 31
      },
      {
        "abbr": "LAC",
        "off": -0.10929567220109002,
        "def": 0.04544882246496545,
        "offRank": 32,
        "defRank": 24
      },
      {
        "abbr": "DAL",
        "off": 0.1249571424083139,
        "def": 0.12829427101374852,
        "offRank": 3,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": 0.0026964906229761066,
        "def": 0.01572795238503154,
        "offRank": 18,
        "defRank": 15
      },
      {
        "abbr": "PHI",
        "off": -0.08759177286150638,
        "def": 0.07797427212984431,
        "offRank": 30,
        "defRank": 28
      },
      {
        "abbr": "WSH",
        "off": 0.0055729267400736505,
        "def": 0.03063382274701037,
        "offRank": 16,
        "defRank": 19
      },
      {
        "abbr": "CHI",
        "off": 0.051030895161852705,
        "def": -0.014662839336028152,
        "offRank": 11,
        "defRank": 8
      },
      {
        "abbr": "DET",
        "off": 0.10861798705800195,
        "def": 0.03480330333438329,
        "offRank": 4,
        "defRank": 20
      },
      {
        "abbr": "GB",
        "off": 0.051764177920853194,
        "def": -0.009487858820382254,
        "offRank": 10,
        "defRank": 13
      },
      {
        "abbr": "MIN",
        "off": -0.06273510613584692,
        "def": -0.07732450701159622,
        "offRank": 26,
        "defRank": 3
      },
      {
        "abbr": "ATL",
        "off": -0.06295271931312747,
        "def": 0.03706022489921767,
        "offRank": 27,
        "defRank": 22
      },
      {
        "abbr": "CAR",
        "off": 0.09334186167645037,
        "def": 0.05162375817152381,
        "offRank": 5,
        "defRank": 26
      },
      {
        "abbr": "NO",
        "off": -0.02230846015914915,
        "def": 0.0460352650095519,
        "offRank": 23,
        "defRank": 25
      },
      {
        "abbr": "TB",
        "off": -0.03997863411730942,
        "def": -0.03026094047349654,
        "offRank": 24,
        "defRank": 7
      },
      {
        "abbr": "ARI",
        "off": -0.06609541598052601,
        "def": 0.08989124690920693,
        "offRank": 28,
        "defRank": 29
      },
      {
        "abbr": "LAR",
        "off": 0.058994655942970854,
        "def": -0.04386053516314717,
        "offRank": 9,
        "defRank": 6
      },
      {
        "abbr": "SF",
        "off": 0.19118934698392928,
        "def": -0.013482130625679595,
        "offRank": 1,
        "defRank": 10
      },
      {
        "abbr": "SEA",
        "off": 0.022364693098054573,
        "def": -0.07809262244893561,
        "offRank": 12,
        "defRank": 2
      }
    ],
    "16": [
      {
        "abbr": "BUF",
        "off": 0.13684777302840698,
        "def": 0.025483128330697942,
        "offRank": 2,
        "defRank": 19
      },
      {
        "abbr": "MIA",
        "off": -0.10085839766897606,
        "def": 0.06916829361006072,
        "offRank": 32,
        "defRank": 28
      },
      {
        "abbr": "NE",
        "off": 0.007560297018759013,
        "def": 0.02824347850075702,
        "offRank": 15,
        "defRank": 23
      },
      {
        "abbr": "NYJ",
        "off": 0.02254844589978098,
        "def": 0.009389309167166843,
        "offRank": 12,
        "defRank": 14
      },
      {
        "abbr": "BAL",
        "off": -0.000665201811909043,
        "def": 0.025542373902725537,
        "offRank": 19,
        "defRank": 20
      },
      {
        "abbr": "CIN",
        "off": 0.0955488303602134,
        "def": 0.0290200923770253,
        "offRank": 5,
        "defRank": 24
      },
      {
        "abbr": "CLE",
        "off": -0.0226544872530261,
        "def": -0.02291971752911777,
        "offRank": 23,
        "defRank": 9
      },
      {
        "abbr": "PIT",
        "off": -0.07803943857370324,
        "def": -0.05832649574684799,
        "offRank": 28,
        "defRank": 5
      },
      {
        "abbr": "HOU",
        "off": 0.0023204976747479016,
        "def": -0.02794902073287087,
        "offRank": 17,
        "defRank": 8
      },
      {
        "abbr": "IND",
        "off": -0.0747879561358541,
        "def": 0.02629505819062269,
        "offRank": 27,
        "defRank": 21
      },
      {
        "abbr": "JAX",
        "off": 0.06748042612647134,
        "def": -0.11341613418892874,
        "offRank": 8,
        "defRank": 1
      },
      {
        "abbr": "TEN",
        "off": -0.006886043941598153,
        "def": 0.0967733919602668,
        "offRank": 21,
        "defRank": 30
      },
      {
        "abbr": "DEN",
        "off": 0.006237480513991757,
        "def": 0.0023992572043049945,
        "offRank": 16,
        "defRank": 13
      },
      {
        "abbr": "KC",
        "off": 0.07525282099541511,
        "def": -0.0814243508562867,
        "offRank": 7,
        "defRank": 2
      },
      {
        "abbr": "LV",
        "off": 0.00010373188932188135,
        "def": 0.0954700333739507,
        "offRank": 18,
        "defRank": 29
      },
      {
        "abbr": "LAC",
        "off": -0.09940349232511617,
        "def": 0.0338809859721672,
        "offRank": 31,
        "defRank": 25
      },
      {
        "abbr": "DAL",
        "off": 0.11486978124773581,
        "def": 0.12690529658217897,
        "offRank": 3,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.008948153488144539,
        "def": 0.01047494881733391,
        "offRank": 22,
        "defRank": 15
      },
      {
        "abbr": "PHI",
        "off": -0.09929689979313153,
        "def": 0.06846890020582456,
        "offRank": 30,
        "defRank": 27
      },
      {
        "abbr": "WSH",
        "off": 0.01175464041671365,
        "def": 0.026612833837193678,
        "offRank": 14,
        "defRank": 22
      },
      {
        "abbr": "CHI",
        "off": 0.04547463835950223,
        "def": -0.01271248633725653,
        "offRank": 11,
        "defRank": 11
      },
      {
        "abbr": "DET",
        "off": 0.09753813082609365,
        "def": 0.021588537497830126,
        "offRank": 4,
        "defRank": 16
      },
      {
        "abbr": "GB",
        "off": 0.049430336910417254,
        "def": -0.01111478310182272,
        "offRank": 9,
        "defRank": 12
      },
      {
        "abbr": "MIN",
        "off": -0.06056375312928942,
        "def": -0.06567450835613128,
        "offRank": 25,
        "defRank": 4
      },
      {
        "abbr": "ATL",
        "off": -0.07334199776841481,
        "def": 0.045312345481413,
        "offRank": 26,
        "defRank": 26
      },
      {
        "abbr": "CAR",
        "off": 0.07528024369474641,
        "def": 0.023863795504756688,
        "offRank": 6,
        "defRank": 17
      },
      {
        "abbr": "NO",
        "off": -0.005751325710536932,
        "def": 0.025362353093176523,
        "offRank": 20,
        "defRank": 18
      },
      {
        "abbr": "TB",
        "off": -0.026024022988125547,
        "def": -0.04271565853891711,
        "offRank": 24,
        "defRank": 6
      },
      {
        "abbr": "ARI",
        "off": -0.07954316007643483,
        "def": 0.09978474219431999,
        "offRank": 29,
        "defRank": 31
      },
      {
        "abbr": "LAR",
        "off": 0.049315613017859444,
        "def": -0.03959165492556858,
        "offRank": 10,
        "defRank": 7
      },
      {
        "abbr": "SF",
        "off": 0.16253473474403596,
        "def": -0.01977887256997799,
        "offRank": 1,
        "defRank": 10
      },
      {
        "abbr": "SEA",
        "off": 0.021914206688464152,
        "def": -0.07948764447147302,
        "offRank": 13,
        "defRank": 3
      }
    ],
    "17": [
      {
        "abbr": "BUF",
        "off": 0.13684777302840698,
        "def": 0.025483128330697942,
        "offRank": 2,
        "defRank": 19
      },
      {
        "abbr": "MIA",
        "off": -0.10085839766897606,
        "def": 0.06916829361006072,
        "offRank": 32,
        "defRank": 28
      },
      {
        "abbr": "NE",
        "off": 0.007560297018759013,
        "def": 0.02824347850075702,
        "offRank": 16,
        "defRank": 22
      },
      {
        "abbr": "NYJ",
        "off": 0.02254844589978098,
        "def": 0.009389309167166843,
        "offRank": 12,
        "defRank": 14
      },
      {
        "abbr": "BAL",
        "off": 0.010420839425738983,
        "def": 0.03478143735500115,
        "offRank": 15,
        "defRank": 24
      },
      {
        "abbr": "CIN",
        "off": 0.09982574399598286,
        "def": 0.03807056692192711,
        "offRank": 4,
        "defRank": 25
      },
      {
        "abbr": "CLE",
        "off": -0.0226544872530261,
        "def": -0.02291971752911777,
        "offRank": 23,
        "defRank": 9
      },
      {
        "abbr": "PIT",
        "off": -0.07803943857370324,
        "def": -0.05832649574684799,
        "offRank": 28,
        "defRank": 5
      },
      {
        "abbr": "HOU",
        "off": 0.0023204976747479016,
        "def": -0.02794902073287087,
        "offRank": 18,
        "defRank": 8
      },
      {
        "abbr": "IND",
        "off": -0.0747879561358541,
        "def": 0.02629505819062269,
        "offRank": 27,
        "defRank": 20
      },
      {
        "abbr": "JAX",
        "off": 0.06748042612647134,
        "def": -0.11341613418892874,
        "offRank": 8,
        "defRank": 1
      },
      {
        "abbr": "TEN",
        "off": -0.006886043941598153,
        "def": 0.0967733919602668,
        "offRank": 21,
        "defRank": 30
      },
      {
        "abbr": "DEN",
        "off": 0.006237480513991757,
        "def": 0.0023992572043049945,
        "offRank": 17,
        "defRank": 13
      },
      {
        "abbr": "KC",
        "off": 0.07525282099541511,
        "def": -0.0814243508562867,
        "offRank": 7,
        "defRank": 2
      },
      {
        "abbr": "LV",
        "off": 0.00010373188932188135,
        "def": 0.0954700333739507,
        "offRank": 19,
        "defRank": 29
      },
      {
        "abbr": "LAC",
        "off": -0.09940349232511617,
        "def": 0.0338809859721672,
        "offRank": 31,
        "defRank": 23
      },
      {
        "abbr": "DAL",
        "off": 0.11486978124773581,
        "def": 0.12690529658217897,
        "offRank": 3,
        "defRank": 32
      },
      {
        "abbr": "NYG",
        "off": -0.008948153488144539,
        "def": 0.01047494881733391,
        "offRank": 22,
        "defRank": 15
      },
      {
        "abbr": "PHI",
        "off": -0.09929689979313153,
        "def": 0.06846890020582456,
        "offRank": 30,
        "defRank": 27
      },
      {
        "abbr": "WSH",
        "off": 0.01175464041671365,
        "def": 0.026612833837193678,
        "offRank": 14,
        "defRank": 21
      },
      {
        "abbr": "CHI",
        "off": 0.04547463835950223,
        "def": -0.01271248633725653,
        "offRank": 11,
        "defRank": 11
      },
      {
        "abbr": "DET",
        "off": 0.09753813082609365,
        "def": 0.021588537497830126,
        "offRank": 5,
        "defRank": 16
      },
      {
        "abbr": "GB",
        "off": 0.049430336910417254,
        "def": -0.01111478310182272,
        "offRank": 9,
        "defRank": 12
      },
      {
        "abbr": "MIN",
        "off": -0.06056375312928942,
        "def": -0.06567450835613128,
        "offRank": 25,
        "defRank": 4
      },
      {
        "abbr": "ATL",
        "off": -0.07334199776841481,
        "def": 0.045312345481413,
        "offRank": 26,
        "defRank": 26
      },
      {
        "abbr": "CAR",
        "off": 0.07528024369474641,
        "def": 0.023863795504756688,
        "offRank": 6,
        "defRank": 17
      },
      {
        "abbr": "NO",
        "off": -0.005751325710536932,
        "def": 0.025362353093176523,
        "offRank": 20,
        "defRank": 18
      },
      {
        "abbr": "TB",
        "off": -0.026024022988125547,
        "def": -0.04271565853891711,
        "offRank": 24,
        "defRank": 6
      },
      {
        "abbr": "ARI",
        "off": -0.07954316007643483,
        "def": 0.09978474219431999,
        "offRank": 29,
        "defRank": 31
      },
      {
        "abbr": "LAR",
        "off": 0.049315613017859444,
        "def": -0.03959165492556858,
        "offRank": 10,
        "defRank": 7
      },
      {
        "abbr": "SF",
        "off": 0.16253473474403596,
        "def": -0.01977887256997799,
        "offRank": 1,
        "defRank": 10
      },
      {
        "abbr": "SEA",
        "off": 0.021914206688464152,
        "def": -0.07948764447147302,
        "offRank": 13,
        "defRank": 3
      }
    ]
  }
};
