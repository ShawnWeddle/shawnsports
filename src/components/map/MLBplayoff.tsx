import { cn } from "~/lib/utils";
import type { MLBTeamType } from "~/data/MLB/MLBdata";
import { MLBFieldData } from "~/data/MLB/BaseballStadiumData";
import { MLBstyleData } from "~/styles/MLBstyleData";

const MLBplayoff: React.FC = () => {
  const Item = (team: MLBTeamType, seed: number) => {
    const style = MLBstyleData[team];
    const teamInfo = MLBFieldData[team];
    return (
      <div
        className={cn(
          "relative flex h-36 w-36 flex-col justify-center rounded-full border-4 text-center shadow-lg",
          {
            [style.primaryBackground]: true,
            [style.secondaryBorder]: true,
            [style.simpleText]: true,
          }
        )}
      >
        <div className="font-semibold">{teamInfo.location.toUpperCase()}</div>
        <div className="font-bold">{teamInfo.name.toUpperCase()}</div>
        <div className="absolute bottom-0 left-0 text-lg text-black">
          {seed}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-blue-300">
      <div className="flex">
        <div className="mx-4">
          <div className="h-2"></div>
          {Item("CHW", 6)}
          {Item("HOU", 3)}
          <div className="flex h-12 w-full items-center justify-center text-xl font-bold">
            WILD CARD
          </div>
          {Item("BOS", 5)}
          {Item("NYY", 4)}
        </div>
        <div className="mx-4">
          <div className="h-20"></div>
          {Item("CHW", 6)}
          {Item("CLE", 2)}
          <div className="flex h-12 w-full items-center justify-center text-xl font-bold">
            ALDS
          </div>
          {Item("BOS", 5)}
          {Item("TBR", 1)}
          <div className="h-2"></div>
        </div>
        <div className="mx-4">
          <div className="h-38"></div>
          {Item("CHW", 6)}
          <div className="flex h-12 w-full items-center justify-center text-xl font-bold">
            ALCS
          </div>
          {Item("TBR", 1)}
        </div>
        <div className="mx-4">
          {Item("CHW", 6)}
          <div>World Series</div>
          {Item("CHC", 5)}
        </div>
        <div className="mx-4">
          {Item("LAD", 2)}
          <div>NLCS</div>
          {Item("CHC", 5)}
        </div>
        <div className="mx-4">
          {Item("PHI", 6)}
          {Item("LAD", 2)}
          <div>NLDS</div>
          {Item("CHC", 5)}
          {Item("MIL", 1)}
        </div>
        <div className="mx-4">
          {Item("PHI", 6)}
          {Item("ATL", 3)}
          <div>WILD CARD</div>
          {Item("CHC", 5)}
          {Item("SDP", 4)}
        </div>
      </div>
    </div>
  );
};

export default MLBplayoff;
