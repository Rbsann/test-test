import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import monstersData from "../../../../../../data/monsters.json";
import { MonsterBattleCard } from "@/app/components/battle/ui/monster-battle-card/MonsterBattleCard";

describe("MonsterBattleCard", () => {
  it("should render the monster card correctly with a monster", async () => {
    const testMonster = monstersData.monsters[0];

    render(<MonsterBattleCard monster={testMonster} />);

    // Check monster name is displayed
    const monsterName = screen.getByText(testMonster.name);
    expect(monsterName).toBeInTheDocument();

    // Check monster image is displayed
    const monsterImage = screen.getByAltText(testMonster.name);
    expect(monsterImage).toBeInTheDocument();
    expect(monsterImage).toHaveAttribute('src', testMonster.imageUrl);

    // Check stats labels are displayed
    expect(screen.getByText('HP')).toBeInTheDocument();
    expect(screen.getByText('Attack')).toBeInTheDocument();
    expect(screen.getByText('Defense')).toBeInTheDocument();
    expect(screen.getByText('Speed')).toBeInTheDocument();
  });

  it("should render the card with a title when no monster is provided", () => {
    render(<MonsterBattleCard title="No Monster" />);

    const titleElement = screen.getByText("No Monster");
    expect(titleElement).toBeInTheDocument();
  });
});
