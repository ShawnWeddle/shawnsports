import { MapArc } from "~/components/ui/map";
import { CityData } from "./CityData";

type ArcData = {
  id: string;
  from: [number, number];
  to: [number, number];
};

export const teamMinors: [string, string, string, string][] = [
  ["Toronto", "Hamilton", "London", "South Bend"],
  ["Montreal", "Ottawa", "Portland ME", "Sherbrooke"],
  ["Vancouver", "Fresno", "Boise", "Salem"],
  ["New York City", "Albany", "Springfield MA", "Poughkeepsie"],
  ["Newark", "Hartford", "Scranton", "Binghamton"],
  ["Los Angeles", "Bakersfield", "Anaheim", "Ontario"],
  ["Riverside", "Las Vegas", "Anchorage", "Olympia"],
  ["Chicago", "Milwaukee", "Madison", "Rockford"],
  ["Miami", "Sarasota", "Charleston", "Baton Rouge"],
  ["Houston", "Austin", "Little Rock", "Midland"],
  ["Dallas", "Oklahoma City", "Fayetteville", "Lubbock"],
  ["Philadelphia", "Bridgeport", "Lehigh Valley", "Hagerstown"],
  ["Atlanta", "Birmingham", "Chattanooga", "Jackson"],
  ["Washington D.C.", "Richmond", "Columbia", "Roanoke"],
  ["Boston", "Providence", "Worcester", "Manchester"],
  ["Phoenix", "Tucson", "Prescott Valley", "Lake Havasu"],
  ["Detroit", "Grand Rapids", "Lansing", "Kalamazoo"],
  ["Seattle", "Salt Lake City", "Spokane", "Kennewick"],
  ["San Francisco", "San Jose", "Stockton", "Oxnard"],
  ["San Diego", "El Paso", "Coachella Valley", "Oceanside"],
  ["Tampa", "New Orleans", "Huntsville", "Shreveport"],
  ["Minneapolis", "Des Moines", "Quad Cities", "Sioux Falls"],
  ["Denver", "Albuquerque", "Colorado Springs", "Loveland"],
  ["Baltimore", "Virginia Beach", "Greenville", "Biloxi"],
  ["St. Louis", "Tulsa", "Springfield MO", "Peoria"],
  ["Portland OR", "Sacramento", "Reno", "Eugene"],
  ["San Antonio", "Rio Grande", "Augusta", "Corpus Christi"],
  ["Orlando", "Jacksonville", "Savannah", "Pensacola"],
  ["Indianapolis", "Hammond", "Fort Wayne", "Evansville"],
  ["Pittsburgh", "Buffalo", "Harrisburg", "Erie"],
  ["Cincinnati", "Louisville", "Toledo", "Lexington"],
  ["Kansas City", "Omaha", "Wichita", "Amarillo"],
  ["Cleveland", "Rochester", "Syracuse", "Utica"],
  ["Columbus", "Dayton", "Youngstown", "Akron"],
  ["Charlotte", "Raleigh", "Greensboro", "Wilmington NC"],
  ["Nashville", "Memphis", "Knoxville", "Clarksville"],
];

export const getArcData = (
  input: [string, string, string, string]
): ArcData[] => {
  const arcData: ArcData[] = [];
  const T1 = CityData.find((info) => {
    return info.name === input[0];
  });
  const T2 = CityData.find((info) => {
    return info.name === input[1];
  });
  const T3 = CityData.find((info) => {
    return info.name === input[2];
  });
  const T4 = CityData.find((info) => {
    return info.name === input[3];
  });

  if (T1 && T2) {
    arcData.push({
      id: T1.name + T2.name,
      from: [T1.long, T1.lat],
      to: [T2.long, T2.lat],
    });
  }

  if (T2 && T3) {
    arcData.push({
      id: T2.name + T3.name,
      from: [T2.long, T2.lat],
      to: [T3.long, T3.lat],
    });
  }

  if (T3 && T4) {
    arcData.push({
      id: T3.name + T4.name,
      from: [T3.long, T3.lat],
      to: [T4.long, T4.lat],
    });
  }

  return arcData;
};

export const CityDataUpd = () => {
  CityData;
};

const CityArc = (input: [string, string, string, string]) => {
  const data = getArcData(input);

  return (
    <>
      <MapArc
        data={data}
        paint={{
          "line-color": "#FAB832",
          "line-width": 2,
        }}
      />
    </>
  );
};

export default CityArc;
