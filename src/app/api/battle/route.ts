import { NextRequest, NextResponse } from "next/server";
import { startBattle } from "@/actions/battle/start-battle";
import { Players } from "@/interfaces/players.interface";

export async function POST(request: NextRequest) {
  try {
    const body: Players = await request.json();

    if (!body.monster1Id || !body.monster2Id) {
      return NextResponse.json(
        { error: "Both monster1Id and monster2Id are required" },
        { status: 400 }
      );
    }

    if (body.monster1Id === body.monster2Id) {
      return NextResponse.json(
        { error: "Monsters must be different" },
        { status: 400 }
      );
    }

    const battleResult = await startBattle(body);

    return NextResponse.json(battleResult, { status: 200 });
  } catch (error) {
    console.error("Error in battle endpoint:", error);

    return NextResponse.json(
      {
        error: "Failed to complete battle",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

