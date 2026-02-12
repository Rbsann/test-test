import { createReducer } from "@reduxjs/toolkit";
import {
  setSelectedMonster,
  setComputerMonster,
  setBattleWinner,
} from "./monsters.actions";
import { Monster } from "@/interfaces/monster.interface";

interface MonsterState {
  monsters: Monster[];
  selectedMonster: Monster | null;
  computerMonster: Monster | null;
  battleWinner: Monster | null;
}

const initialState: MonsterState = {
  monsters: [],
  selectedMonster: null,
  computerMonster: null,
  battleWinner: null
};

export const monstersReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setSelectedMonster, (state, action) => ({
      ...state,
      selectedMonster: action.payload,
    }))
    .addCase(setComputerMonster, (state, action) => ({
      ...state,
      computerMonster: action.payload,
    }))
    .addCase(setBattleWinner, (state, action) => ({
      ...state,
      battleWinner: action.payload,
    }));
});
