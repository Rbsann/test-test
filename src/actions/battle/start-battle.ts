"use server";

import prisma from "@/lib/prisma";
import { Players } from "@/interfaces/players.interface";
import { Battle } from "@/interfaces/battle.interface";

export const startBattle = async (players: Players): Promise<Battle> => {
  try {
    const { monster1Id, monster2Id } = players;

    if (!monster1Id || !monster2Id) {
      throw new Error("Both monster IDs are required");
    }

    // Fetch both monsters from the database
    const [monster1, monster2] = await Promise.all([
      prisma.monster.findUnique({ where: { id: monster1Id } }),
      prisma.monster.findUnique({ where: { id: monster2Id } }),
    ]);

    if (!monster1 || !monster2) {
      throw new Error("One or both monsters not found");
    }

    // Battle simulation
    let monster1HP = monster1.hp;
    let monster2HP = monster2.hp;

    // Determine who attacks first based on speed, then attack
    let attacker = monster1;
    let defender = monster2;
    let attackerHP = monster1HP;
    let defenderHP = monster2HP;

    if (monster2.speed > monster1.speed) {
      attacker = monster2;
      defender = monster1;
      attackerHP = monster2HP;
      defenderHP = monster1HP;
    } else if (monster2.speed === monster1.speed && monster2.attack > monster1.attack) {
      attacker = monster2;
      defender = monster1;
      attackerHP = monster2HP;
      defenderHP = monster1HP;
    }

    // Battle loop - calculate all turns until one wins
    while (attackerHP > 0 && defenderHP > 0) {
      // Calculate damage: attack - defense, minimum damage is 1
      const damage = Math.max(1, attacker.attack - defender.defense);
      defenderHP -= damage;

      // If defender is defeated, attacker wins
      if (defenderHP <= 0) {
        break;
      }

      // Swap attacker and defender for next turn
      [attacker, defender, attackerHP, defenderHP] = [
        defender,
        attacker,
        defenderHP,
        attackerHP,
      ];
    }

    // Determine the winner
    const winner = attackerHP > 0 ? attacker : defender;

    // Save battle result to database
    await prisma.battle.create({
      data: {
        monster1Id: monster1.id,
        monster2Id: monster2.id,
        winnerId: winner.id,
      },
    });

    return {
      winner,
      tie: false,
    };
  } catch (error) {
    console.error("Error in battle:", error);
    throw new Error(
      error instanceof Error ? error.message : "Failed to start battle"
    );
  }
};
