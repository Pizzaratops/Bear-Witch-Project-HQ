// ============================================================
//  MATCHUP_SNAPSHOTS — serverseitig gesicherte Vorab-Projektionen
// ============================================================
//  AUTO-GENERIERT von scripts/snapshot-projections.js über die GitHub
//  Action ".github/workflows/snapshot-projections.yml". Nicht von Hand
//  editieren — läuft automatisch einmal pro Woche (Mittwoch) und
//  schreibt NUR neue, noch nicht gespielte Wochen dazu. Einmal gesetzte
//  Einträge werden nie überschrieben, damit sie eine echte "vorher"-
//  Momentaufnahme bleiben.
//  Zuletzt synchronisiert: 2026-12-30T16:40:39.150Z
//
//  Struktur: MATCHUP_SNAPSHOTS[season][week][teamId] = {
//    capturedAt, lineup, mode, teamMean, starters: [{slot,name,pos,mean}]
//  }
//
//  Fallback: bevor der erste Lauf passiert ist (oder für Wochen, die er
//  noch nicht erreicht hat), nutzt die Seite ergänzend lokale Snapshots
//  aus dem Browser-localStorage (siehe js/app.js, loadMatchupSnapshot).
// ============================================================

const MATCHUP_SNAPSHOTS = {
 "2026": {
  "1": {
   "beastmode": {
    "capturedAt": "2026-09-03T20:40:25.441Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 20.8
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 16.5
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 20.8
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 14.2
     },
     {
      "slot": "FLEX",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 6.4
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 9.3
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-09-03T20:40:25.453Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "De'Von Achane",
      "pos": "RB",
      "mean": 17.3
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 14.2
     },
     {
      "slot": "FLEX",
      "name": "Tyjae Spears",
      "pos": "RB",
      "mean": 9.1
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 10.1
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-09-03T20:40:25.453Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 116.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 17
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.1
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.4
     },
     {
      "slot": "FLEX",
      "name": "Rico Dowdle",
      "pos": "RB",
      "mean": 11.1
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.2
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 9.1
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-09-03T20:40:25.458Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "MarShawn Lloyd",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 12.4
     },
     {
      "slot": "FLEX",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 12.9
     },
     {
      "slot": "DST",
      "name": "Chargers D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-09-03T20:40:25.458Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 105.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Justin Herbert",
      "pos": "QB",
      "mean": 16.7
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "TE",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 10.9
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 7.7
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-09-03T20:40:25.458Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 120.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Michael Pittman Jr.",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 7.6
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 8.8
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-09-03T20:40:25.459Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 124.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 21.5
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 17.3
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 10.9
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 6.3
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.3
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-09-03T20:40:25.459Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 108.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 13.6
     },
     {
      "slot": "WR",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 7.2
     },
     {
      "slot": "K",
      "name": "Harrison Mevis",
      "pos": "K",
      "mean": 9.4
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-09-03T20:40:25.459Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 15.5
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-09-03T20:40:25.459Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 119.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 20.1
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 11.1
     },
     {
      "slot": "FLEX",
      "name": "Marvin Harrison Jr.",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-09-03T20:40:25.459Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 119.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 19
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 17.3
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 14
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 13
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 9.5
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-09-03T20:40:25.459Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "RB",
      "name": "Jordan Mason",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 14.3
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "FLEX",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.6
     }
    ]
   }
  },
  "2": {
   "lion-cereals": {
    "capturedAt": "2026-09-15T11:55:11.989Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "De'Von Achane",
      "pos": "RB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "TE",
      "name": "Pat Freiermuth",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Tyjae Spears",
      "pos": "RB",
      "mean": 9.1
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "DST",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 10.1
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "MarShawn Lloyd",
      "pos": "RB",
      "mean": 8
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 15.4
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 12.4
     },
     {
      "slot": "FLEX",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 12.9
     },
     {
      "slot": "DST",
      "name": "Chargers D/ST",
      "pos": "DST",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 121.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.5
     },
     {
      "slot": "FLEX",
      "name": "Michael Pittman Jr.",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 7.7
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 8.8
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 22.3
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 20.4
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 16.5
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 20.8
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 14.3
     },
     {
      "slot": "FLEX",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 6.4
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 9.3
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 111.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 13.8
     },
     {
      "slot": "WR",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.1
     },
     {
      "slot": "FLEX",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 7.4
     },
     {
      "slot": "K",
      "name": "Harrison Mevis",
      "pos": "K",
      "mean": 9.4
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 116.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 17.6
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.1
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 10.7
     },
     {
      "slot": "FLEX",
      "name": "Rico Dowdle",
      "pos": "RB",
      "mean": 11.1
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 9.1
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 118.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 18.5
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 12.2
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Justin Herbert",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 14.1
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "TE",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 10.9
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 7.7
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-09-15T11:55:11.990Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.6
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 19.1
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 14.3
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-09-15T11:55:11.991Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 123.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 21.9
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 17.3
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 6.3
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.3
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-09-15T11:55:11.991Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 120.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 19.5
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 17.3
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 14
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 13
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 9.5
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-09-15T11:55:11.991Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 111.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 12.1
     },
     {
      "slot": "FLEX",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.3
     }
    ]
   }
  },
  "3": {
   "fred-bulls": {
    "capturedAt": "2026-09-23T13:23:45.534Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.9
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 16.5
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 13.6
     },
     {
      "slot": "FLEX",
      "name": "Rashid Shaheed",
      "pos": "WR",
      "mean": 7.3
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 9.2
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-09-23T13:23:45.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "De'Von Achane",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "Tyjae Spears",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "Pat Freiermuth",
      "pos": "TE",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "DST",
      "mean": 8.6
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.9
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-09-23T13:23:45.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 13.7
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 18.2
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 11.3
     },
     {
      "slot": "FLEX",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 4.2
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-09-23T13:23:45.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 96.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 18.4
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 7.9
     },
     {
      "slot": "FLEX",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 8.9
     },
     {
      "slot": "K",
      "name": "Harrison Mevis",
      "pos": "K",
      "mean": 5.5
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-09-23T13:23:45.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 133.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 27.4
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 19.1
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 13.6
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 17.3
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 5.4
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-09-23T13:23:45.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 120.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.3
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 22.2
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 15.4
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 8.4
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-09-23T13:23:45.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes",
      "pos": "QB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 20
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 23.6
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 17.2
     },
     {
      "slot": "TE",
      "name": "Dalton Schultz",
      "pos": "TE",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 10.7
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 8.6
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-09-23T13:23:45.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 19.9
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 24.5
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 3.6
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.4
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-09-23T13:23:45.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 85.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Justin Herbert",
      "pos": "QB",
      "mean": 12.6
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.1
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 16.7
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "TE",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Chargers D/ST",
      "pos": "DST",
      "mean": 3
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.5
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-09-23T13:23:45.537Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 111.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 19
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "Jadarian Price",
      "pos": "RB",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.3
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 6.5
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 5.3
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-09-23T13:23:45.537Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 126,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 24.8
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 18.6
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 17.8
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 5.7
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 5.1
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-09-23T13:23:45.537Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 102.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 11.2
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 15.4
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.8
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 5.5
     },
     {
      "slot": "FLEX",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 10.7
     }
    ]
   }
  },
  "4": {
   "lion-cereals": {
    "capturedAt": "2026-09-29T08:28:45.366Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 68.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Kyler Murray",
      "pos": "QB",
      "mean": 9
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7.4
     },
     {
      "slot": "RB",
      "name": "De'Von Achane",
      "pos": "RB",
      "mean": 4.1
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 10.9
     },
     {
      "slot": "FLEX",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "DST",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.8
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-09-29T08:28:45.366Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 96.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 16.9
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 14.5
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.2
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 7.9
     },
     {
      "slot": "K",
      "name": "Harrison Mevis",
      "pos": "K",
      "mean": 7
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-09-29T08:28:45.366Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.2
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 18.1
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 13.5
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 5.7
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 8.8
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-09-29T08:28:45.367Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 108.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 18.2
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.5
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 17.5
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 13
     },
     {
      "slot": "FLEX",
      "name": "Rashid Shaheed",
      "pos": "WR",
      "mean": 5.3
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 5.1
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-09-29T08:28:45.367Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 21.5
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 26
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 3.9
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.1
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-09-29T08:28:45.367Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 10.7
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.8
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 8.8
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 13.2
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 7.5
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-09-29T08:28:45.368Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 112.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 18.4
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "J.K. Dobbins",
      "pos": "RB",
      "mean": 6.9
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 17.7
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 11.9
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 13.2
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 5.1
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 5.5
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-09-29T08:28:45.368Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 127,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 25
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 21.6
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 17
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 3.7
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-09-29T08:28:45.368Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 13.1
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 5.5
     },
     {
      "slot": "FLEX",
      "name": "Dontayvion Wicks",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 10.5
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-09-29T08:28:45.368Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 126.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes",
      "pos": "QB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 20.3
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 21
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.7
     },
     {
      "slot": "FLEX",
      "name": "Dalton Schultz",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.7
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-09-29T08:28:45.368Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 127,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 27.2
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 18.4
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 3.6
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 12
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 9.6
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 7.2
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-09-29T08:28:45.368Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 90.5,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 12.4
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 9.7
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 17.1
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 14.4
     },
     {
      "slot": "TE",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "DST",
      "mean": 3
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 6.7
     }
    ]
   }
  },
  "5": {
   "running-bisons": {
    "capturedAt": "2026-10-07T15:04:11.270Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.5
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.2
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-10-07T15:04:11.271Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 81.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.3
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 12.1
     },
     {
      "slot": "FLEX",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 5.8
     },
     {
      "slot": "DST",
      "name": "Packers D/ST",
      "pos": "DST",
      "mean": 4.2
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 9
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-10-07T15:04:11.271Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 18.4
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.1
     },
     {
      "slot": "FLEX",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 8.3
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 6.9
     },
     {
      "slot": "K",
      "name": "Harrison Mevis",
      "pos": "K",
      "mean": 6.7
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 114.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 20.9
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.4
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 3.2
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 22.9
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 11.2
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 12
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.1
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 7.8
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 115.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "J.K. Dobbins",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 22.5
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 15.7
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 6.3
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 12.6
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "George Holani",
      "pos": "RB",
      "mean": 3.1
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 10.8
     },
     {
      "slot": "FLEX",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 4.1
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 4.3
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 11.5
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 12.9
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 5.9
     },
     {
      "slot": "FLEX",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 7.3
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 120.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 23.3
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 22.2
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 15.5
     },
     {
      "slot": "FLEX",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-10-07T15:04:11.272Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 117.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 18.3
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 25
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 18.5
     },
     {
      "slot": "WR",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 5.2
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 9.1
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.2
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-10-07T15:04:11.273Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Rico Dowdle",
      "pos": "RB",
      "mean": 4
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.8
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 8.1
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 7
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-10-07T15:04:11.273Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 90.3,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 14.1
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "TE",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "DST",
      "mean": 2.9
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 6.6
     }
    ]
   }
  },
  "6": {
   "lion-cereals": {
    "capturedAt": "2026-10-14T13:18:36.038Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.1
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 6.9
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "Pat Freiermuth",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "DST",
      "name": "Cowboys D/ST",
      "pos": "DST",
      "mean": 1.3
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.1
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-10-14T13:18:36.038Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 19.9
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 11.9
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 22.7
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-10-14T13:18:36.039Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Sam Darnold",
      "pos": "QB",
      "mean": 9
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.5
     },
     {
      "slot": "RB",
      "name": "J.K. Dobbins",
      "pos": "RB",
      "mean": 7.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.3
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 17.8
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 5.9
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-10-14T13:18:36.039Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 16.8
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 16.8
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 14.3
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14.1
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 4.6
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 9.1
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-10-14T13:18:36.039Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 6.8
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 9.6
     },
     {
      "slot": "RB",
      "name": "Keaton Mitchell",
      "pos": "RB",
      "mean": 5.9
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6.5
     },
     {
      "slot": "K",
      "name": "Dominic Zvada",
      "pos": "K",
      "mean": 7.2
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-10-14T13:18:36.039Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 14.5
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 18.6
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 12.2
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "FLEX",
      "name": "Emanuel Wilson",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 6.4
     },
     {
      "slot": "K",
      "name": "Harrison Mevis",
      "pos": "K",
      "mean": 3.5
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-10-14T13:18:36.039Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 15.1
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 13.8
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 16.7
     },
     {
      "slot": "WR",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "TE",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 9.7
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 11.9
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-10-14T13:18:36.040Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 20.1
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 6.9
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 10.8
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-10-14T13:18:36.040Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 84.7,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "DST",
      "mean": 1.5
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-10-14T13:18:36.040Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 15.1
     },
     {
      "slot": "RB",
      "name": "Will Shipley",
      "pos": "RB",
      "mean": 4.5
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 13.6
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 11.9
     },
     {
      "slot": "FLEX",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 13.3
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "DST",
      "mean": 4.1
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-10-14T13:18:36.041Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 92,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 15.8
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "WR",
      "name": "Keon Coleman",
      "pos": "WR",
      "mean": 5.6
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 12.6
     },
     {
      "slot": "FLEX",
      "name": "Makai Lemon",
      "pos": "WR",
      "mean": 5
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 6.5
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-10-14T13:18:36.041Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 132.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 24.1
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 21.1
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.1
     },
     {
      "slot": "FLEX",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 3.5
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 8.9
     }
    ]
   }
  },
  "7": {
   "the-lamartrix": {
    "capturedAt": "2026-10-21T13:25:18.746Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.7
     },
     {
      "slot": "RB",
      "name": "J.K. Dobbins",
      "pos": "RB",
      "mean": 8.2
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 18.6
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 6.9
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 5.8
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-10-21T13:25:18.747Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 84.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 9.7
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Germie Bernard",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 8.3
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 12.9
     },
     {
      "slot": "FLEX",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 6.9
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 6.7
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-10-21T13:25:18.747Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.2
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 22.8
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 3.9
     },
     {
      "slot": "K",
      "name": "Blake Grupe",
      "pos": "K",
      "mean": 1
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-10-21T13:25:18.747Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 9.9
     },
     {
      "slot": "RB",
      "name": "Dameon Pierce",
      "pos": "RB",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 5.3
     },
     {
      "slot": "K",
      "name": "Dominic Zvada",
      "pos": "K",
      "mean": 7.4
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-10-21T13:25:18.747Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 17
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 15.2
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 4.1
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 8.1
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-10-21T13:25:18.747Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 118.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 15.3
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 23.2
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 7.8
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 11.1
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-10-21T13:25:18.748Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 13.1
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Braelon Allen",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 5.1
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 7.8
     },
     {
      "slot": "FLEX",
      "name": "Emanuel Wilson",
      "pos": "RB",
      "mean": 6.9
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 6.9
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 7.6
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-10-21T13:25:18.748Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 66.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jameis Winston",
      "pos": "QB",
      "mean": 1.6
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "RB",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 4.9
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 11.3
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "DST",
      "mean": 1.1
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.3
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-10-21T13:25:18.748Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 20.5
     },
     {
      "slot": "RB",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "FLEX",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-10-21T13:25:18.748Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes",
      "pos": "QB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 17
     },
     {
      "slot": "RB",
      "name": "Rico Dowdle",
      "pos": "RB",
      "mean": 3.5
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.2
     },
     {
      "slot": "FLEX",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.9
     },
     {
      "slot": "K",
      "name": "Ryan Fitzgerald",
      "pos": "K",
      "mean": 6.8
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-10-21T13:25:18.749Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 16.8
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "MarShawn Lloyd",
      "pos": "RB",
      "mean": 5.4
     },
     {
      "slot": "DST",
      "name": "Colts D/ST",
      "pos": "DST",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-10-21T13:25:18.749Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 105.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Aaron Rodgers",
      "pos": "QB",
      "mean": 10.4
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 15.1
     },
     {
      "slot": "FLEX",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 7.5
     },
     {
      "slot": "DST",
      "name": "Jets D/ST",
      "pos": "DST",
      "mean": 7.6
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 8.7
     }
    ]
   }
  },
  "8": {
   "lion-cereals": {
    "capturedAt": "2026-10-28T14:50:44.334Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 15.2
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.9
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 8.8
     },
     {
      "slot": "WR",
      "name": "Germie Bernard",
      "pos": "WR",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "DST",
      "mean": 3
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.5
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-10-28T14:50:44.334Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 81,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 13.2
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 11.2
     },
     {
      "slot": "RB",
      "name": "Keaton Mitchell",
      "pos": "RB",
      "mean": 3.8
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Omar Cooper Jr.",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Titans D/ST",
      "pos": "DST",
      "mean": 1.7
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-10-28T14:50:44.334Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 22.2
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 8.2
     },
     {
      "slot": "FLEX",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 5.8
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 8.1
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.7
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-10-28T14:50:44.335Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 10.1
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "J.K. Dobbins",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 15.6
     },
     {
      "slot": "TE",
      "name": "Tyler Higbee",
      "pos": "TE",
      "mean": 3.8
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 7.1
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-10-28T14:50:44.335Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 75.4,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 15.7
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 11.4
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 7.1
     },
     {
      "slot": "FLEX",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 1.4
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 5
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-10-28T14:50:44.335Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.4
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 3.1
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.3
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-10-28T14:50:44.336Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 11.6
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 16.7
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 6.8
     },
     {
      "slot": "FLEX",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.9
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.1
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-10-28T14:50:44.336Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 17
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 17
     },
     {
      "slot": "RB",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 3.8
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-10-28T14:50:44.336Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 112.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 20.5
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 18.2
     },
     {
      "slot": "RB",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16
     },
     {
      "slot": "FLEX",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 8.4
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-10-28T14:50:44.336Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 16.7
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 6.9
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 7.5
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-10-28T14:50:44.336Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 13.8
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "DST",
      "name": "Cowboys D/ST",
      "pos": "DST",
      "mean": 2
     },
     {
      "slot": "K",
      "name": "Chad Ryland",
      "pos": "K",
      "mean": 7
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-10-28T14:50:44.337Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 16.9
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 19.1
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 5.8
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 8.4
     }
    ]
   }
  },
  "9": {
   "team-beermode": {
    "capturedAt": "2026-11-04T15:57:31.510Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 7.5
     },
     {
      "slot": "K",
      "name": "Chad Ryland",
      "pos": "K",
      "mean": 6.9
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-11-04T15:57:31.510Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 78.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "WR",
      "name": "Ryan Flournoy",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 13.8
     },
     {
      "slot": "FLEX",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 3.8
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 3.9
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-11-04T15:57:31.511Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 67.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 12.8
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 6
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "WR",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 8.6
     },
     {
      "slot": "FLEX",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 5.7
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6.6
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-11-04T15:57:31.511Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Geno Smith",
      "pos": "QB",
      "mean": 10.9
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-11-04T15:57:31.511Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 12.3
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 18.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 15.6
     },
     {
      "slot": "TE",
      "name": "Tyler Higbee",
      "pos": "TE",
      "mean": 3
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 13
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 6.2
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 7.8
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-11-04T15:57:31.511Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 14.5
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.9
     },
     {
      "slot": "FLEX",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 10
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-11-04T15:57:31.511Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 89.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Jacoby Brissett",
      "pos": "QB",
      "mean": 6.6
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.1
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12.7
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "FLEX",
      "name": "Jordan Mason",
      "pos": "RB",
      "mean": 3.1
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.3
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-11-04T15:57:31.512Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 121.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 20.8
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 16.6
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15.1
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16
     },
     {
      "slot": "FLEX",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 10.8
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6.6
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.6
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-11-04T15:57:31.512Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 18.9
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 15.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "DST",
      "name": "Falcons D/ST",
      "pos": "DST",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Tyler Loop",
      "pos": "K",
      "mean": 5.9
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-11-04T15:57:31.512Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "Mike Washington Jr.",
      "pos": "RB",
      "mean": 4.4
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 15.4
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Drake London",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "DST",
      "mean": 3.5
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 6.9
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-11-04T15:57:31.512Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 82.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Malik Willis",
      "pos": "QB",
      "mean": 11.2
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.9
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "DST",
      "name": "Giants D/ST",
      "pos": "DST",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 7.6
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-11-04T15:57:31.512Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 12.6
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9.1
     },
     {
      "slot": "FLEX",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 6.8
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "DST",
      "mean": 6.3
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 6.4
     }
    ]
   }
  },
  "10": {
   "lion-cereals": {
    "capturedAt": "2026-11-11T15:50:33.552Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 82.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 13.6
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 9.1
     },
     {
      "slot": "WR",
      "name": "Germie Bernard",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 14.1
     },
     {
      "slot": "FLEX",
      "name": "Ryan Flournoy",
      "pos": "WR",
      "mean": 6.3
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.8
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-11-11T15:50:33.552Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 70.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Geno Smith",
      "pos": "QB",
      "mean": 9.2
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 9.1
     },
     {
      "slot": "RB",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 2.7
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "DST",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.4
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-11-11T15:50:33.552Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 13.6
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 12.7
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.6
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.4
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.3
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 10
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-11-11T15:50:33.552Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 17.3
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 20.5
     },
     {
      "slot": "RB",
      "name": "Kaelon Black",
      "pos": "RB",
      "mean": 2.6
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.8
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 12.4
     },
     {
      "slot": "FLEX",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Chad Ryland",
      "pos": "K",
      "mean": 5.2
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 19.7
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 15.4
     },
     {
      "slot": "FLEX",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.2
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 78.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 9.6
     },
     {
      "slot": "RB",
      "name": "Keaton Mitchell",
      "pos": "RB",
      "mean": 4.2
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6.6
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 17.5
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 8.2
     },
     {
      "slot": "FLEX",
      "name": "Drake London",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "DST",
      "mean": 3.2
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 7.8
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.2
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 4.9
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.7
     },
     {
      "slot": "TE",
      "name": "Tyler Higbee",
      "pos": "TE",
      "mean": 2.5
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 6.7
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 92.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 12.2
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 19.7
     },
     {
      "slot": "RB",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 16.4
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9.7
     },
     {
      "slot": "FLEX",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "DST",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 6.2
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Jacoby Brissett",
      "pos": "QB",
      "mean": 7.7
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 21.8
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 13
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 5.1
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 8.9
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79,
    "starters": [
     {
      "slot": "QB",
      "name": "Malik Willis",
      "pos": "QB",
      "mean": 7.7
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 15.2
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 6
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.7
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 7.2
     },
     {
      "slot": "DST",
      "name": "Giants D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 7
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-11-11T15:50:33.553Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 19.5
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 16.5
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 6.7
     },
     {
      "slot": "WR",
      "name": "Tank Dell",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 13.8
     },
     {
      "slot": "DST",
      "name": "Falcons D/ST",
      "pos": "DST",
      "mean": 1.7
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.6
     }
    ]
   }
  },
  "11": {
   "vice-city-crackheads": {
    "capturedAt": "2026-11-18T16:56:08.236Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 13.7
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.3
     },
     {
      "slot": "FLEX",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.6
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.5
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 88.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 10.1
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 12.7
     },
     {
      "slot": "WR",
      "name": "Ryan Flournoy",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 13
     },
     {
      "slot": "FLEX",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 77.6,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.5
     },
     {
      "slot": "RB",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 3.2
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 6.5
     },
     {
      "slot": "FLEX",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "DST",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 19.6
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15.2
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 14.6
     },
     {
      "slot": "FLEX",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "DST",
      "mean": 7.5
     },
     {
      "slot": "K",
      "name": "Jason Sanders",
      "pos": "K",
      "mean": 3.9
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 22.1
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 12.9
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 8.6
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 6.4
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 5.1
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 3.1
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 5.2
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.7
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 74.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 10.1
     },
     {
      "slot": "RB",
      "name": "Seth McGowan",
      "pos": "RB",
      "mean": 5.7
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 11.2
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 4.7
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 7.1
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 74.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 6.7
     },
     {
      "slot": "RB",
      "name": "Bam Knight",
      "pos": "RB",
      "mean": 2.4
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 17.6
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 5.2
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6.6
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 5.8
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-11-18T16:56:08.237Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 90,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 4.1
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 5.1
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 6.8
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-11-18T16:56:08.238Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 13.1
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 14.1
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 5.9
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Dylan Sampson",
      "pos": "RB",
      "mean": 4
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "DST",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 6.9
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-11-18T16:56:08.238Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 22.3
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 7.1
     },
     {
      "slot": "FLEX",
      "name": "Jordan Mason",
      "pos": "RB",
      "mean": 3.6
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "DST",
      "mean": 2.4
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-11-18T16:56:08.238Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 20.3
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 18.6
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 14.3
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14.2
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 4
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.2
     }
    ]
   }
  },
  "12": {
   "lion-cereals": {
    "capturedAt": "2026-11-25T18:25:05.877Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Deshaun Watson",
      "pos": "QB",
      "mean": 6.8
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 13.1
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "TE",
      "name": "Pat Freiermuth",
      "pos": "TE",
      "mean": 7.8
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 9.3
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 5.3
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-11-25T18:25:05.878Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 108,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 14.4
     },
     {
      "slot": "FLEX",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "DST",
      "mean": 4.7
     },
     {
      "slot": "K",
      "name": "Jason Sanders",
      "pos": "K",
      "mean": 5.5
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-11-25T18:25:05.878Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 80.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 11.1
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 2.8
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 5.4
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.9
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-11-25T18:25:05.878Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 15.1
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.7
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 6.9
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "DST",
      "name": "Jets D/ST",
      "pos": "DST",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 10.1
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-11-25T18:25:05.878Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 15.8
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 6.2
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6.4
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-11-25T18:25:05.878Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 75.5,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.3
     },
     {
      "slot": "RB",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 5.8
     },
     {
      "slot": "FLEX",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 6.7
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "DST",
      "mean": 2.9
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-11-25T18:25:05.878Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 71.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 13
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "RB",
      "name": "Braelon Allen",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "TE",
      "name": "Chig Okonkwo",
      "pos": "TE",
      "mean": 5.5
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 3.5
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 6.7
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-11-25T18:25:05.879Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 102.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 11.7
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 22.4
     },
     {
      "slot": "RB",
      "name": "Emmett Johnson",
      "pos": "RB",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.2
     },
     {
      "slot": "WR",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 8.6
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 12.6
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 8.8
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 7.8
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.1
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-11-25T18:25:05.879Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 102.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 20
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 12.4
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-11-25T18:25:05.879Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 62.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Fernando Mendoza",
      "pos": "QB",
      "mean": 8.2
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 5.7
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 2.3
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 10.8
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 3.2
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "DST",
      "mean": 7.2
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6.5
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-11-25T18:25:05.879Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 106.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 20.7
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 7.9
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "DST",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-11-25T18:25:05.879Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 13.6
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.5
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 14.4
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 6
     }
    ]
   }
  },
  "13": {
   "charged-up": {
    "capturedAt": "2026-12-03T09:48:42.152Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 11.9
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 13.7
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 7.3
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 2.8
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 5.8
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 9.2
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-12-03T09:48:42.152Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 88,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 12
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 14.1
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.5
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 3.1
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 17.3
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 14.6
     },
     {
      "slot": "FLEX",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 7.2
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Drew Stevens",
      "pos": "K",
      "mean": 3.5
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "FLEX",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 5.6
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 8.4
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 13.5
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 6.8
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "DST",
      "name": "Jets D/ST",
      "pos": "DST",
      "mean": 6.5
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 10
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 75.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 11.7
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 13.2
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Xavier Hutchinson",
      "pos": "WR",
      "mean": 5.2
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Cowboys D/ST",
      "pos": "DST",
      "mean": 1.5
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 7.2
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 85,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 16.7
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.3
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 4.7
     },
     {
      "slot": "FLEX",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Giants D/ST",
      "pos": "DST",
      "mean": 5.1
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 19.6
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 15.2
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "DST",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.2
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-12-03T09:48:42.153Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 94.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Sam Darnold",
      "pos": "QB",
      "mean": 6.8
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 23.9
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 11.7
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.2
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-12-03T09:48:42.154Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101.8,
    "starters": [
     {
      "slot": "QB",
      "name": "J.J. McCarthy",
      "pos": "QB",
      "mean": 7.4
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 20.9
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.6
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "DST",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 8.1
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-12-03T09:48:42.154Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 56.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Milton III",
      "pos": "QB",
      "mean": 8
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 6.3
     },
     {
      "slot": "RB",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 10.8
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 7.1
     },
     {
      "slot": "FLEX",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 3.7
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "DST",
      "mean": 5.4
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-12-03T09:48:42.154Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 85.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 12.8
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 4
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.4
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 14.3
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 3.2
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 3.8
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 5.1
     }
    ]
   }
  },
  "14": {
   "lion-cereals": {
    "capturedAt": "2026-12-09T23:04:31.161Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 82.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 11.3
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 13.2
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 4.4
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 5.2
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 5.2
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 8.2
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-12-09T23:04:31.162Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 86.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 6.6
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Adonai Mitchell",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-12-09T23:04:31.162Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 68.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Baker Mayfield",
      "pos": "QB",
      "mean": 8.5
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 4.3
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "DST",
      "mean": 3.2
     },
     {
      "slot": "K",
      "name": "Dominic Zvada",
      "pos": "K",
      "mean": 4.3
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-12-09T23:04:31.162Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 66.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 12.4
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 9.6
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 5.8
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "TE",
      "name": "Greg Dulcich",
      "pos": "TE",
      "mean": 2.6
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 2.8
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-12-09T23:04:31.162Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 102.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 15.4
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 13.7
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.7
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 7.6
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-12-09T23:04:31.162Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 6.5
     },
     {
      "slot": "FLEX",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Jason Sanders",
      "pos": "K",
      "mean": 6.3
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-12-09T23:04:31.162Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 86.9,
    "starters": [
     {
      "slot": "QB",
      "name": "J.J. McCarthy",
      "pos": "QB",
      "mean": 8
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 19.5
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 1.6
     },
     {
      "slot": "K",
      "name": "Joey Slye",
      "pos": "K",
      "mean": 4.2
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-12-09T23:04:31.163Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes",
      "pos": "QB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8.3
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.7
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.5
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-12-09T23:04:31.163Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 67.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 13.4
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "RB",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 4.7
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 4.1
     },
     {
      "slot": "FLEX",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 5.4
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-12-09T23:04:31.163Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 71.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Milton III",
      "pos": "QB",
      "mean": 8.5
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 4.3
     },
     {
      "slot": "FLEX",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.8
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-12-09T23:04:31.163Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 56.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 11.4
     },
     {
      "slot": "RB",
      "name": "J.K. Dobbins",
      "pos": "RB",
      "mean": 4.5
     },
     {
      "slot": "RB",
      "name": "Isiah Pacheco",
      "pos": "RB",
      "mean": 0.6
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 6.7
     },
     {
      "slot": "FLEX",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "DST",
      "mean": 6.6
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6.5
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-12-09T23:04:31.163Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 92.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 23.5
     },
     {
      "slot": "RB",
      "name": "Devin Singletary",
      "pos": "RB",
      "mean": 2.9
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "WR",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "FLEX",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 6.3
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 8.1
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 6.9
     }
    ]
   }
  },
  "15": {
   "beastmode": {
    "capturedAt": "2026-12-16T18:38:28.602Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 18.3
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 15.8
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 6.4
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Jason Sanders",
      "pos": "K",
      "mean": 8.2
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 92.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 13.7
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 12.3
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.5
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 12.4
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 5.4
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 18.1
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 4.7
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 5.1
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.1
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 20.7
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "FLEX",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "DST",
      "mean": 1.7
     },
     {
      "slot": "K",
      "name": "Joey Slye",
      "pos": "K",
      "mean": 4.2
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 15.5
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 12.5
     },
     {
      "slot": "FLEX",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 8.4
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.2
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Cam Ward",
      "pos": "QB",
      "mean": 15.2
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 6.3
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 12.7
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 6.8
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 5.7
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 18.3
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.6
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 14.2
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.7
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 15.1
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 6.9
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Adonai Mitchell",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.5
     },
     {
      "slot": "FLEX",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 5.8
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 8.2
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-12-16T18:38:28.603Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 72.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Baker Mayfield",
      "pos": "QB",
      "mean": 10.3
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 11.5
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 4.5
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.7
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Dominic Zvada",
      "pos": "K",
      "mean": 3.7
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-12-16T18:38:28.604Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.5,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 4.3
     },
     {
      "slot": "FLEX",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 4.2
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-12-16T18:38:28.604Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 11.4
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 12.3
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 4.5
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 10.6
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-12-16T18:38:28.604Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 47.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 10.7
     },
     {
      "slot": "RB",
      "name": "Jeremiyah Love",
      "pos": "RB",
      "mean": 3.6
     },
     {
      "slot": "RB",
      "name": "Isiah Pacheco",
      "pos": "RB",
      "mean": 2
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 5.6
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 5.8
     },
     {
      "slot": "FLEX",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6.3
     }
    ]
   }
  },
  "16": {
   "beastmode": {
    "capturedAt": "2026-12-23T15:30:17.123Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 18.9
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 13.3
     },
     {
      "slot": "FLEX",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Saints D/ST",
      "pos": "DST",
      "mean": 1
     },
     {
      "slot": "K",
      "name": "Jason Sanders",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 106.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 17.1
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 18.9
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 20.3
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Pat Bryant",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "DST",
      "mean": 4.6
     },
     {
      "slot": "K",
      "name": "Joey Slye",
      "pos": "K",
      "mean": 4.6
     }
    ]
   },
   "team-beermode": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 22
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 6.7
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 11.9
     },
     {
      "slot": "FLEX",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 8
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 2.5
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 7.9
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "DST",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.3
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 86.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Cam Ward",
      "pos": "QB",
      "mean": 15.2
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 13.1
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 6.6
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 6.1
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 5.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 17.1
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 6.8
     },
     {
      "slot": "FLEX",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 4.6
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 5.3
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 83.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 11
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 14.6
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Adonai Mitchell",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6.2
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 8
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes",
      "pos": "QB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 12.2
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 8.9
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 71.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Baker Mayfield",
      "pos": "QB",
      "mean": 9.4
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 11.4
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 5.5
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Drew Stevens",
      "pos": "K",
      "mean": 2.4
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 88.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 11.9
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 12.4
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.4
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 4.7
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 11.2
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 7.4
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 76.7,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 12.8
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 5.9
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 3.8
     },
     {
      "slot": "FLEX",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.8
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-12-23T15:30:17.124Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 59.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 10.1
     },
     {
      "slot": "RB",
      "name": "Sean Tucker",
      "pos": "RB",
      "mean": 5.1
     },
     {
      "slot": "RB",
      "name": "Jonathon Brooks",
      "pos": "RB",
      "mean": 1.9
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 5.4
     },
     {
      "slot": "FLEX",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 6.2
     }
    ]
   }
  },
  "17": {
   "team-beermode": {
    "capturedAt": "2026-12-30T15:45:24.116Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 89.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Fernando Mendoza",
      "pos": "QB",
      "mean": 7.6
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 21.9
     },
     {
      "slot": "RB",
      "name": "Audric Estime",
      "pos": "RB",
      "mean": 1.4
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 12.4
     },
     {
      "slot": "FLEX",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 10.7
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "DST",
      "mean": 7.8
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 7
     }
    ]
   },
   "angry-ducks": {
    "capturedAt": "2026-12-30T15:45:24.117Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 16.2
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 20.5
     },
     {
      "slot": "WR",
      "name": "Pat Bryant",
      "pos": "WR",
      "mean": 13
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "DST",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Joey Slye",
      "pos": "K",
      "mean": 4.5
     }
    ]
   },
   "beastmode": {
    "capturedAt": "2026-12-30T15:45:24.117Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 19.1
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 14.3
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 14
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 12.7
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 6.8
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "DST",
      "mean": 5.8
     },
     {
      "slot": "K",
      "name": "Jason Sanders",
      "pos": "K",
      "mean": 7.9
     }
    ]
   },
   "running-bisons": {
    "capturedAt": "2026-12-30T15:45:24.117Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 10.3
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "DST",
      "mean": 7.2
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.5
     }
    ]
   },
   "charged-up": {
    "capturedAt": "2026-12-30T15:45:24.117Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Cam Ward",
      "pos": "QB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 13.6
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 4
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "DST",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 9
     }
    ]
   },
   "fred-bulls": {
    "capturedAt": "2026-12-30T15:45:24.117Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 14.5
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 15.6
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "DST",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 7.7
     }
    ]
   },
   "the-lamartrix": {
    "capturedAt": "2026-12-30T15:45:24.117Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 85.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 12.6
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 5.8
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 6.2
     },
     {
      "slot": "FLEX",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "DST",
      "mean": 5.1
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 6.1
     }
    ]
   },
   "vice-city-crackheads": {
    "capturedAt": "2026-12-30T15:45:24.118Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes",
      "pos": "QB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 11.4
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 11
     },
     {
      "slot": "FLEX",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 6.2
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "DST",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 8.6
     }
    ]
   },
   "burrowhead-dancers": {
    "capturedAt": "2026-12-30T15:45:24.118Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 80.3,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 13
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 4.1
     },
     {
      "slot": "FLEX",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "DST",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 7.5
     }
    ]
   },
   "lion-cereals": {
    "capturedAt": "2026-12-30T15:45:24.118Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 77,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 12.8
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Calvin Ridley",
      "pos": "WR",
      "mean": 4.3
     },
     {
      "slot": "TE",
      "name": "Gunnar Helm",
      "pos": "TE",
      "mean": 1
     },
     {
      "slot": "FLEX",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.1
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "DST",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 7.1
     }
    ]
   },
   "london-nopunts": {
    "capturedAt": "2026-12-30T15:45:24.118Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 68.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Baker Mayfield",
      "pos": "QB",
      "mean": 9.6
     },
     {
      "slot": "RB",
      "name": "Braelon Allen",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "RB",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 5.5
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 10
     },
     {
      "slot": "FLEX",
      "name": "Dylan Sampson",
      "pos": "RB",
      "mean": 4.8
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "DST",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 6.1
     }
    ]
   },
   "bear-witch-project": {
    "capturedAt": "2026-12-30T15:45:24.118Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 59,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 9.8
     },
     {
      "slot": "RB",
      "name": "Sean Tucker",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "RB",
      "name": "Jonathon Brooks",
      "pos": "RB",
      "mean": 1.9
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 13.8
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 5.5
     },
     {
      "slot": "FLEX",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": null,
      "pos": null,
      "mean": null
     }
    ]
   }
  }
 }
};
