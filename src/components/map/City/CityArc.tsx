import { MapArc } from "~/components/ui/map";
import { CityData } from "./CityData";

type ArcData = {
  id: string;
  from: [number, number];
  to: [number, number];
};

export const teamMinors: [string, string, string, string][] = [
  ["Toronto", "Hamilton", "Springfield MA", "Oshawa"],
  ["Montreal", "Ottawa", "Portland ME", "Quebec City"],
  ["Vancouver", "Fresno", "Boise", "Calgary"],
  ["New York City", "Albany", "Trenton", "Poughkeepsie"],
  ["Newark", "Hartford", "Scranton", "Binghamton"],
  ["Los Angeles", "Bakersfield", "Amarillo", "Anaheim"],
  ["Riverside", "Las Vegas", "Anchorage", "Edmonton"],
  ["Chicago", "Milwaukee", "Madison", "Rockford"],
  ["Miami", "Sarasota", "Charleston", "Baton Rouge"],
  ["Houston", "Austin", "Lubbock", "Coachella Valley"],
  ["Dallas", "Oklahoma City", "Little Rock", "Quad Cities"],
  ["Philadelphia", "Bridgeport", "Lehigh Valley", "London"],
  ["Atlanta", "Birmingham", "Chattanooga", "Jackson"],
  ["Washington D.C.", "Richmond", "Columbia", "Lexington"],
  ["Boston", "Providence", "Worcester", "Manchester"],
  ["Phoenix", "Tucson", "Prescott Valley", "Lake Havasu"],
  ["Detroit", "Grand Rapids", "Lansing", "Kalamazoo"],
  ["Seattle", "Salt Lake City", "Spokane", "Saskatoon"],
  ["San Francisco", "San Jose", "Stockton", "Ontario"],
  ["San Diego", "El Paso", "Midland", "Oceanside"],
  ["Tampa", "New Orleans", "Augusta", "Shreveport"],
  ["Minneapolis", "Des Moines", "Fayetteville", "Winnipeg"],
  ["Denver", "Albuquerque", "Colorado Springs", "Loveland"],
  ["Baltimore", "Virginia Beach", "Greenville", "Biloxi"],
  ["St. Louis", "Tulsa", "Springfield MO", "Peoria"],
  ["Portland OR", "Sacramento", "Reno", "Regina"],
  ["San Antonio", "Rio Grande", "Huntsville", "Corpus Christi"],
  ["Orlando", "Jacksonville", "Savannah", "Pensacola"],
  ["Indianapolis", "Hammond", "Fort Wayne", "Evansville"],
  ["Pittsburgh", "Buffalo", "Harrisburg", "Erie"],
  ["Cincinnati", "Louisville", "Toledo", "South Bend"],
  ["Kansas City", "Omaha", "Wichita", "Sioux Falls"],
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
