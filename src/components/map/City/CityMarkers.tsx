import { cn } from "~/lib/utils";
import { MapMarker, MarkerContent, MarkerPopup } from "~/components/ui/map";
import { FaBowlingBall } from "react-icons/fa6";
import { CityData, cityDataFilter } from "./CityData";

type MarkerProps = {
  name: string;
  latitude: number;
  longitude: number;
  division: string;
};

const CityMarker: React.FC<MarkerProps> = (props: MarkerProps) => {
  const { name, latitude, longitude, division } = props;
  return (
    <MapMarker latitude={latitude} longitude={longitude}>
      <MarkerContent>
        <div
          className={cn(
            "flex size-6 items-center justify-center rounded-full border-2 bg-white shadow-lg",
            {
              "border-[#E60000] text-[#E60000]": division === "A1",
              "border-[#E69900] text-[#E69900]": division === "B2",
              "border-[#009900] text-[#009900]": division === "C3",
              "border-[#0073E6] text-[#0073E6]": division === "D4",
              "border-[#E600E6] text-[#E600E6]": division === "E5",
              "border-[#111111] text-[#111111]": division === "G",
            }
          )}
        >
          <FaBowlingBall className="size-4" />
        </div>
        {/* <MarkerLabel position="bottom">{name}</MarkerLabel> */}
        <MarkerPopup>
          <div className="rounded-lg bg-white p-1">{name}</div>
        </MarkerPopup>
      </MarkerContent>
    </MapMarker>
  );
};

const CityMarkers = cityDataFilter(["A1", "B2", "C3", "D4", "E5"]).map(
  (city, index) => {
    const { name, lat, long, level } = city;
    return (
      <CityMarker
        key={index}
        latitude={lat}
        longitude={long}
        name={name}
        division={level}
      />
    );
  }
);

export default CityMarkers;

/*
  { name: "Calgary", lat: 51.05, long: -114.067, div: "T" },
  { name: "Edmonton", lat: 53.5344, long: -113.49, div: "T" },
  { name: "Winnipeg", lat: 49.8844, long: -97.1464, div: "T" },
  { name: "Quebec City", lat: 46.8139, long: -71.2081, div: "T" },

*/
