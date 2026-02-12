import { RootState } from "@/store";

export const selectMonsters = (state: RootState) => state.monsters.monsters;
export const selectSelectedMonster = (state: RootState) =>
  state.monsters.selectedMonster;
export const selectComputerMonster = (state: RootState) =>
  state.monsters.computerMonster;
export const selectBattleWinner = (state: RootState) =>
  state.monsters.battleWinner;
