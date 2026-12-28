import type { LeagueTeamType as LeagueTeamMapType, FullTeamInfoType } from "~/types/MapTypes";
import { NullBook } from "~/styles/NullBook";

import { NFLStadiumData, CFLStadiumData, IFLStadiumData, UFLStadiumData } from "~/data/NFL/FootballStadiumData";
import { NBAArenaData, NGLArenaData, WNBAArenaData } from "~/data/NBA/BasketballArenaData";
import { MLBFieldData, AAAFieldData, AAFieldData, HAFieldData, SAFieldData } from "~/data/MLB/BaseballStadiumData";
import { NHLArenaData, AHLArenaData, ECHLArenaData, SPHLArenaData, PWHLArenaData } from "~/data/NHL/HockeyArenaData";
import { MLSStadiumData, USLStadiumData } from "~/data/MLS/SoccerStadiumData";
import { MLVArenaData } from "~/data/MLV/VolleyballArenaData";
import { driverNames2026 } from "../F1/2026/F1data";

import { CFLstyleData } from "~/styles/CFLstyleData";
import { IFLstyleData } from "~/styles/IFLstyleData";
import { MLBstyleData } from "~/styles/MLBstyleData";
import { MLSstyleData } from "~/styles/MLSstyleData";
import { NBAstyleData } from "~/styles/NBAstyleData";
import { NFLstyleData } from "~/styles/NFLstyleData";
import { NHLstyleData } from "~/styles/NHLstyleData";
import { MLVstyleData } from "~/styles/MLVstyleData";
import { WNBAstyleData } from "~/styles/WNBAstyleData";
import { PWHLstyleData } from "~/styles/PWHLstyleData";
import { SPHLstyleData } from "~/styles/SPHLstyledata";
import { F1styleData } from "~/data/F1/2026/F1styleData";

import { AHLstyleData } from "~/styles/AHLstyleData";
import { ECHLstyleData } from "~/styles/ECHLstyleData";

import { driverToConstructor2026 } from "../F1/2026/F1data";
import { getAHLafils, getECHLafils } from "~/utils/getHockeyAfils";
import { getMLBParentTeam } from "~/utils/getBaseballArc";
import { getNBAParentTeam } from "~/utils/getBasketballArc";
import { nbaTeamsRanked } from "../NBA/NBAdata";
import haversine from "~/utils/haversine";

