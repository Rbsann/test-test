"use server";

import prisma from "@/lib/prisma";

export const getMonsters = async () => {
  try {
    const monsters = await prisma.monster.findMany({
      orderBy: {
        name: 'asc'
      }
    });
    
    return monsters;
  } catch (error) {
    console.error("Error fetching monsters from database:", error);
    throw new Error("Failed to fetch monsters from database");
  }
};
