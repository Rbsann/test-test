import { NextResponse } from "next/server";
import { getMonsters } from "@/actions/monster/get-monsters";

export async function GET() {
  try {
    const monsters = await getMonsters();
    
    if (!monsters || monsters.length === 0) {
      return NextResponse.json(
        { error: "No monsters found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json(monsters, { status: 200 });
  } catch (error) {
    console.error("Error fetching monsters:", error);
    
    return NextResponse.json(
      { 
        error: "Failed to fetch monsters",
        message: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}

