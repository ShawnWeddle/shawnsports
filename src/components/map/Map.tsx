import { useMapContext } from "~/hooks/useMap";
import { Card } from "~/components/ui/card";
import { Map, MapControls } from "~/components/ui/map";
import SportsMarkers from "./MapMarkers";
import FullCheckList from "./FullChecklist";
import MapArc from "./MapArc";
import getMapName from "~/utils/mapName";
// import CityMarkers from "./CityMarkers";
import { NBAdistances } from "~/data/map/allMapData";

const FullMap: React.FC = () => {
  const { mapState } = useMapContext();
  const { sport } = mapState;
  NBAdistances();
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <h1 className="mx-2 my-4 text-2xl font-semibold sm:text-4xl">
        {getMapName(sport)}
      </h1>
      <Card className="relative flex h-128 w-full p-0">
        <Map center={[-98.579, 39.828]} zoom={3}>
          <FullCheckList />
          <MapControls
            position="top-right"
            showZoom
            showLocate
            showFullscreen
          />
          <MapArc />
          <SportsMarkers />
        </Map>
      </Card>
    </div>
  );
};

export default FullMap;
