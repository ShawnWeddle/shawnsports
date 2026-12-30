import { useEffect, useRef } from "react";
import { SuperLoserData } from "~/data/NFL/SuperLoserData";
import { SuperBowlData } from "~/data/NFL/SuperBowlData";
import { NFLstyleData } from "~/styles/NFLstyleData";
import { NFLteamData } from "~/data/NFL/NFLdata";

const Canvas2 = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const canvasWidth = 900;
    const canvasHeight = 900;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    ctx.fillStyle = "#FFFFEE";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "12px Arial";
    ctx.fillStyle = "black";
    ctx.textAlign = "right";

    for (let i = 0; i < 61; i++) {
      const activeGame = SuperBowlData[60 - i];
      if (activeGame) {
        const x = 400 * Math.cos((i / 60) * 2 * Math.PI) + 450;
        const y = 400 * Math.sin((i / 60) * 2 * Math.PI) + 450;
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.closePath();

        ctx.fillStyle = NFLstyleData[activeGame.losingTeam].primary;
        ctx.fillText(NFLteamData[activeGame.losingTeam].name, x, y);
      }
    }

    const drawLine = (loss1: number, loss2: number) => {
      ctx.beginPath(); // Start a new path
      ctx.fillStyle = "black";
      ctx.moveTo(
        400 * Math.cos((loss1 / 60) * 2 * Math.PI) + 450,
        400 * Math.sin((loss1 / 60) * 2 * Math.PI) + 450
      );
      ctx.lineTo(
        400 * Math.cos((loss2 / 60) * 2 * Math.PI) + 450,
        400 * Math.sin((loss2 / 60) * 2 * Math.PI) + 450
      );
      ctx.stroke();
      ctx.closePath();
    };

    SuperLoserData.forEach((loser) => {
      const { losses, firstName, lastName } = loser;

      for (let i = 0; i < losses.length; i++) {
        if (losses[i] && losses[i + 1]) {
          drawLine(losses[i]!, losses[i + 1]!);
        } else {
          break;
        }
      }
    });
  });

  return <canvas ref={canvasRef} />;
};

export default Canvas2;
