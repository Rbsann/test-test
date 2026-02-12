import { Monster } from "@/interfaces/monster.interface";
import { createAction } from "@reduxjs/toolkit";

export const setSelectedMonster = createAction<Monster | null>(
  "monsters/setSelectedMonster"
);

export const setComputerMonster = createAction<Monster | null>(
  "monsters/setComputerMonster"
);

export const setBattleWinner = createAction<Monster | null>(
  "monsters/setBattleWinner"
);