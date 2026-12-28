import type { LeagueTeamType } from "~/types/MapTypes";
import { type LeagueType } from "~/data/map/mapData";

export const getSharedLocations = (activeLeagues: Set<LeagueType>) => {
  const sharedActiveLocations = sharedLocations.flatMap((location) => {
    const newLocation: LeagueTeamType[] = [];
    location.forEach((LAT) => {
      if(activeLeagues.has(LAT.league)){
        newLocation.push(LAT);
      } 
    });
    return newLocation.length > 1 ? [newLocation] : [];
  });

  const removedLocations = sharedActiveLocations.flat();

  return { sharedActiveLocations, removedLocations };
}

const sharedLocations: LeagueTeamType[][] = [
  [
    { "league": "NFL", "team": "LAC" },
    { "league": "NFL", "team": "LAR" },
  ],[
    { "league": "NFL", "team": "SEA" },
    { "league": "MLS", "team": "SEA" },
  ],[
    { "league": "NFL", "team": "NYG" },
    { "league": "NFL", "team": "NYJ" },
  ],[
    { "league": "NFL", "team": "CHI" },
    { "league": "MLS", "team": "CHI" },
  ],[
    { "league": "NFL", "team": "ATL" },
    { "league": "MLS", "team": "ATL" },
  ],[
    { "league": "NFL", "team": "TEN" },
    { "league": "MLS", "team": "NSH" },
  ],[
    { "league": "NFL", "team": "NWE" },
    { "league": "MLS", "team": "NER" },
  ],[
    { "league": "NFL", "team": "CAR" },
    { "league": "MLS", "team": "CLT" },
  ],[
    { "league": "MLS", "team": "TOR" },
    { "league": "CFL", "team": "TOR" },
  ],[
    { "league": "MLS", "team": "VAN" },
    { "league": "CFL", "team": "BCL" },
  ],[
    { "league": "IFL", "team": "FSH" },
    { "league": "ECHL", "team": "ECHL-CHI" },
    { "league": "MLV", "team": "IND" },
  ],[
    { "league": "NGL", "team": "NGL-MIN" },
    { "league": "IFL", "team": "IBS" },
    { "league": "AHL", "team": "AHL-MIN" },
  ],[
    { "league": "IFL", "team": "JAX" },
    { "league": "ECHL", "team": "ECHL-MIN" },
  ],[
    { "league": "NBA", "team": "ORL" },
    { "league": "IFL", "team": "ORL" },
    { "league": "ECHL", "team": "ECHL-TBL" },
  ],[
    { "league": "IFL", "team": "SDS" },
    { "league": "NGL", "team": "NGL-LAC" },
  ],[
    { "league": "IFL", "team": "TSS" },
    { "league": "AHL", "team": "AHL-UTA" },
  ],[
    { "league": "IFL", "team": "TUL" },
    { "league": "ECHL", "team": "ECHL-ANA" },
  ],[
    { "league": "IFL", "team": "VEG" },
    { "league": "AHL", "team": "AHL-VEG" },
    { "league": "MLV", "team": "VEG" },
  ],[
    { "league": "NGL", "team": "NGL-SAS" },
    { "league": "IFL", "team": "ATX" },
    { "league": "AHL", "team": "AHL-DAL" },
  ],[
    { "league": "IFL", "team": "ATH" },
    { "league": "SPHL", "team": "ATH" },
  ],[
    { "league": "IFL", "team": "QCS" },
    { "league": "SPHL", "team": "QC" },
  ],[
    { "league": "MLS", "team": "DAL" },
    { "league": "UFL", "team": "DAL" },
  ],[
    { "league": "MLS", "team": "DCU" },
    { "league": "UFL", "team": "DCD" },
  ],[
    { "league": "MLS", "team": "ORL" },
    { "league": "UFL", "team": "ORL" },
  ],[
    { "league": "NBA", "team": "BOS" },
    { "league": "NHL", "team": "BOS" },
  ],[
    { "league": "NBA", "team": "OKC" },
    { "league": "NGL", "team": "NGL-OKC" },
  ],[
    { "league": "NBA", "team": "DEN" },
    { "league": "NHL", "team": "COL" },
  ],[
    { "league": "NBA", "team": "MIN" },
    { "league": "WNBA", "team": "MIN" },
  ],[
    { "league": "NBA", "team": "DAL" },
    { "league": "NHL", "team": "DAL" },
  ],[
    { "league": "NBA", "team": "NYK" },
    { "league": "NHL", "team": "NYR" },
  ],[
    { "league": "NBA", "team": "PHI" },
    { "league": "NHL", "team": "PHI" },
  ],[
    { "league": "NBA", "team": "IND" },
    { "league": "WNBA", "team": "IND" },
  ],[
    { "league": "NBA", "team": "HOU" },
    { "league": "WNBA", "team": "HOU" },
  ],[
    { "league": "NBA", "team": "CLE" },
    { "league": "AHL", "team": "AHL-CBJ" },
  ],[
    { "league": "NBA", "team": "PHO" },
    { "league": "WNBA", "team": "PHO" },
  ],[
    { "league": "NBA", "team": "GSW" },
    { "league": "WNBA", "team": "GSV" },
  ],[
    { "league": "NBA", "team": "LAL" },
    { "league": "NHL", "team": "LAK" },
    { "league": "WNBA", "team": "LAS" },
  ],[
    { "league": "NBA", "team": "UTA" },
    { "league": "NHL", "team": "UTA" },
  ],[
    { "league": "NBA", "team": "TOR" },
    { "league": "NHL", "team": "TOR" },
  ],[
    { "league": "NBA", "team": "CHI" },
    { "league": "NHL", "team": "CHI" },
  ],[
    { "league": "NBA", "team": "POR" },
    { "league": "WNBA", "team": "POR" },
  ],[
    { "league": "NBA", "team": "DET" },
    { "league": "NHL", "team": "DET" },
    { "league": "PWHL", "team": "DET" },
  ],[
    { "league": "NBA", "team": "WAS" },
    { "league": "NHL", "team": "WAS" },
  ],[
    { "league": "NBA", "team": "BRK" },
    { "league": "WNBA", "team": "NYL" },
  ],[
    { "league": "WNBA", "team": "ATL" },
    { "league": "NGL", "team": "NGL-ATL" },
  ],[
    { "league": "NGL", "team": "NGL-CHO" },
    { "league": "ECHL", "team": "ECHL-CAR" },
  ],[
    { "league": "NGL", "team": "NGL-DEN" },
    { "league": "AHL", "team": "AHL-DET" },
    { "league": "MLV", "team": "GRR" },
  ],[
    { "league": "NGL", "team": "NGL-LAL" },
    { "league": "AHL", "team": "AHL-SEA" },
  ],[
    { "league": "WNBA", "team": "WAS" },
    { "league": "NGL", "team": "NGL-WAS" },
    { "league": "MLV", "team": "WAS" },
  ],[
    { "league": "WNBA", "team": "SEA" },
    { "league": "NHL", "team": "SEA" },
    { "league": "PWHL", "team": "SEA" },
  ],[
    { "league": "WNBA", "team": "TOR" },
    { "league": "AHL", "team": "AHL-TOR" },
    { "league": "PWHL", "team": "TOR" },
  ],[
    { "league": "MLB", "team": "NYY" },
    { "league": "MLS", "team": "NYC" },
  ],[
    { "league": "MLB", "team": "OAK" },
    { "league": "AAA", "team": "AAA-SFG" },
  ],[
    { "league": "SA", "team": "SA-MIA" },
    { "league": "SA", "team": "SA-STL" },
  ],[
    { "league": "NHL", "team": "VEG" },
    { "league": "PWHL", "team": "VEG" },
  ],[
    { "league": "NHL", "team": "NJD" },
    { "league": "PWHL", "team": "NYS" },
  ],[
    { "league": "NHL", "team": "OTT" },
    { "league": "PWHL", "team": "OTT" },
  ],[
    { "league": "NHL", "team": "MIN" },
    { "league": "PWHL", "team": "MIN" },
    { "league": "MLV", "team": "MIN" },
  ],[
    { "league": "NHL", "team": "WIN" },
    { "league": "AHL", "team": "AHL-WIN" },
  ],[
    { "league": "NHL", "team": "CGY" },
    { "league": "AHL", "team": "AHL-CGY" },
  ],[
    { "league": "NHL", "team": "SJS" },
    { "league": "PWHL", "team": "SJS" },
  ],[
    { "league": "AHL", "team": "AHL-MTL" },
    { "league": "PWHL", "team": "MTL" },
  ],[
    { "league": "AHL", "team": "AHL-NYI" },
    { "league": "PWHL", "team": "HAM" },
  ],[
    { "league": "ECHL", "team": "ECHL-NSH" },
    { "league": "MLV", "team": "ATL" },
  ],[
    { "league": "NHL", "team": "CBJ" },
    { "league": "MLV", "team": "CLF" },
  ],[
    { "league": "NGL", "team": "NGL-DAL" },
    { "league": "MLV", "team": "DAL" },
  ],[
    { "league": "AHL", "team": "AHL-SJS" },
    { "league": "MLV", "team": "NCR" },
  ],[
    { "league": "NHL", "team": "ANA" },
    { "league": "MLV", "team": "LAC" },
  ],[
    { "league": "IFL", "team": "SAV" },
    { "league": "ECHL", "team": "ECHL-FLA" },
  ],[
    { "league": "HA", "team": "HA-NYM" },
    { "league": "USL", "team": "BKN" },
  ],[
    { "league": "AAA", "team": "AAA-SDP" },
    { "league": "USL", "team": "EPL" },
  ],[
    { "league": "AAA", "team": "AAA-COL" },
    { "league": "USL", "team": "NMU" },
  ],[
    { "league": "AA", "team": "AA-LAD" },
    { "league": "USL", "team": "TUL" },
  ],
]

/*

*/