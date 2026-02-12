"use client";

import { MonsterBattleCard } from "../ui/monster-battle-card/MonsterBattleCard";
import { useSelector } from "react-redux";
import { selectComputerMonster } from "@/reducers/monsters/monsters.selectors";

const ComputerCard = () => {
  const computerMonster = useSelector(selectComputerMonster);
  
  return <MonsterBattleCard title="Computer" monster={computerMonster} />;
};

export { ComputerCard };
