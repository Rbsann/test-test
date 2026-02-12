"use client";

import { WinnerDisplay } from "./ui/winner-display/WinnerDisplay";
import { useSelector } from "react-redux";
import { selectBattleWinner } from "@/reducers/monsters/monsters.selectors";

const Winner = () => {
  const battleWinner = useSelector(selectBattleWinner);
  return <>{battleWinner && <WinnerDisplay text={battleWinner.name} />}</>;
};

export { Winner };