export const markerData = (input: LeagueTeamMapType): FullTeamInfoType => {
  const { league, team } = input;
  let code;
  let location = "";
  let name = "";
  let reverse;
  let style = NullBook;
  const coordinates = { latitude: 0, longitude: 0 };
  const text = { short: "", long: "" };

  switch(league){
    case "NFL":
      code = team;
      location = NFLStadiumData[team].location;
      name = NFLStadiumData[team].name;
      coordinates.latitude = NFLStadiumData[team].coordinates.latitude;
      coordinates.longitude = NFLStadiumData[team].coordinates.longitude;
      style = NFLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "CFL":
      code = team;
      location = CFLStadiumData[team].location;
      name = CFLStadiumData[team].name;
      coordinates.latitude = CFLStadiumData[team].coordinates.latitude;
      coordinates.longitude = CFLStadiumData[team].coordinates.longitude;
      style = CFLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "IFL":
      code = team;
      location = IFLStadiumData[team].location;
      name = IFLStadiumData[team].name;
      coordinates.latitude = IFLStadiumData[team].coordinates.latitude;
      coordinates.longitude = IFLStadiumData[team].coordinates.longitude;
      style = IFLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "UFL":
      code = team;
      location = UFLStadiumData[team].location;
      name = UFLStadiumData[team].name;
      coordinates.latitude = UFLStadiumData[team].coordinates.latitude;
      coordinates.longitude = UFLStadiumData[team].coordinates.longitude;
      // style = UFLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "NBA":
      code = team;
      location = NBAArenaData[team].location;
      name = NBAArenaData[team].name;
      coordinates.latitude = NBAArenaData[team].coordinates.latitude;
      coordinates.longitude = NBAArenaData[team].coordinates.longitude;
      style = NBAstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "WNBA":
      code = team;
      location = WNBAArenaData[team].location;
      name = WNBAArenaData[team].name;
      coordinates.latitude = WNBAArenaData[team].coordinates.latitude;
      coordinates.longitude = WNBAArenaData[team].coordinates.longitude;
      style = WNBAstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "NGL":
      code = team;
      location = NGLArenaData[team].location;
      name = NGLArenaData[team].name;
      coordinates.latitude = NGLArenaData[team].coordinates.latitude;
      coordinates.longitude = NGLArenaData[team].coordinates.longitude;
      style = NBAstyleData[getNBAParentTeam(input).parentTeam ?? "BRK"];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "MLB":
      code = team;
      location = MLBFieldData[team].location;
      name = MLBFieldData[team].name;
      coordinates.latitude = MLBFieldData[team].coordinates.latitude;
      coordinates.longitude = MLBFieldData[team].coordinates.longitude;
      style = MLBstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "AAA":
      code = team;
      location = AAAFieldData[team].location;
      name = AAAFieldData[team].name;
      coordinates.latitude = AAAFieldData[team].coordinates.latitude;
      coordinates.longitude = AAAFieldData[team].coordinates.longitude;
      style = MLBstyleData[getMLBParentTeam(input).parentTeam ?? "ARI"];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "AA":
      code = team;
      location = AAFieldData[team].location;
      name = AAFieldData[team].name;
      coordinates.latitude = AAFieldData[team].coordinates.latitude;
      coordinates.longitude = AAFieldData[team].coordinates.longitude;
      style = MLBstyleData[getMLBParentTeam(input).parentTeam ?? "ARI"];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "HA":
      code = team;
      location = HAFieldData[team].location;
      name = HAFieldData[team].name;
      coordinates.latitude = HAFieldData[team].coordinates.latitude;
      coordinates.longitude = HAFieldData[team].coordinates.longitude;
      style = MLBstyleData[getMLBParentTeam(input).parentTeam ?? "ARI"];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "SA":
      code = team;
      location = SAFieldData[team].location;
      name = SAFieldData[team].name;
      coordinates.latitude = SAFieldData[team].coordinates.latitude;
      coordinates.longitude = SAFieldData[team].coordinates.longitude;
      style = MLBstyleData[getMLBParentTeam(input).parentTeam ?? "ARI"];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "NHL":
      code = team;
      location = NHLArenaData[team].location;
      name = NHLArenaData[team].name;
      coordinates.latitude = NHLArenaData[team].coordinates.latitude;
      coordinates.longitude = NHLArenaData[team].coordinates.longitude;
      style = NHLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "AHL":
      code = team;
      location = AHLArenaData[team].location;
      name = AHLArenaData[team].name;
      coordinates.latitude = AHLArenaData[team].coordinates.latitude;
      coordinates.longitude = AHLArenaData[team].coordinates.longitude;
      style = AHLstyleData[getAHLafils(team)];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "ECHL":
      code = team;
      location = ECHLArenaData[team].location;
      name = ECHLArenaData[team].name;
      coordinates.latitude = ECHLArenaData[team].coordinates.latitude;
      coordinates.longitude = ECHLArenaData[team].coordinates.longitude;
      style = ECHLstyleData[getECHLafils(team)];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "SPHL":
      code = team;
      location = SPHLArenaData[team].location;
      name = SPHLArenaData[team].name;
      coordinates.latitude = SPHLArenaData[team].coordinates.latitude;
      coordinates.longitude = SPHLArenaData[team].coordinates.longitude;
      style = SPHLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "PWHL":
      code = team;
      location = PWHLArenaData[team].location;
      name = PWHLArenaData[team].name;
      coordinates.latitude = PWHLArenaData[team].coordinates.latitude;
      coordinates.longitude = PWHLArenaData[team].coordinates.longitude;
      style = PWHLstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "MLS":
      code = team;
      location = MLSStadiumData[team].location;
      name = MLSStadiumData[team].name;
      reverse = MLSStadiumData[team].reverse === true;
      coordinates.latitude = MLSStadiumData[team].coordinates.latitude;
      style = MLSstyleData[team];
      coordinates.longitude = MLSStadiumData[team].coordinates.longitude;
      text.long = reverse ? name + " " + location : location + " " + name;
      text.short = location;
      break;
    case "USL":
      code = team;
      location = USLStadiumData[team].location;
      name = USLStadiumData[team].name;
      reverse = USLStadiumData[team].reverse === true;
      coordinates.latitude = USLStadiumData[team].coordinates.latitude;
      // style = USLstyleData[team];
      coordinates.longitude = USLStadiumData[team].coordinates.longitude;
      text.long = reverse ? name + " " + location : location + " " + name;
      text.short = location;
      break;
    case "MLV":
      code = team;
      location = MLVArenaData[team].location;
      name = MLVArenaData[team].name;
      coordinates.latitude = MLVArenaData[team].coordinates.latitude;
      coordinates.longitude = MLVArenaData[team].coordinates.longitude;
      style = MLVstyleData[team];
      text.long = location + " " + name;
      text.short = name;
      break;
    case "F1":
      code = team;
      style = F1styleData[driverToConstructor2026(team)];
      text.long = driverNames2026[team].first + " " + driverNames2026[team].last;
      text.short = driverNames2026[team].last;
      break;
    }

  return {
    code,
    coordinates,
    location,
    name,
    style,
    text,
    reverse,
  }
}

export const NBAdistances = () => {
  const distances: {
    name: string,
    distance: number,
  }[] = [];
  for(let i=0; i<nbaTeamsRanked.length - 1; i++){
    for(let j=i+1; j<nbaTeamsRanked.length; j++){
      const t1 = nbaTeamsRanked[i];
      const t2 = nbaTeamsRanked[j];
      if(t1 && t2){
        const d = haversine(
          NBAArenaData[t1].coordinates.latitude,
          NBAArenaData[t1].coordinates.longitude,
          NBAArenaData[t2].coordinates.latitude,
          NBAArenaData[t2].coordinates.longitude,
        )
        distances.push({
          name: t1 + "-" + t2,
          distance: d
        });
      }
    }
  }
  console.log(distances.toSorted((a,b) => {
    return a.distance < b.distance ? -1 : 1;
  }));
}